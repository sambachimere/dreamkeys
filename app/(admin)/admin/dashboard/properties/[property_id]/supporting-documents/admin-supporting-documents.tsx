"use client";

import FsLightbox from "fslightbox-react";
import { useState, useEffect, useRef } from "react";
import { Session } from "@supabase/supabase-js";

import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";

import {
  uploadPropertyDocumentMediaFile,
  PropertiesDocuments,
  updatePropertyDocuments,
  getPropertyDocumentImageSrc,
  updatePropertyDocumentsAdmin,
} from "@/services/client/properties-documents-service";
import {
  PropertiesWithAllRelations,
  getUserPropertiesByIdWithAllRelationsAdmin,
} from "@/services/client/properties-service";

import {
  DocumentStatus,
  getPropertyDocumentsStatusMap,
  DOCUMENT_FIELD_LABEL_MAP,
} from "@/lib/properties-documents-utils";
import { InfosStatus, getPropertyInfosStatus } from "@/lib/properties/properties-utils";
import { cn } from "@/lib/utils";
import { isPdf } from "@/lib/utils";

type DocumentInfo = {
  status?: DocumentStatus;
  path: string;
};

type DocumentInfoMap = {
  [documentInfo: string]: DocumentInfo;
};

type GroupedDocumentsStatus = {
  title: string;
  documents: DocumentInfoMap;
};

export type SupportingDocumentsProps = {
  session: Session;
  propertyId: number;
  property: PropertiesWithAllRelations;
};

