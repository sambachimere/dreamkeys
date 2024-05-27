"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import toast from "react-hot-toast";
import {
  createDocumentFromTemplate,
  createDocumentSession,
  downloadDocument,
  getDocumentDetails,
  getDocumentStatus,
  sendDocument,
} from "@/services/pandadoc/pandadoc-service";
import { sleep } from "@/lib/core/js-utils";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ApplicationWithAllRelations,
  confirmedApplicationsByApplicationId,
  updateApplicationByApplicationId,
  uploadLeaseDocument,
} from "@/services/client/application-service";
import { LeaseDocumentMetadata } from "@/types/database/applications/lease-document-metadata";

const PANDADOC_ORGANIZATION_EMAIL = process.env.NEXT_PUBLIC_PANDADOC_ORGANIZATION_EMAIL;
const LEASE_TEMPLATE_ID = process.env.NEXT_PUBLIC_PANDADOC_LEASE_TEMPLATE_ID;
const SIGNATURE_REQUEST_COMPLETE_DEBOUNCE_TIME = 500;
const RETRY_TIMEOUT = 200;

let debounceSignatureCompleteTimeout = null;

type CompletedPayload = {
  /** uuid === document_id */
  uuid: string;
  recipient: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    company: string;
  };
};

export type TenantLeaseSignatureModalProps = {
  currentApplication: ApplicationWithAllRelations;
  show?: boolean;
  setShow?: (show: boolean) => void;
};
export function TenantLeaseSignatureModal({
  currentApplication,
  show = false,
  setShow,
}: TenantLeaseSignatureModalProps) {
  console.log("YOOOOO", currentApplication, currentApplication.application_id);

  const currentProperty = currentApplication.properties;
  const currentProfile = currentApplication.tenant_files.profiles;
  const pathname = usePathname();

  const [iFrameSessionId, setIFrameSessionId] = useState<string>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("Chargement...");
  const [documentHasBeenSigned, setDocumentHasBeenSigned] = useState(false);

  const documentName = useMemo(() => {
    return `Bail de location - ${currentProperty.address} - ${currentProfile.first_name} ${currentProfile.last_name}`;
  }, [currentProperty, currentProfile]);

  useEffect(() => {
    if (show && !iFrameSessionId) {
      _initiateSignatureRequest();
    }
  }, [show]);

  /**
   * * Listen to messages from the iframe only once ready
   */
  useEffect(() => {
    if (!iFrameSessionId) {
      return;
    }

    _initMessageListener();

    return () => {
      _clearMessageListener();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [iFrameSessionId]);

  /**
   * * Listen to messages from the iframe
   */
  function _initMessageListener() {
    console.log("[Tenant Lease Document Signature] _initMessageListener()");
    window.addEventListener("message", _handleIFrameMessage);
  }
  function _clearMessageListener() {
    console.log("[Tenant Lease Document Signature] _clearMessageListener()");
    window.removeEventListener("message", _handleIFrameMessage);
  }
  const _handleIFrameMessage = (event: MessageEvent<any>) => {
    const type = event.data && event.data.type;
    const payload = event.data && event.data.payload;

    switch (type) {
      case "session_view.document.loaded":
        console.log("Session view is loaded");
        setIsLoading(false);
        break;
      case "session_view.document.completed":
        console.log("Document is completed");
        handleDocumentCompleted(payload);
        break;
      case "session_view.document.exception":
        console.log("Exception during document finalization");
        console.log(payload);
    }
  };

  /**
   * * Handle document completed event
   */
  async function handleDocumentCompleted(payload: CompletedPayload) {
    setLoadingMessage("Traitement du bail...");
    setIsLoading(true);
    if (debounceSignatureCompleteTimeout) {
      clearTimeout(debounceSignatureCompleteTimeout);
    }

    debounceSignatureCompleteTimeout = setTimeout(() => {
      console.log("SIGNATURE_REQUEST_COMPLETE_DEBOUNCE_TIME Document is completed EXECUTE", payload);
      _saveSignedLease({ documentId: payload.uuid });
    }, SIGNATURE_REQUEST_COMPLETE_DEBOUNCE_TIME);
  }

  /**
   * Should prompt user for confirmation before initiating signature request
   * Once a document created with given variables, it cannot be modified
   */
  async function _initiateSignatureRequest() {
    try {
      setIsLoading(true);

      let documentId =
        (currentApplication?.lease_document_metadata as LeaseDocumentMetadata)?.document_id ||
        (await _createLeaseDocument()).documentId;

      if (!documentId) {
        toast.error("Une erreur est survenue lors de initialisation du bail");
        throw new Error("[TenantLeaseSignatureModal] _initiateSignatureRequest(); Failed to create lease document");
      }

      // check if document is already signed
      const [isSigned, { sessionId }] = await Promise.all([
        _isDocumentSigned({ documentId }),
        _createSigningSession({ documentId }),
      ]);

      if (!sessionId) {
        toast.error(
          "Une erreur est survenue lors de la création de la session de signature, veuillez reessayer plus tard.",
        );
        throw new Error("[TenantLeaseSignatureModal] _initiateSignatureRequest(); Failed to create signing session");
      }

      setIFrameSessionId(sessionId);

      updateApplicationByApplicationId({
        applicationId: currentApplication.application_id,
        application: {
          lease_document_metadata: {
            ...(currentApplication.lease_document_metadata as LeaseDocumentMetadata),
            document_id: documentId,
            is_document_signed: isSigned,
          } as LeaseDocumentMetadata,
        },
      });

      if (isSigned) {
        _saveSignedLease({ documentId });
      }
    } catch (error) {
      console.error("[TenantLeaseSignatureModal] _initiateSignatureRequest();  ERROR", error);
      toast.error("Une erreur est survenue lors de la création du bail");
      setIsLoading(false);
    }
  }

  async function _createLeaseDocument() {
    // Create a document from a template
    console.log(
      "%c[Tenant Lease Document Signature] _createDocument() 1. createDocumentFromTemplate START",
      "color: purple",
    );

    const createResult = await createDocumentFromTemplate({
      documentName: documentName,
      recipients: [
        {
          email: PANDADOC_ORGANIZATION_EMAIL,
          first_name: currentProfile.first_name,
          last_name: currentProfile.last_name,
          role: "Client",
        },
      ],
      tokens: [
        // * Implement if needed
      ],
      templateId: LEASE_TEMPLATE_ID,
    });
    const _documentId = createResult.id;

    if (!_documentId) {
      throw new Error("Document creation failed: Missing documentId");
    }

    console.log("%c[Tenant Lease Document Signature] _createDocument() 2. check start", "color: purple");
    let documentStatus = await getDocumentStatus({ documentId: _documentId });

    // while not draft recheck status
    let retryCount = 3;
    while (documentStatus.status !== "document.draft" && retryCount >= 0) {
      if (retryCount === 0) {
        throw new Error("Document creation failed : Document not yet in draft");
      }
      documentStatus = await getDocumentStatus({ documentId: _documentId });
      retryCount--;
      await sleep(RETRY_TIMEOUT); // wait before retry
    }

    console.log("%c[Tenant Lease Document Signature] _createDocument() 3. sendDocument start", "color: purple");
    await sendDocument({
      documentId: _documentId, //
      silent: true,
    });

    console.log("%c[Tenant Lease Document Signature] _createDocument() 3. check start", "color: purple");
    documentStatus = await getDocumentStatus({ documentId: _documentId });

    // while not sent recheck status
    retryCount = 3;
    while (documentStatus.status !== "document.sent" && retryCount >= 0) {
      if (retryCount === 0) {
        throw new Error("Document sending failed : Document not sent yet");
      }
      documentStatus = await getDocumentStatus({ documentId: _documentId });
      retryCount--;
      await sleep(RETRY_TIMEOUT); // wait before retry
    }

    // * Document created and sent
    console.log(
      "%c[Tenant Lease Document Signature] _createDocument() 1. createDocumentFromTemplate DONE",
      "color: purple",
      { documentId: _documentId },
    );
    return { documentId: _documentId };
  }

  async function _createSigningSession({ documentId }: { documentId: string }) {
    const result = await createDocumentSession({
      documentId: documentId, //
      recipientEmail: PANDADOC_ORGANIZATION_EMAIL,
    });

    return { sessionId: result.id };
  }

  async function _isDocumentSigned({ documentId }: { documentId: string }) {
    const result = await getDocumentDetails({ documentId });

    if (!result) {
      return false;
    }

    return result.recipients?.[0]?.has_completed;
  }

  /**
   * Create corresponding property after signature
   * Create lease record with current profile, property and metadata (lease_metadata)
   * Save signed lease to supabase storage
   */
  async function _saveSignedLease({ documentId }: { documentId: string }) {
    console.log("_saveSignedLease()");

    try {
      setIsLoading(true);
      setLoadingMessage("Sauvegarde du bail...");
      console.log("%c[TenantLeaseSignatureModal] _saveSignedLease() start", "color: lightgreen", {
        documentId,
        currentProfile,
        currentProperty,
      });

      // Download signed document
      console.log("%c[TenantLeaseSignatureModal] _saveSignedLease() downloading document", "color: lightgreen");

      const data = await downloadDocument({ documentId });
      const bufferData = Buffer.from(data, "base64");
      const file = new File(
        [bufferData], //
        `lease-${new Date().toISOString()}.pdf`,
        { type: "application/pdf" },
      );

      console.log("%c[TenantLeaseSignatureModal] _saveSignedLease() downloaded document", "color: lightgreen");

      // Upload/save signed document to storage /properties/{property_id}/leases/{lease_id}/signed-document.pdf
      console.log("%c[TenantLeaseSignatureModal] _saveSignedLease() uploading document", "color: lightgreen");
      const uploadedPath = await uploadLeaseDocument({
        tenantFileId: currentApplication.tenant_file_id,
        file,
      });

      console.log(
        "%c[TenantLeaseSignatureModal] _saveSignedLease() uploaded document",
        "color: lightgreen",
        uploadedPath,
      );

      console.log("%c[TenantLeaseSignatureModal] _saveSignedLease() updating application record", "color: lightgreen");

      const updatedApplication = await updateApplicationByApplicationId({
        applicationId: currentApplication.application_id,
        application: {
          lease_document_metadata: {
            ...(currentApplication.lease_document_metadata as LeaseDocumentMetadata),
            document_id: documentId,
            is_document_signed: true,
            document_storage_path: uploadedPath,
          } as LeaseDocumentMetadata,
        },
      });

      console.log(
        "%c[TenantLeaseSignatureModal] _saveSignedLease() updated application record",
        "color: lightgreen",
        updatedApplication,
      );

      console.log(
        "%c[TenantLeaseSignatureModal] _saveSignedLease() confirming application record",
        "color: lightgreen",
      );

      const confirmedApplication = await _confirmedApplicationsByApplicationId();

      console.log(
        "%c[TenantLeaseSignatureModal] _saveSignedLease() confirmed application record",
        "color: lightgreen",
        confirmedApplication,
      );

      setDocumentHasBeenSigned(true);

      setIsLoading(false);
      toast.success("Bail signé et enregistré avec succès");
      console.log("%c[TenantLeaseSignatureModal] _saveSignedLease() done", "color: lightgreen");
    } catch (error) {
      console.error("[TenantLeaseSignatureModal] _saveSignedLease() ERROR", error);
    }
  }

  async function _confirmedApplicationsByApplicationId() {
    await confirmedApplicationsByApplicationId({
      applicationId: currentApplication.application_id,
    });
  }

  function handleContinue() {
    setShow?.(false);
    window.location.href = pathname;
  }

  if (!PANDADOC_ORGANIZATION_EMAIL) {
    console.error("[TenantLeaseSignatureModal] PANDADOC_ORGANIZATION_EMAIL not set");
  }
  if (!LEASE_TEMPLATE_ID) {
    console.error("[TenantLeaseSignatureModal] LEASE_TEMPLATE_ID not set");
  }
  if (!SIGNATURE_REQUEST_COMPLETE_DEBOUNCE_TIME) {
    console.error("[TenantLeaseSignatureModal] SIGNATURE_REQUEST_COMPLETE_DEBOUNCE_TIME not set");
  }

  return (
    <div
      className={cn("absolute left-0 top-0 h-screen w-screen items-center justify-center", show ? "flex" : "hidden")}
      onClick={() => setShow?.(false)}
    >
      <div
        className="owner-property-lease relative z-50 flex h-[95svh] w-[90vw] flex-col gap-4 overflow-hidden rounded-3xl bg-white p-4 shadow-shadowCardDK md:h-[95vh] md:w-[85vw]"
        onClick={(e) => e.stopPropagation()}
      >
        {isLoading && (
          <div className="absolute inset-0 z-50 flex h-full w-full items-center justify-center bg-white">
            <div className="flex items-center justify-center gap-2">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-t-[4px] border-pinkDK"></div>
              <span>{loadingMessage}</span>
            </div>
          </div>
        )}

        <div className="iframe-container relative h-full w-full">
          {iFrameSessionId && (
            <iframe
              className="relative h-full w-full rounded-xl bg-white"
              src={`https://app.pandadoc.com/s/${iFrameSessionId}/`}
            ></iframe>
          )}
        </div>

        <footer className="flex items-center justify-end">
          <Button
            className="bg-pinkDK hover:bg-pinkDK"
            disabled={
              !documentHasBeenSigned &&
              !(currentApplication.lease_document_metadata as LeaseDocumentMetadata)?.is_document_signed
            }
            onClick={handleContinue}
          >
            Continuer
          </Button>
        </footer>
      </div>
    </div>
  );
}
