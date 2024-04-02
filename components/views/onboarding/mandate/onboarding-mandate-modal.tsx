'use client';

import { useEffect, useMemo, useState } from 'react';
import { format } from 'date-fns';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import {
  createDocumentFromTemplate,
  createDocumentSession,
  downloadDocument,
  getDocumentDetails,
  getDocumentStatus,
  sendDocument,
} from '@/services/pandadoc/pandadoc-service';
import { updateUserProfileByUserId } from '@/services/client/profile-service';
import { OnboardingMetadata } from '@/types/database/profiles/onboarding-metadata';
import { useOnboardingOwnerStore } from '@/stores/onboarding/onboarding-owner-store';
import { sleep } from '@/lib/core/js-utils';
import { getPropertyTAnnotation } from '@/lib/properties/properties-utils';
import { HousingAvailability } from '@/types/database/owner-onboarding/housing-availability';
import { MandateMetadata } from '@/types/database/profiles/mandata-metadata';
import { Button } from '@/components/ui/button';
import { createProperties } from '@/services/client/properties-service';
import { createMandate, uploadMandateDocument } from '@/services/client/mandate-service';
import { cn } from '@/lib/utils';

const PANDADOC_ORGANIZATION_EMAIL = process.env.NEXT_PUBLIC_PANDADOC_ORGANIZATION_EMAIL;
const SUBSCRIPTION_TEMPLATE_ID = process.env.NEXT_PUBLIC_PANDADOC_SUBSCRIPTION_TEMPLATE_ID;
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