export function AdminSupportingDocuments({ session, propertyId, property }: SupportingDocumentsProps) {
  const [propertyData, setPropertyData] = useState<PropertiesWithAllRelations>(property);
  const { toast } = useToast();

  // const [groupedDocumentsStatus, setGroupedDocumentsStatus] = useState<GroupedDocumentsStatus[]>([]);
  const [groupedDocumentsStatus, setGroupedDocumentsStatus] = useState<any>([]);
  const [selectedGroupedDocumentsIndex, setSelectedGroupedDocumentsIndex] = useState<number>(0);
  const [propertyInfosStatus, setPropertyInfosStatus] = useState<InfosStatus>({
    documents: false,
    medias: false,
  });

  useEffect(() => {
    console.log("SupportingDocuments", {
      propertyData,
    });

    if (!propertyData) {
      return;
    }

    if (!propertyData.properties_documents?.[0]) {
      console.warn("No documents found for this property");
      return;
    }

    const _infosStatus = getPropertyInfosStatus(propertyData);
    const _documentsStatusMap = getPropertyDocumentsStatusMap(propertyData.properties_documents[0]);
    const _groupedDocumentsStatus: GroupedDocumentsStatus[] = [
      {
        title: "Identité",
        documents: {
          owner_identity_card: {
            status: _documentsStatusMap.owner_identity_card,
            path: propertyData.properties_documents[0].owner_identity_card_path || "",
          },
          owner_identity_card_verso: {
            status: _documentsStatusMap.owner_identity_card_verso,
            path: property.properties_documents[0].owner_identity_card_verso_path || "",
          },
          owner_rib: {
            status: _documentsStatusMap.owner_rib,
            path: propertyData.properties_documents[0].owner_rib_path || "",
          },
          sci: {
            status: _documentsStatusMap.sci,
            path: propertyData.properties_documents[0].sci_path || "",
          },
          kbis: {
            status: _documentsStatusMap.kbis,
            path: propertyData.properties_documents[0].kbis_path || "",
          },
        },
      },
      {
        title: "Logement",
        documents: {
          title_deed: {
            status: _documentsStatusMap.title_deed,
            path: propertyData.properties_documents[0].title_deed_path || "",
          },
          housing_insurance: {
            status: _documentsStatusMap.housing_insurance,
            path: propertyData.properties_documents[0].housing_insurance_path || "",
          },
          last_statement_of_charges: {
            status: _documentsStatusMap.last_statement_of_charges,
            path: propertyData.properties_documents[0].last_statement_of_charges_path || "",
          },
        },
      },
      {
        title: "Diagnostics",
        documents: {
          energy_diagnostic: {
            status: _documentsStatusMap.energy_diagnostic,
            path: propertyData.properties_documents[0].energy_diagnostic_path || "",
          },
          state_of_risks_and_pollution: {
            status: _documentsStatusMap.state_of_risks_and_pollution,
            path: propertyData.properties_documents[0].state_of_risks_and_pollution_path || "",
          },
          certificate_of_actual_living_space: {
            status: _documentsStatusMap.certificate_of_actual_living_space,
            path: propertyData.properties_documents[0].certificate_of_actual_living_space_path || "",
          },
          asbestos_diagnosis_private_parts: {
            status: _documentsStatusMap.asbestos_diagnosis_private_parts,
            path: propertyData.properties_documents[0].asbestos_diagnosis_private_parts_path || "",
          },
          lead_exposure_risk_report: {
            status: _documentsStatusMap.lead_exposure_risk_report,
            path: propertyData.properties_documents[0].lead_exposure_risk_report_path || "",
          },
          condition_of_interior_electrical_installations: {
            status: _documentsStatusMap.condition_of_interior_electrical_installations,
            path: propertyData.properties_documents[0].condition_of_interior_electrical_installations_path || "",
          },
          state_of_interior_gas_installations: {
            status: _documentsStatusMap.state_of_interior_gas_installations,
            path: propertyData.properties_documents[0].state_of_interior_gas_installations_path || "",
          },
        },
      },
      {
        title: "Copropriété",
        documents: {
          last_call_for_funds: {
            status: _documentsStatusMap.last_call_for_funds,
            path: propertyData.properties_documents[0].last_call_for_funds_path || "",
          },
          rules_of_co_ownership: {
            status: _documentsStatusMap.rules_of_co_ownership,
            path: propertyData.properties_documents[0].rules_of_co_ownership_path || "",
          },
        },
      },
      {
        title: "Impôts",
        documents: {
          last_property_tax: {
            status: _documentsStatusMap.last_property_tax,
            path: propertyData.properties_documents[0].last_property_tax_path || "",
          },
        },
      },
    ];

    setPropertyInfosStatus(_infosStatus);

    setGroupedDocumentsStatus(_groupedDocumentsStatus);
  }, [propertyData]);

  async function refetch() {
    if (!session.user.id) {
      return console.warn("No active user");
    }

    const property = await getUserPropertiesByIdWithAllRelationsAdmin({ propertyId: Number(propertyId) });
    setPropertyData(property);
  }

  // const _IconByDocumentStatus = ({ documentStatus }: { documentStatus: DocumentStatus }) => {
  const _IconByDocumentStatus = ({ documentStatus }: any) => {
    switch (documentStatus) {
      case DocumentStatus.APPROVED:
        return <CheckCircleIcon className="w-6 text-green-500" />;
      case DocumentStatus.MISSING:
        return <ExclamationCircleIcon className="w-6 text-red-500" />;
      case DocumentStatus.PENDING:
        return <ClockIcon className="w-6 text-yellow-500" />;
      case DocumentStatus.REJECTED:
        return <ExclamationTriangleIcon className="w-6 text-red-500" />;
    }

    return <></>;
  };

  const _DocumentsStatuses = () => {
    // function isCurrentGroupValid(group: (typeof groupedDocumentsStatus)[number]) {
    //   if (!group) return;
    //   const _criticities: number[] = Object.values(group.documents).map(
    //     (document) => DOCUMENT_STATUS_CRITICITY_MAP[document.status]
    //   );
    //   const maxCriticity = Math.max(..._criticities);
    //   return maxCriticity < 2;
    // }

    const _groupedDocumentsStatus = groupedDocumentsStatus.map((groupedDocumentStatus) => {
      if (groupedDocumentStatus.title !== "Diagnostics") {
        return groupedDocumentStatus;
      }

      let _documentStatus: DocumentStatus = DocumentStatus.APPROVED;

      for (const key in groupedDocumentStatus.documents) {
        const _documentInfo = groupedDocumentStatus.documents[key];

        if (_documentInfo.status === DocumentStatus.MISSING) {
          _documentStatus = DocumentStatus.MISSING;
          break;
        }

        if (_documentInfo.status === DocumentStatus.PENDING) {
          _documentStatus = DocumentStatus.PENDING;
        }
      }

      const _groupedDocumentsStatus: GroupedDocumentsStatus = {
        title: "Diagnostics",
        documents: {
          energy_diagnostic: {
            status: _documentStatus,
            path: "",
          },
        },
      };

      return _groupedDocumentsStatus;
    });

    return (
      <div className={cn("flex justify-between gap-4 overflow-x-auto")}>
        {_groupedDocumentsStatus.map((group, index) => (
          <div key={`grouped-document-status-${group.title}`} className="flex w-full flex-col">
            <div
              className={cn(
                "flex w-full cursor-pointer justify-center rounded-md px-10 py-4",
                // isCurrentGroupValid(group) ? "bg-greenDK text-white" : "bg-gray-200"
                selectedGroupedDocumentsIndex === index ? "bg-greenDK text-white" : "bg-gray-200",
              )}
              onClick={() => setSelectedGroupedDocumentsIndex(index)}
            >
              <h2 className="">{group.title}</h2>
            </div>
            <div className="flex flex-col p-2">
              {Object.entries(group.documents)
                .filter(
                  ([documentName]) =>
                    documentName !== "owner_identity_card_verso" && documentName !== "sci" && documentName !== "kbis",
                )
                .map(([documentName, documentInfo]: any) => (
                  <div key={`document-status-${documentName}`} className="flex items-center gap-2">
                    <div className="min-w-6">
                      <_IconByDocumentStatus documentStatus={documentInfo.status} />
                    </div>
                    <p className="text-sm">{DOCUMENT_FIELD_LABEL_MAP[documentName].short}</p>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const _DocumentRow = ({
    documentName,
    documentInfo,
  }: {
    documentName: string;
    documentInfo: GroupedDocumentsStatus["documents"][string];
  }) => {
    const isDocumentOptional =
      ["sci", "kbis", "last_call_for_funds", "rules_of_co_ownership"].includes(documentName) && !documentInfo.path;

    // Lightbox Image Viewer controller
    const [lightboxController, setLightboxController] = useState({
      toggler: false,
      slide: 1,
    });

    function toggleLightboxOnSlide(index: number) {
      setLightboxController({
        toggler: !lightboxController.toggler,
        slide: index + 1,
      });
    }

    function getDocumentStatusText(status: DocumentStatus) {
      // console.log("getDocumentStatusText: ", { status });
      switch (status) {
        case DocumentStatus.APPROVED:
          return "a été approuvé";
        case DocumentStatus.MISSING:
          return "est manquant";
        case DocumentStatus.PENDING:
          return "est en attente de vérification";
        case DocumentStatus.REJECTED:
          return "a été rejeté";
      }
    }

    function getStatusTextColor(status: DocumentStatus) {
      switch (status) {
        case DocumentStatus.APPROVED:
          return "text-green-500";
        case DocumentStatus.MISSING:
          return "text-red-500";
        case DocumentStatus.PENDING:
          return "text-yellow-500";
        case DocumentStatus.REJECTED:
          return "text-red-500";
      }
    }

    async function handleDocumentUpload(e: React.ChangeEvent<HTMLInputElement>) {
      if (!session.user.id) {
        return console.warn("No active user");
      }

      if (!propertyData || !propertyData.property_id) {
        return console.warn("No selected property");
      }

      if (!propertyData.properties_documents) {
        return console.warn("No property documents");
      }

      try {
        if (!e.target.files || e.target.files.length === 0) {
          throw new Error("You must select an image to upload.");
        }

        const file: File = e.target.files[0];
        const fileExtension = file.name.split(".").pop();
        const _file = new File([file], `${documentName}.${fileExtension}`, { type: file.type });

        const isValid = confirm("(TODO create better modal) file to upload : " + _file.name);

        if (!isValid) {
          // console.log("file upload canceled");
          return;
        }

        const { property_id } = propertyData.properties_documents[0];
        const uploadedFilePath = await uploadPropertyDocumentMediaFile(String(propertyId), documentName, _file);

        const _updatedPropertyDocument: PropertiesDocuments["Update"] = {
          ...propertyData.properties_documents[0],
          [`${documentName}_path`]: uploadedFilePath,
        };

        await updatePropertyDocuments({
          userId: session.user.id,
          propertyDocuments: _updatedPropertyDocument,
        });

        refetch();
        toast({ title: "Document envoyé avec succès." });
      } catch (error) {
        console.warn(error);
      }
    }

    function displayMissingDocumentPlaceholder() {
      if (!documentInfo.path) return true;
      return documentInfo.status === DocumentStatus.MISSING;
    }

    const ref = useRef<HTMLInputElement>(null);

    function handleClick() {
      ref.current?.click();
    }

    async function handleValidateDocument() {
      try {
        const updatedReasons = {
          ...(propertyData?.properties_documents[0]?.rejects_reasons as {}),
          [documentName]: "",
        };
        const _updatedPropertyDocuments: PropertiesDocuments["Update"] = {
          ...propertyData.properties_documents[0],
          rejects_reasons: updatedReasons,
          [`${documentName}_status`]: true,
        };
        await updatePropertyDocumentsAdmin({
          propertyDocuments: _updatedPropertyDocuments,
        });
        refetch();
      } catch (error) {
        console.warn(error);
      } finally {
        toast({
          title: "Document validé !",
        });
      }
    }

    function isDisabled() {
      if (!documentInfo.path) {
        return true;
      }
      if (isDocumentOptional) {
        return false;
      }

      return documentInfo.status === DocumentStatus.MISSING || documentInfo.status === DocumentStatus.APPROVED;
    }

    const fileUrl = documentInfo.path
      ? getPropertyDocumentImageSrc({ propertyDocumentImagePath: documentInfo.path })
      : "";
    const fileName = documentInfo.path ? documentInfo.path.split("/").pop() || documentInfo.path : "";

    return (
      <div
        key={`property-document-${documentName}-${documentInfo.status}`}
        className="grid items-center gap-6 border-b border-slate-100 p-4 sm:grid-cols-[2fr_4fr_1fr_1fr]"
      >
        {/* File preview or upload placeholder */}
        {displayMissingDocumentPlaceholder() || !fileUrl ? (
          <button
            type="button"
            onClick={handleClick}
            className="flex flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-4 text-xs font-medium text-slate-600 transition-colors hover:border-darkBlueDK hover:text-darkBlueDK"
          >
            <ExclamationCircleIcon className="h-5 w-5" />
            <span>{isDocumentOptional ? "Optionnel — non fourni" : "Document manquant"}</span>
            <input
              id={`admin-upload-${propertyId}-${documentName}`}
              type="file"
              ref={ref}
              className="hidden"
              onChange={handleDocumentUpload}
            />
          </button>
        ) : (
          <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200/80 bg-slate-50/70 p-3">
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-darkBlueDK">{fileName}</p>
              <div className="mt-1 flex items-center gap-3 text-xs">
                {isPdf(documentInfo.path) ? (
                  <Dialog>
                    <DialogTrigger asChild>
                      <button
                        type="button"
                        className="font-medium text-darkBlueDK underline decoration-slate-300 underline-offset-2 hover:text-pinkDK"
                      >
                        Aperçu PDF
                      </button>
                    </DialogTrigger>
                    <DialogContent className="flex max-w-4xl flex-col items-center">
                      <DialogHeader className="w-full">
                        <DialogTitle>{DOCUMENT_FIELD_LABEL_MAP[documentName].long}</DialogTitle>
                      </DialogHeader>
                      <iframe
                        src={fileUrl}
                        title={DOCUMENT_FIELD_LABEL_MAP[documentName].long}
                        className="mt-2 h-[70vh] w-full rounded-lg border border-slate-200"
                      />
                    </DialogContent>
                  </Dialog>
                ) : (
                  <button
                    type="button"
                    onClick={() => toggleLightboxOnSlide(0)}
                    className="font-medium text-darkBlueDK underline decoration-slate-300 underline-offset-2 hover:text-pinkDK"
                  >
                    Voir l&apos;image
                  </button>
                )}
                <a
                  href={fileUrl}
                  download={fileName}
                  className="text-slate-500 transition-colors hover:text-darkBlueDK"
                >
                  Télécharger
                </a>
              </div>
            </div>

            {!isPdf(documentInfo.path) && (
              <FsLightbox toggler={lightboxController.toggler} sources={[fileUrl]} slide={lightboxController.slide} />
            )}
          </div>
        )}
        {/* File Details */}
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-medium text-darkBlueDK">
            {DOCUMENT_FIELD_LABEL_MAP[documentName].long}
            {isDocumentOptional ? <span className="ml-1.5 text-xs font-normal text-slate-500">(optionnel)</span> : null}
          </h2>
          {documentInfo.status ? (
            <div className={cn("flex items-center gap-2", getStatusTextColor(documentInfo.status))}>
              <div className="min-w-5">
                <_IconByDocumentStatus documentStatus={documentInfo.status} />
              </div>
              <p className="text-xs font-semibold">
                {DOCUMENT_FIELD_LABEL_MAP[documentName].short} {getDocumentStatusText(documentInfo.status)}
              </p>
            </div>
          ) : null}
          {documentInfo.status === DocumentStatus.REJECTED && (
            <p className="text-xs text-red-600">
              <span className="font-semibold">Motif :</span>{" "}
              {propertyData?.properties_documents[0]?.rejects_reasons?.[documentName] || "Pièce à renouveler."}
            </p>
          )}
        </div>

        {/* Validate Button */}
        <div className="hidden items-center justify-center sm:flex">
          <button
            type="button"
            className={cn(
              "rounded-full border border-emerald-600 px-4 py-1.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-600 hover:text-white",
              isDisabled() ? "cursor-not-allowed opacity-40 hover:bg-transparent hover:text-emerald-700" : "",
            )}
            onClick={handleValidateDocument}
            disabled={isDisabled()}
            aria-disabled={isDisabled()}
          >
            Valider
          </button>
        </div>

        <div className="hidden items-center justify-center sm:flex">
          <RejectReasonDialog
            documentName={documentName}
            documentInfo={documentInfo}
            propertyData={propertyData}
            refetch={() => refetch()}
          />
        </div>

        <div className="flex gap-3 sm:hidden">
          <button
            type="button"
            className={cn(
              "rounded-full border border-emerald-600 px-4 py-1.5 text-xs font-semibold text-emerald-700",
              isDisabled() ? "cursor-not-allowed opacity-40" : "",
            )}
            onClick={handleValidateDocument}
            disabled={isDisabled()}
            aria-disabled={isDisabled()}
          >
            Valider
          </button>
          <RejectReasonDialog
            documentName={documentName}
            documentInfo={documentInfo}
            propertyData={propertyData}
            refetch={() => refetch()}
          />
        </div>
      </div>
    );
  };

  return (
    <div className="mt-5 sm:mx-5">
      {!propertyInfosStatus.documents && (
        <div className="mb-6 rounded-xl border border-pinkDK/25 bg-pinkDK/[0.04] px-5 py-4 text-sm text-darkBlueDK">
          Des justificatifs obligatoires sont encore manquants ou à vérifier avant la mise en location.
        </div>
      )}

      {/* Documents status */}
      <div className="mb-6">
        <_DocumentsStatuses />
      </div>

      {/* Tips for document uploads */}
      <p className="mb-6 text-xs text-slate-500">
        Taille maximale par fichier : 5&nbsp;Mo (PDF, JPG ou PNG). Pour réduire la taille d&apos;un PDF :{" "}
        <a
          rel="noopener noreferrer"
          target="_blank"
          href="https://smallpdf.com/fr/compresser-pdf"
          className="font-medium text-darkBlueDK underline underline-offset-2 hover:text-pinkDK"
        >
          Smallpdf
        </a>{" "}
        ou{" "}
        <a
          rel="noopener noreferrer"
          target="_blank"
          href="https://www.ilovepdf.com/fr/compresser_pdf"
          className="font-medium text-darkBlueDK underline underline-offset-2 hover:text-pinkDK"
        >
          iLovePDF
        </a>
        .
      </p>

      <div className="rounded-md shadow-shadowDK">
        <header className="hidden grid-cols-[2fr_5fr_1fr_1fr] gap-8 border-b bg-gray-100 p-4 sm:grid">
          <h3>Fichier</h3>
          <h3>Détails</h3>
          <h3 className="justify-self-center text-greenDK">Valider</h3>
          <h3 className="justify-self-center text-red-500">Rejeter</h3>
        </header>
        <div className="flex flex-col">
          {/* Display only selected group of documents */}
          {groupedDocumentsStatus[selectedGroupedDocumentsIndex] &&
            Object.entries(groupedDocumentsStatus[selectedGroupedDocumentsIndex].documents).map(
              ([documentName, documentInfo]: any) => (
                <_DocumentRow
                  key={`property-document-${documentName}-${documentInfo.status}`}
                  documentName={documentName}
                  documentInfo={documentInfo}
                />
              ),
            )}
        </div>
      </div>
    </div>
  );
}

export function RejectReasonDialog({ documentName, documentInfo, propertyData, refetch }) {
  const [showRejectPropertyDoumentModal, setShowRejectPropertyDoumentModal] = useState(false);
  const [reason, setReason] = useState("");
  const { toast } = useToast();

  async function handleRejectReason() {
    try {
      const updatedReasons = {
        ...(propertyData?.properties_documents[0]?.rejects_reasons as {}),
        [documentName]: reason,
      };
      const _updatedPropertyDocuments: PropertiesDocuments["Update"] = {
        ...propertyData.properties_documents[0],
        rejects_reasons: updatedReasons,
        [`${documentName}_status`]: false,
      };
      await updatePropertyDocumentsAdmin({
        propertyDocuments: _updatedPropertyDocuments,
      });

      refetch();
    } catch (error) {
      console.warn(error);
    } finally {
      setShowRejectPropertyDoumentModal(false);
      toast({
        title: "Raison du rejet envoyée",
      });
    }
  }

  return (
    <Dialog open={showRejectPropertyDoumentModal} onOpenChange={setShowRejectPropertyDoumentModal}>
      <DialogTrigger
        className={cn(
          "border border-red-500 px-4 py-2 text-xl text-red-500",
          (documentInfo.status === DocumentStatus.MISSING || documentInfo.status === DocumentStatus.REJECTED) &&
            "cursor-not-allowed opacity-50",
        )}
        disabled={documentInfo.status === DocumentStatus.MISSING || documentInfo.status === DocumentStatus.REJECTED}
        aria-disabled={
          documentInfo.status === DocumentStatus.MISSING || documentInfo.status === DocumentStatus.REJECTED
        }
      >
        Rejeter
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Veuillez indiquer la raison du rejet</DialogTitle>
        </DialogHeader>

        <div className="w-full space-y-4">
          <input
            type="text"
            name="reject_reason"
            value={reason}
            placeholder="Raison du rejet"
            onChange={(e) => setReason(e.target.value)}
            className="w-full rounded-full border border-grayDK"
          />
          <button onClick={handleRejectReason} className="rounded-full bg-orangeDK px-4 py-2 font-semibold text-white ">
            Envoyer
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