export type OnboardingMandateModalProps = {
  show?: boolean;
  setShow?: (show: boolean) => void;
};
export function OnboardingMandateModal({ show = false, setShow }: OnboardingMandateModalProps) {
  const {
    currentProfile, //
    currentProperty,
    currentMandate,
    nextStep,
    setCurrentMandate,
    saveOnboardingData,
  } = useOnboardingOwnerStore();
  const router = useRouter();
  const { t } = useTranslation();

  const [iFrameSessionId, setIFrameSessionId] = useState<string>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('Chargement...');

  const documentName = useMemo(() => {
    return `Mandat - ${currentProperty.address} - ${currentProfile.first_name} ${currentProfile.last_name}`;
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
    console.log('[Subscription Document Signature] _initMessageListener()');
    window.addEventListener('message', _handleIFrameMessage);
  }
  function _clearMessageListener() {
    console.log('[Subscription Document Signature] _clearMessageListener()');
    window.removeEventListener('message', _handleIFrameMessage);
  }
  const _handleIFrameMessage = (event: MessageEvent<any>) => {
    const type = event.data && event.data.type;
    const payload = event.data && event.data.payload;

    switch (type) {
      case 'session_view.document.loaded':
        console.log('Session view is loaded');
        setIsLoading(false);
        break;
      case 'session_view.document.completed':
        console.log('Document is completed');
        handleDocumentCompleted(payload);
        break;
      case 'session_view.document.exception':
        console.log('Exception during document finalization');
        console.log(payload);
    }
  };

  /**
   * * Handle document completed event
   */
  async function handleDocumentCompleted(payload: CompletedPayload) {
    setLoadingMessage('Traitement du mandat...');
    setIsLoading(true);
    if (debounceSignatureCompleteTimeout) {
      clearTimeout(debounceSignatureCompleteTimeout);
    }

    debounceSignatureCompleteTimeout = setTimeout(() => {
      console.log('SIGNATURE_REQUEST_COMPLETE_DEBOUNCE_TIME Document is completed EXECUTE', payload);
      _saveSignedMandate({ documentId: payload.uuid });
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
        (currentMandate?.mandate_metadata as MandateMetadata)?.document_id ||
        (await _createMandateDocument()).documentId;
      if (!documentId) {
        toast.error('Une erreur est survenue lors de initialisation du mandat');
        throw new Error('[OnboardingMandateModal] _initiateSignatureRequest(); Failed to create mandate document');
      }

      // checkpoint save - document id
      setCurrentMandate({
        ...currentMandate,
        mandate_metadata: {
          ...(currentMandate.mandate_metadata as MandateMetadata),
          document_id: documentId,
        },
      }); // reset mandate metadata
      saveOnboardingData();

      // check if document is already signed
      const [isSigned, { sessionId }] = await Promise.all([
        _isDocumentSigned({ documentId }),
        _createSigningSession({ documentId }),
      ]);

      if (!sessionId) {
        toast.error(
          'Une erreur est survenue lors de la création de la session de signature, veuillez reessayer plus tard.',
        );
        throw new Error('[OnboardingMandateModal] _initiateSignatureRequest(); Failed to create signing session');
      }

      // checkpoint save - is document signed
      setCurrentMandate({
        ...currentMandate,
        mandate_metadata: {
          ...(currentMandate.mandate_metadata as MandateMetadata),
          document_id: documentId,
          is_document_signed: isSigned,
        },
      }); // reset mandate metadata
      saveOnboardingData();

      setIFrameSessionId(sessionId);

      updateUserProfileByUserId({
        userId: currentProfile.profile_id,
        updateParams: {
          ...currentProfile,
          onboarding_metadata: {
            ...currentMandate,
          },
        },
      });

      if (isSigned) {
        _saveSignedMandate({ documentId });
      }
    } catch (error) {
      console.error('[OnboardingMandateModal] _initiateSignatureRequest();  ERROR', error);
      toast.error('Une erreur est survenue lors de la création du mandat');
      setIsLoading(false);
    }
  }

  async function _createMandateDocument() {
    // Create a document from a template
    console.log(
      '%c[Subscription Document Signature] _createDocument() 1. createDocumentFromTemplate START',
      'color: purple',
    );

    const createResult = await createDocumentFromTemplate({
      documentName: documentName,
      recipients: [
        {
          email: PANDADOC_ORGANIZATION_EMAIL,
          first_name: currentProfile.first_name,
          last_name: currentProfile.last_name,
          role: 'Client',
        },
      ],
      tokens: [
        {
          name: 'Profile.Fullname',
          value: `${currentProfile.first_name} ${currentProfile.last_name}`,
        },
        {
          name: 'Profile.Address',
          value: currentProfile.postal_address,
        },
        {
          name: 'Property.Address',
          value: currentProperty.address,
        },
        {
          name: 'Property.AvailabilityDate',
          value: `Disponibilité: ${currentProperty.availability !== HousingAvailability.LATER ? t(currentProperty.availability) : t('TO_BE_DEFINED')}`,
        },
        {
          name: 'Property.Rent',
          value: `${currentProperty.rent.toString()}€/mois`,
        },
        {
          name: 'Property.SurfaceFurnitureSize',
          value: `${getPropertyTAnnotation(currentProperty.room_count)} • ${t(currentProperty.furnished)} • ${currentProperty.surface}m²`,
        },
        {
          name: 'Document.SignatureDate',
          value: format(new Date(), 'dd/MM/yyyy'),
        },
      ],
      templateId: SUBSCRIPTION_TEMPLATE_ID,
    });
    const _documentId = createResult.id;

    if (!_documentId) {
      throw new Error('Document creation failed: Missing documentId');
    }

    console.log('%c[Subscription Document Signature] _createDocument() 2. check start', 'color: purple');
    let documentStatus = await getDocumentStatus({ documentId: _documentId });

    // while not draft recheck status
    let retryCount = 3;
    while (documentStatus.status !== 'document.draft' && retryCount >= 0) {
      if (retryCount === 0) {
        throw new Error('Document creation failed : Document not yet in draft');
      }
      documentStatus = await getDocumentStatus({ documentId: _documentId });
      retryCount--;
      await sleep(RETRY_TIMEOUT); // wait before retry
    }

    console.log('%c[Subscription Document Signature] _createDocument() 3. sendDocument start', 'color: purple');
    await sendDocument({
      documentId: _documentId, //
      silent: true,
    });

    console.log('%c[Subscription Document Signature] _createDocument() 3. check start', 'color: purple');
    documentStatus = await getDocumentStatus({ documentId: _documentId });

    // while not sent recheck status
    retryCount = 3;
    while (documentStatus.status !== 'document.sent' && retryCount >= 0) {
      if (retryCount === 0) {
        throw new Error('Document sending failed : Document not sent yet');
      }
      documentStatus = await getDocumentStatus({ documentId: _documentId });
      retryCount--;
      await sleep(RETRY_TIMEOUT); // wait before retry
    }

    // * Document created and sent
    console.log(
      '%c[Subscription Document Signature] _createDocument() 1. createDocumentFromTemplate DONE',
      'color: purple',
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
   * Create mandate record with current profile, property and metadata (mandate_metadata)
   * Save signed mandate to supabase storage
   */
  async function _saveSignedMandate({ documentId }: { documentId: string }) {
    try {
      setIsLoading(true);
      setLoadingMessage('Sauvegarde du mandat...');
      console.log('%c[OnboardingMandateModal] _saveSignedMandate() start', 'color: lightgreen', {
        documentId,
        currentProfile,
        currentProperty,
        currentMandate,
      });

      console.log('%c[OnboardingMandateModal] _saveSignedMandate() creating Property', 'color: lightgreen');
      // Create corresponding property after signature
      const [createdProperty] = await createProperties({
        userId: currentProfile.profile_id,
        properties: [currentProperty],
      });

      console.log(
        '%c[OnboardingMandateModal] _saveSignedMandate() created Property',
        'color: lightgreen',
        createdProperty,
      );

      // Download signed document
      console.log('%c[OnboardingMandateModal] _saveSignedMandate() downloading document', 'color: lightgreen');

      const data = await downloadDocument({ documentId });
      const bufferData = Buffer.from(data, 'base64');
      const file = new File(
        [bufferData], //
        `mandate-${new Date().toISOString()}.pdf`,
        { type: 'application/pdf' },
      );

      console.log('%c[OnboardingMandateModal] _saveSignedMandate() downloaded document', 'color: lightgreen');

      // Upload/save signed document to storage /properties/{property_id}/mandates/{mandate_id}/signed-document.pdf
      console.log('%c[OnboardingMandateModal] _saveSignedMandate() uploading document', 'color: lightgreen');
      const uploadedPath = await uploadMandateDocument({
        profileId: currentProfile.profile_id,
        propertyId: createdProperty.property_id,
        file,
      });

      console.log(
        '%c[OnboardingMandateModal] _saveSignedMandate() uploaded document',
        'color: lightgreen',
        uploadedPath,
      );

      // Create mandate record with current profile, property and metadata (mandate_metadata)
      console.log('%c[OnboardingMandateModal] _saveSignedMandate() creating Mandate', 'color: lightgreen');
      const createdMandate = await createMandate({
        profileId: currentProfile.profile_id,
        mandate: {
          profile_id: currentProfile.profile_id,
          property_id: createdProperty.property_id,
          mandate_metadata: {
            document_id: documentId,
            is_document_signed: true,
            document_storage_path: uploadedPath,
          } as MandateMetadata,
        },
      });

      console.log(
        '%c[OnboardingMandateModal] _saveSignedMandate() created Mandate',
        'color: lightgreen',
        createdMandate,
      );

      setCurrentMandate({
        ...createdMandate,
        mandate_metadata: {
          ...(createdMandate.mandate_metadata as MandateMetadata),
        },
      });
      setIsLoading(false);
      saveOnboardingData();
      toast.success('Mandat signé et enregistré avec succès');
      console.log('%c[OnboardingMandateModal] _saveSignedMandate() done', 'color: lightgreen');
    } catch (error) {
      console.error('[OnboardingMandateModal] _saveSignedMandate() ERROR', error);
    }
  }

  function handleContinue() {
    saveOnboardingData();
    setShow?.(false);

    if (nextStep) {
      router.push(nextStep.path);
    }
  }

  async function test() {
    const data = await downloadDocument({ documentId: 'sMbVP33be464cLT8T5XkVZ' });
    const bufferData = Buffer.from(data, 'base64');
    const file = new File(
      [bufferData], //
      `mandate-${new Date().toISOString()}.pdf`,
      { type: 'application/pdf' },
    );

    console.log('TEST', { data, bufferData, file });
    console.log('%c[OnboardingMandateModal] _saveSignedMandate() downloaded document', 'color: lightgreen');

    // Upload/save signed document to storage /properties/{property_id}/mandates/{mandate_id}/signed-document.pdf
    console.log('%c[OnboardingMandateModal] _saveSignedMandate() uploading document', 'color: lightgreen');
    const uploadedPath = await uploadMandateDocument({
      profileId: currentProfile.profile_id,
      propertyId: 123456789,
      file,
    });

    console.log('%c[OnboardingMandateModal] _saveSignedMandate() uploaded document', 'color: lightgreen', uploadedPath);
  }

  return (
    <div
      className={cn('absolute h-screen w-screen items-center justify-center', show ? 'flex' : 'hidden')}
      onClick={() => setShow?.(false)}
    >
      <div
        className="owner-property-mandate relative z-50 flex h-[95vh] flex-col gap-4 overflow-hidden rounded-3xl  bg-white p-4 shadow-shadowCardDK md:w-[85vw]"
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
            disabled={!(currentMandate.mandate_metadata as MandateMetadata).is_document_signed}
            onClick={handleContinue}
          >
            Continuer
          </Button>
        </footer>
      </div>
    </div>
  );
}
