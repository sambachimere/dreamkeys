"use client";

import { useRouter } from "next/navigation";
import FsLightbox from "fslightbox-react";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useMemo, useRef } from "react";
import toast from "react-hot-toast";
import { Session } from "@supabase/supabase-js";

import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  MagnifyingGlassIcon,
  PencilSquareIcon,
  TrashIcon,
  PlusIcon,
  CloudArrowUpIcon,
} from "@heroicons/react/24/outline";

import { Input } from "@/components/ui/input";
import { Loader } from "@/components/ui/custom/loader/loader";
import { useToast } from "@/components/ui/use-toast";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

import {
  uploadPropertyDocumentMediaFile,
  PropertiesDocuments,
  updatePropertyDocuments,
  deletePropertyDocumentMediaFile,
  getPropertyDocumentImageSrc,
} from "@/services/client/properties-documents-service";
import {
  deleteProperties,
  uploadPropertyMediaFiles,
  Properties,
  updateProperties,
  deletePropertyMediaFiles,
  getPropertyMediaSrc,
} from "@/services/client/properties-service";

import { isPdf } from "@/lib/utils";
import {
  DocumentStatus,
  getPropertyDocumentsStatusMap,
  DOCUMENT_STATUS_CRITICITY_MAP,
  DOCUMENT_FIELD_LABEL_MAP,
} from "@/lib/properties-documents-utils";
import { InfosStatus, getPropertyInfosStatus, trimPropertiesRelations } from "@/lib/properties/properties-utils";
import { cn } from "@/lib/utils";

import { usePropertiesStore } from "@/stores/properties/properties-store";

import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";

import DocumentIcon from "@/public/icons/document.webp";
import { ArrowDownTrayIcon } from "@heroicons/react/20/solid";

type DocumentInfo = {
  status: DocumentStatus;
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
  property: any;
};

export function SupportingDocuments({ session, property }: SupportingDocumentsProps) {
  // const user = useUser();
  const router = useRouter();
  const { toast } = useToast();

  // temp-error-type-fix?
  // const [groupedDocumentsStatus, setGroupedDocumentsStatus] = useState<GroupedDocumentsStatus[]>([]);
  const [groupedDocumentsStatus, setGroupedDocumentsStatus] = useState<any>([]);
  const [selectedGroupedDocumentsIndex, setSelectedGroupedDocumentsIndex] = useState<number>(0);
  const [propertyInfosStatus, setPropertyInfosStatus] = useState<InfosStatus>({
    documents: false,
    medias: false,
  });
  const [showUpdatePropertyModal, setShowUpdatePropertyModal] = useState(false);
  const [showDeletePropertyDocumentModal, setShowDeletePropertyDocumentModal] = useState(false);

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

  useEffect(() => {
    console.log("SupportingDocuments", {
      property,
    });

    if (!property) {
      return;
    }

    if (!property.properties_documents?.[0]) {
      console.warn("No documents found for this property");
      return;
    }

    const _infosStatus = getPropertyInfosStatus(property);
    const _documentsStatusMap = getPropertyDocumentsStatusMap(property.properties_documents[0]);
    const _groupedDocumentsStatus: GroupedDocumentsStatus[] = [
      {
        title: "Identité",
        documents: {
          owner_identity_card: {
            status: _documentsStatusMap.owner_identity_card,
            path: property.properties_documents[0].owner_identity_card_path || "",
          },
          owner_identity_card_verso: {
            status: _documentsStatusMap.owner_identity_card_verso,
            path: property.properties_documents[0].owner_identity_card_verso_path || "",
          },
          owner_rib: {
            status: _documentsStatusMap.owner_rib,
            path: property.properties_documents[0].owner_rib_path || "",
          },
          sci: {
            status: _documentsStatusMap.sci,
            path: property.properties_documents[0].sci_path || "",
          },
          kbis: {
            status: _documentsStatusMap.kbis,
            path: property.properties_documents[0].kbis_path || "",
          },
        },
      },
      {
        title: "Logement",
        documents: {
          title_deed: {
            status: _documentsStatusMap.title_deed,
            path: property.properties_documents[0].title_deed_path || "",
          },
          housing_insurance: {
            status: _documentsStatusMap.housing_insurance,
            path: property.properties_documents[0].housing_insurance_path || "",
          },
          last_statement_of_charges: {
            status: _documentsStatusMap.last_statement_of_charges,
            path: property.properties_documents[0].last_statement_of_charges_path || "",
          },
        },
      },
      {
        title: "Diagnotics",
        documents: {
          energy_diagnostic: {
            status: _documentsStatusMap.energy_diagnostic,
            path: property.properties_documents[0].energy_diagnostic_path || "",
          },
          state_of_risks_and_pollution: {
            status: _documentsStatusMap.state_of_risks_and_pollution,
            path: property.properties_documents[0].state_of_risks_and_pollution_path || "",
          },
          certificate_of_actual_living_space: {
            status: _documentsStatusMap.certificate_of_actual_living_space,
            path: property.properties_documents[0].certificate_of_actual_living_space_path || "",
          },
          asbestos_diagnosis_private_parts: {
            status: _documentsStatusMap.asbestos_diagnosis_private_parts,
            path: property.properties_documents[0].asbestos_diagnosis_private_parts_path || "",
          },
          lead_exposure_risk_report: {
            status: _documentsStatusMap.lead_exposure_risk_report,
            path: property.properties_documents[0].lead_exposure_risk_report_path || "",
          },
          condition_of_interior_electrical_installations: {
            status: _documentsStatusMap.condition_of_interior_electrical_installations,
            path: property.properties_documents[0].condition_of_interior_electrical_installations_path || "",
          },
          state_of_interior_gas_installations: {
            status: _documentsStatusMap.state_of_interior_gas_installations,
            path: property.properties_documents[0].state_of_interior_gas_installations_path || "",
          },
        },
      },
      {
        title: "Copropriété",
        documents: {
          last_call_for_funds: {
            status: _documentsStatusMap.last_call_for_funds,
            path: property.properties_documents[0].last_call_for_funds_path || "",
          },
          rules_of_co_ownership: {
            status: _documentsStatusMap.rules_of_co_ownership,
            path: property.properties_documents[0].rules_of_co_ownership_path || "",
          },
        },
      },
      {
        title: "Impôts",
        documents: {
          last_property_tax: {
            status: _documentsStatusMap.last_property_tax,
            path: property.properties_documents[0].last_property_tax_path || "",
          },
        },
      },
    ];

    setPropertyInfosStatus(_infosStatus);

    setGroupedDocumentsStatus(_groupedDocumentsStatus);
  }, [property]);

  async function refetch() {
    if (!session.user.id) {
      return console.warn("No active user");
    }

    router.refresh();
  }

  async function handleDeleteProperty() {
    const response = confirm("Êtes-vous sûr de vouloir supprimer ce bien ?");

    if (!response) {
      return;
    }

    if (!property) {
      return console.warn("No selected property");
    }

    try {
      await deleteProperties({ propertyId: property?.property_id });

      toast({
        title: "Le bien a bien été supprimé",
      });
    } catch (error) {
      console.error(error);

      toast({
        title: "Une erreur est survenue lors de la suppression du bien",
      });
    }
  }

  async function handleMediasUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (!session.user?.id) {
      return console.warn("No active user");
    }

    if (!property || !property.property_id) {
      return console.warn("No selected property");
    }

    if (!property.property_medias) {
      return console.warn("No property medias");
    }

    if (!e.target.files) {
      return;
    }

    const files: File[] = Array.from(e.target.files);

    // Upload files before insert new property
    const _newPropertyMedias: PropertyMedia[] = (
      await Promise.all(
        files.map(async (file, i) => {
          // catch error and output only uploaded files
          try {
            // const uploadedFilePath = await uploadPropertyMediaFiles(String(selectedIntervention.intervention_id), file, file.name);
            const uploadedFilePath = await uploadPropertyMediaFiles(session.user.id, file);

            const _propertyMedia: PropertyMedia = {
              image_filepath: uploadedFilePath,
              description: "",
            };

            return _propertyMedia;
          } catch (error) {
            console.warn(`[${i}, ${file.name}] Image upload error: `, error);
            return null;
          }
        }),
      )
    ).filter((item) => item !== null) as PropertyMedia[];

    try {
      const _trimmedSelectedProperty: Properties["Update"] = {
        ...trimPropertiesRelations(property),
        property_medias: [...property.property_medias, ..._newPropertyMedias],
      };

      await updateProperties({
        userId: session?.user?.id,
        property: _trimmedSelectedProperty,
      });

      refetch();
    } catch (error) {
      console.error("handleMediasUpload error: ", error);
    }
  }

  async function handleMediasDelete(filepath: string) {
    if (!session.user.id) {
      return console.warn("No active user");
    }

    if (!property || !property.property_id) {
      return console.warn("No selected property");
    }

    if (!property.property_medias) {
      return console.warn("No property medias");
    }

    try {
      const _toDeletePropertyMedia = property.property_medias.find(
        (media: PropertyMedia) => media.image_filepath === filepath,
      ) as PropertyMedia;

      // // console.log({ _toDeletePropertyMedia });

      if (!_toDeletePropertyMedia) {
        return console.warn("No property media found");
      }

      await deletePropertyMediaFiles([_toDeletePropertyMedia.image_filepath]);

      const _trimmedSelectedProperty: Properties["Update"] = {
        ...trimPropertiesRelations(property),
        property_medias: property.property_medias.filter((media: PropertyMedia) => media.image_filepath !== filepath),
      };

      await updateProperties({
        userId: session?.user?.id,
        property: _trimmedSelectedProperty,
      });

      refetch();
    } catch (error) {
      console.error("handleMediasDelete error: ", error);
    }
  }

  // temp-error-type-fix?
  // const _IconByDocumentStatus = ({ documentStatus }: { documentStatus: DocumentStatus }) => {
  const _IconByDocumentStatus = ({ documentStatus }: any) => {
    switch (documentStatus) {
      case DocumentStatus.APPROVED:
        return <CheckCircleIcon className="w-5 min-w-5 text-greenDK sm:w-6" />;
      case DocumentStatus.MISSING:
        return <ExclamationCircleIcon className="w-5 min-w-5 text-[#E71B60] sm:w-6" />;
      case DocumentStatus.PENDING:
        return <ClockIcon className="w-5 min-w-5 text-yellow-500 sm:w-6" />;
      case DocumentStatus.REJECTED:
        return <ExclamationTriangleIcon className="w-5 min-w-5 text-red-500 sm:w-6" />;
    }

    // temp-error-type-fix?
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
      if (groupedDocumentStatus.title !== "Diagnotics") {
        return groupedDocumentStatus;
      }

      let _documentStatus: DocumentStatus = DocumentStatus.APPROVED;

      for (const key in groupedDocumentStatus.documents) {
        const _documentInfo = groupedDocumentStatus.documents[key];

        if (_documentInfo.status === DocumentStatus.MISSING) {
          _documentStatus = DocumentStatus.MISSING;
        }

        if (_documentInfo.status === DocumentStatus.PENDING) {
          _documentStatus = DocumentStatus.PENDING;
        }

        if (_documentInfo.status === DocumentStatus.REJECTED) {
          _documentStatus = DocumentStatus.REJECTED;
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

    function filterDocumentStatus(documentName) {
      return (
        documentName !== "owner_identity_card_verso" &&
        documentName !== "sci" &&
        documentName !== "kbis" &&
        documentName !== "last_call_for_funds" &&
        documentName !== "rules_of_co_ownership"
      );
    }

    return (
      // <div className={classNames("grid grid-cols-5 gap-4")}>
      <div className={cn("flex w-full justify-between gap-4 overflow-x-auto")}>
        {_groupedDocumentsStatus.map((group, index) => (
          <div key={`grouped-document-status-${group.title}`} className="flex w-full min-w-28 flex-col sm:min-w-40">
            <div
              className={cn(
                "flex w-full cursor-pointer justify-center rounded-md py-4 font-semibold transition duration-150 ease-in-out hover:bg-greenDK hover:text-white hover:drop-shadow-sm sm:px-5 md:px-10",
                // isCurrentGroupValid(group) ? "bg-greenDK text-white" : "bg-gray-200"
                selectedGroupedDocumentsIndex === index ? "bg-greenDK text-white" : "bg-gray-200",
              )}
              onClick={() => setSelectedGroupedDocumentsIndex(index)}
            >
              <h2 className="text-nowrap text-sm sm:text-base">{group.title}</h2>
            </div>
            <div className="flex flex-col gap-2 p-2">
              {/* temp-error-type-fix? */}
              {Object.entries(group.documents)
                .filter(([documentName]) => filterDocumentStatus(documentName))
                .map(([documentName, documentInfo]: any) => (
                  <div
                    key={`document-status-${documentName}`}
                    className="flex flex-col items-center justify-center text-center sm:gap-2 md:flex-row md:justify-start md:text-left"
                  >
                    <div className="min-w-5 sm:min-w-6">
                      <_IconByDocumentStatus documentStatus={documentInfo.status} />
                    </div>
                    <p className="min-w-32 text-xs md:text-sm">{DOCUMENT_FIELD_LABEL_MAP[documentName].short}</p>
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
    // Lightbox Image Viewer controller
    const [lightboxController, setLightboxController] = useState({
      toggler: false,
      slide: 1,
    });
    const [dontHaveThisDocument, setDontHaveThisDocument] = useState({
      sci: property?.properties_documents[0]?.no_sci || false,
      kbis: property?.properties_documents[0]?.no_kbis || false,
      last_call_for_funds: property?.properties_documents[0]?.no_last_call_for_funds || false,
      rules_of_co_ownership: property?.properties_documents[0]?.no_rules_of_co_ownership || false,
    });

    function toggleLightboxOnSlide(index: number) {
      setLightboxController({
        toggler: !lightboxController.toggler,
        slide: index + 1,
      });
    }

    function getDocumentStatusText(status: DocumentStatus) {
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
          return "text-[#E71B60]";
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

      if (!property || !property.property_id) {
        return console.warn("No selected property");
      }

      if (!property.properties_documents) {
        return console.warn("No property documents");
      }

      try {
        if (!e.target.files || e.target.files.length === 0) {
          throw new Error("You must select an image to upload.");
        }

        const file: File = e.target.files[0];
        const fileExtension = file.name.split(".").pop();
        // const _file = new File([file], `${documentName}.${fileExtension}`, { type: file.type });
        const _file = new File([file], file.name, { type: file.type });

        const { property_id } = property.properties_documents[0];
        const uploadedFilePath = await uploadPropertyDocumentMediaFile(
          String(property?.property_id),
          documentName,
          _file,
        );

        const updatedReasons = {
          ...(property?.properties_documents[0]?.rejects_reasons as {}),
          [documentName]: "",
        };

        console.log("uploadedFilePath", uploadedFilePath);
        const propertyDocuments = property?.properties_documents[0];
        const _updatedPropertyDocument: PropertiesDocuments["Update"] = {
          ...property.properties_documents[0],
          [`${documentName}_path`]: uploadedFilePath,
          [`${documentName}_status`]: null,
          rejects_reasons: updatedReasons,
          [`${documentName}_updated_at`]: new Date().toISOString(),
          [`${documentName}_details`]: "/",
          no_sci: documentName === "sci" ? null : propertyDocuments?.no_sci,
          no_kbis: documentName === "kbis" ? null : propertyDocuments?.no_kbis,
          no_last_call_for_funds:
            documentName === "last_call_for_funds" ? null : propertyDocuments?.no_last_call_for_funds,
          no_rules_of_co_ownership:
            documentName === "rules_of_co_ownership" ? null : propertyDocuments?.no_rules_of_co_ownership,
        };

        await updatePropertyDocuments({
          userId: session.user.id,
          propertyDocuments: _updatedPropertyDocument,
        });

        refetch();
      } catch (error) {
        console.warn(error);
      } finally {
        toast({
          title: "Document envoyé!",
        });
      }
    }

    // async function handleDocumentDelete() {
    //   if (!session.user.id) {
    //     return console.warn("No active user");
    //   }

    //   if (!property || !property.property_id) {
    //     return console.warn("No selected property");
    //   }

    //   if (!property.properties_documents) {
    //     return console.warn("No property documents");
    //   }

    //   deletePropertyDocumentMediaFile(documentInfo.path);

    //   const updatedReasons = {
    //     ...(property?.properties_documents[0]?.rejects_reasons as {}),
    //     [documentName]: "",
    //   };

    //   const _updatedPropertyDocument: PropertiesDocuments["Update"] = {
    //     ...property.properties_documents[0],
    //     [`${documentName}_path`]: "",
    //     [`${documentName}_status`]: null,
    //     rejects_reasons: updatedReasons,
    //   };

    //   await updatePropertyDocuments({
    //     userId: session.user.id,
    //     propertyDocuments: _updatedPropertyDocument,
    //   });

    //   refetch();

    //   setShowDeletePropertyDocumentModal(false);
    //   toast({
    //     title: "Document supprimé!",
    //   });
    // }
    async function handleDocumentDelete() {
      if (!session.user.id) {
        return console.warn("No active user");
      }

      if (!property || !property.property_id) {
        return console.warn("No selected property");
      }

      if (!property.properties_documents) {
        return console.warn("No property documents");
      }
      try {
        deletePropertyDocumentMediaFile(documentInfo.path);

        const updatedReasons = {
          ...(property?.properties_documents[0]?.rejects_reasons as {}),
          [documentName]: "",
        };

        const propertyDocuments = property?.properties_documents[0];
        const _updatedPropertyDocument: PropertiesDocuments["Update"] = {
          ...property.properties_documents[0],
          [`${documentName}_path`]: "",
          [`${documentName}_status`]: null,
          rejects_reasons: updatedReasons,
          [`${documentName}_updated_at`]: new Date().toISOString(),
          [`${documentName}_details`]: "/",
          no_sci: documentName === "sci" ? null : propertyDocuments?.no_sci,
          no_kbis: documentName === "kbis" ? null : propertyDocuments?.no_kbis,
          no_last_call_for_funds:
            documentName === "last_call_for_funds" ? null : propertyDocuments?.no_last_call_for_funds,
          no_rules_of_co_ownership:
            documentName === "rules_of_co_ownership" ? null : propertyDocuments?.no_rules_of_co_ownership,
        };

        await updatePropertyDocuments({
          userId: session.user.id,
          propertyDocuments: _updatedPropertyDocument,
        });

        refetch();

        setShowDeletePropertyDocumentModal(false);
        toast({
          title: "Document supprimé!",
        });
      } catch (error) {
        console.error(error);
      } finally {
        toast({
          title: "Document supprimé!",
        });
      }
    }

    function displayDocumentUploader() {
      switch (documentInfo.status) {
        case DocumentStatus.APPROVED:
          return false;
        case DocumentStatus.MISSING:
          return true;
        case DocumentStatus.PENDING:
          return false;
        case DocumentStatus.REJECTED:
          return false;
      }
    }

    const ref = useRef<HTMLInputElement>(null);

    function handleClick() {
      ref.current?.click();
    }

    function displayOptionnalDocumentSwitch() {
      const propertyDocuments = property?.properties_documents[0];
      const optionnalSciIsEmpty =
        documentName === "sci" && (propertyDocuments?.sci_path === "" || propertyDocuments?.sci_path === null);
      const optionnalKbisIsEmpty =
        documentName === "kbis" && (propertyDocuments?.kbis_path === "" || propertyDocuments?.kbis_path === null);
      const optionnalLastCallForFundsIsEmpty =
        documentName === "last_call_for_funds" &&
        (propertyDocuments?.last_call_for_funds_path === "" || propertyDocuments?.last_call_for_funds_path === null);
      const optionnalRulesOfCoOwnershipIsEmpty =
        documentName === "rules_of_co_ownership" &&
        (propertyDocuments?.rules_of_co_ownership_path === "" ||
          propertyDocuments?.rules_of_co_ownership_path === null);

      if (
        optionnalSciIsEmpty ||
        optionnalKbisIsEmpty ||
        optionnalLastCallForFundsIsEmpty ||
        optionnalRulesOfCoOwnershipIsEmpty
      ) {
        return true;
      }

      return false;
    }

    function displayDocumentStatus() {
      const propertyDocuments = property?.properties_documents[0];

      const noSci = documentName === "sci" && propertyDocuments?.no_sci;
      const noKbis = documentName === "kbis" && propertyDocuments?.no_kbis;
      const noLastCallForFunds = documentName === "last_call_for_funds" && propertyDocuments?.no_last_call_for_funds;
      const noRulesOfCoOwnership =
        documentName === "rules_of_co_ownership" && propertyDocuments?.no_rules_of_co_ownership;

      if (noSci || noKbis || noLastCallForFunds || noRulesOfCoOwnership) {
        return false;
      }

      return true;
    }

    async function handleOptionnalDocumentSwitch() {
      setDontHaveThisDocument({
        ...dontHaveThisDocument,
        [documentName]: !dontHaveThisDocument[documentName],
      });

      try {
        const _updatedPropertyDocument: PropertiesDocuments["Update"] = {
          ...property.properties_documents[0],
          [`${documentName}_path`]: "",
          [`${documentName}_status`]: null,
          [`${documentName}_updated_at`]: new Date().toISOString(),
          [`${documentName}_details`]: "/",
          [`no_${documentName}`]: !dontHaveThisDocument[documentName],
        };

        await updatePropertyDocuments({
          userId: session.user.id,
          propertyDocuments: _updatedPropertyDocument,
        });

        refetch();
      } catch (error) {
        console.error(error);
      }
    }

    return (
      <div
        key={`property-document-${documentName}-${documentInfo.status}`}
        className="sm:h-38 grid w-full gap-4 border-b p-4 sm:grid-cols-[3fr_4fr_1fr_1fr] sm:gap-8 2xl:grid-cols-[2fr_5fr_1fr_1fr]"
      >
        {/* File image */}
        {displayDocumentUploader() ? (
          <div
            onClick={handleClick}
            className="my-auto flex h-14 cursor-pointer items-center justify-center gap-3 rounded-md border border-dashed border-[#A8A8A8] bg-[#F2F2F2] px-4 text-center hover:border-grayDK sm:h-16"
          >
            <ArrowDownTrayIcon className="h-5 w-5 md:h-6 md:w-6" />
            <div className="">
              <p className="text-sm font-medium xl:text-nowrap xl:text-base">
                Choisir un fichier <span className="hidden 2xl:inline-block">à joindre</span>
              </p>
              <input id={documentName} type="file" ref={ref} className="hidden" onChange={handleDocumentUpload} />
            </div>
          </div>
        ) : (
          <div className="group relative flex h-full items-center justify-center overflow-hidden border">
            {documentInfo.path && isPdf(documentInfo.path) ? (
              <>
                <iframe
                  src={getPropertyDocumentImageSrc({
                    propertyDocumentImagePath: documentInfo.path,
                  })}
                  title="PDF Viewer"
                />
                <Dialog>
                  <DialogTrigger asChild>
                    <div className="absolute left-0 top-0 flex h-full w-full cursor-pointer items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                      <MagnifyingGlassIcon className="w-7 text-white group-hover:text-greenDK" />
                    </div>
                  </DialogTrigger>
                  <DialogContent className="flex flex-col items-center md:max-w-fit">
                    <iframe
                      src={getPropertyDocumentImageSrc({
                        propertyDocumentImagePath: documentInfo.path,
                      })}
                      title="PDF Viewer"
                      className="mt-4 h-[400px] w-full border md:h-[700px] md:w-[700px]"
                    />
                  </DialogContent>
                </Dialog>
              </>
            ) : (
              <>
                <img
                  src={getPropertyDocumentImageSrc({
                    propertyDocumentImagePath: documentInfo.path,
                  })}
                  alt={documentName}
                />
                <div
                  className="absolute left-0 top-0 flex h-full w-full cursor-pointer items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100"
                  onClick={() => toggleLightboxOnSlide(0)}
                >
                  <MagnifyingGlassIcon className="w-7 text-white group-hover:text-greenDK" />
                </div>
              </>
            )}
            <FsLightbox
              toggler={lightboxController.toggler}
              sources={[
                getPropertyDocumentImageSrc({
                  propertyDocumentImagePath: documentInfo.path,
                }),
              ]}
              slide={lightboxController.slide}
            />
          </div>
        )}
        {/* File Details */}
        <div className="flex flex-col">
          <h2 className="mb-2 text-base">{DOCUMENT_FIELD_LABEL_MAP[documentName].long}</h2>
          {displayDocumentStatus() ? (
            <div className={cn("flex items-center gap-2", getStatusTextColor(documentInfo.status))}>
              <div className="min-w-4">
                <_IconByDocumentStatus documentStatus={documentInfo.status} />
              </div>
              <p className="text-sm font-semibold">
                Votre {DOCUMENT_FIELD_LABEL_MAP[documentName].short} {getDocumentStatusText(documentInfo.status)}
              </p>
            </div>
          ) : null}
          {documentInfo.status === DocumentStatus.REJECTED && (
            <p>
              <span className="font-semibold">Raison du rejet:</span>{" "}
              {/* {property?.properties_documents?.[0][`${documentName}_rejection_reason`]} */}
              {property?.properties_documents[0]?.rejects_reasons?.[documentName] || ""}
            </p>
          )}
          {displayOptionnalDocumentSwitch() ? (
            <div className="mt-2 flex items-center space-x-2">
              <Switch
                id="airplane-mode"
                checked={dontHaveThisDocument[documentName]}
                onCheckedChange={handleOptionnalDocumentSwitch}
              />
              <Label htmlFor="airplane-mode">Je ne possède pas ce document </Label>
            </div>
          ) : null}
        </div>

        {/* Edit Button */}
        {documentInfo.status !== DocumentStatus.APPROVED && (
          <div className="hidden items-center justify-center text-gray-500 hover:text-greenDK sm:flex">
            <label className="cursor-pointer" htmlFor={documentName}>
              <PencilSquareIcon className="w-5 md:w-7" />
            </label>
            <input
              style={{
                visibility: "hidden",
                position: "absolute",
              }}
              type="file"
              accept="image/*, application/pdf"
              id={documentName}
              onChange={handleDocumentUpload}
            />
          </div>
        )}

        {/* Delete Button */}
        {documentInfo.status !== DocumentStatus.APPROVED && (
          <button
            title="delete"
            className="hidden items-center justify-center text-gray-500 hover:text-orangeDK sm:flex"
            onClick={() => handleDocumentDelete()}
            // onClick={() => setShowDeletePropertyDocumentModal(true)}
          >
            <TrashIcon className="w-5 md:w-7" />
          </button>
        )}

        {/* Delete Document Modal */}
        {/* TODO: `onClick={() => handleDocumentDelete()}` not working */}
        <Dialog open={showDeletePropertyDocumentModal} onOpenChange={setShowDeletePropertyDocumentModal}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Voulez-vous vraiment supprimer ce document?</DialogTitle>
            </DialogHeader>

            <div className="flex w-full items-center gap-4">
              <button
                onClick={() => setShowDeletePropertyDocumentModal(false)}
                className="rounded-full border border-orangeDK px-4 py-2 font-semibold text-orangeDK "
              >
                Annuler
              </button>
              <button
                onClick={() => handleDocumentDelete()}
                className="rounded-full bg-orangeDK px-4 py-2 font-semibold text-white "
              >
                Supprimer
              </button>
            </div>
          </DialogContent>
        </Dialog>

        <div className="flex gap-5 sm:hidden">
          {documentInfo.status !== DocumentStatus.APPROVED && (
            <div className="items-center justify-center text-gray-500 hover:text-greenDK">
              <label className="cursor-pointer" htmlFor={documentName}>
                <PencilSquareIcon className="w-7" />
              </label>
              <input
                style={{
                  visibility: "hidden",
                  position: "absolute",
                }}
                type="file"
                accept="image/*, application/pdf"
                id={documentName}
                onChange={handleDocumentUpload}
              />
            </div>
          )}
          {documentInfo.status !== DocumentStatus.APPROVED && (
            <button
              title="delete"
              className="items-center justify-center text-gray-500 hover:text-greenDK"
              onClick={() => handleDocumentDelete()}
            >
              <TrashIcon className="w-7" />
            </button>
          )}
        </div>
      </div>
    );
  };

  if (!property) {
    return (
      <div className="flex h-full flex-col items-center justify-center">
        <h2 className="text-2xl text-greenDK">Vous n'avez pas encore de bien enregistré</h2>
        <Link href="/user/owner/properties/add">
          <button className="mt-4 rounded-md bg-greenDK p-2 text-white">Ajouter un bien</button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Alert div if documents are missing or invalid */}
      {!propertyInfosStatus.documents && (
        <div className="mb-8 rounded-md border-l-8 border-pinkDK p-4 shadow-shadowDK">
          <h2 className="text-xs font-medium sm:text-sm">
            Vos documents sont obligatoires pour la mise en location et la gestion de votre bien. Nous ne procéderons
            pas à la mise en location sans eux.
          </h2>
        </div>
      )}

      {/* Documents status */}
      <div className="my-4">
        <_DocumentsStatuses />
      </div>

      {/* Tips div for documents updloads */}
      <div className="mb-8 flex items-center gap-4 rounded-md p-4 shadow-shadowDK">
        <Image src={DocumentIcon} alt="Document icon" className="hidden w-10 md:block md:w-14" />
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Image src={DocumentIcon} alt="Document icon" className="w-8 sm:w-10 md:hidden md:w-14" />
            <h2 className="text-sm font-semibold sm:text-base">Ajout des documents</h2>
          </div>
          <h3 className="text-xs sm:text-sm">
            La taille des documents ne doit pas depasser <span className="text-[#0085FF]">5 Mo</span>. pour Reducire la
            taille de vos documents, vous pouvez utilisez le service{" "}
            <a
              rel="noopener"
              target="_blank"
              href="https://smallpdf.com/fr/compresser-pdf"
              className="text-[#0085FF] underline"
            >
              smallpdf
            </a>{" "}
            ou{" "}
            <a
              rel="noopener"
              target="_blank"
              href="https://www.ilovepdf.com/fr/compresser_pdf"
              className="text-[#0085FF] underline"
            >
              ilovepdf
            </a>
            .
          </h3>
        </div>
      </div>

      <div className="files-table rounded-md shadow-shadowDK">
        <header className="hidden grid-cols-[2fr_5fr_1fr_1fr] gap-8 border-b bg-gray-100 p-4 sm:grid">
          <h3>Fichier</h3>
          <h3>Détails</h3>
          <h3 className="justify-self-center">Modifier</h3>
          <h3 className="justify-self-center">Supprimer</h3>
        </header>
        {/* <div className="flex flex-col"> */}
        {/* Display all documents with no filter */}
        {/* {groupedDocumentsStatus.flatMap((group) => {
                return Object.entries(group.documents).map(([documentName, documentInfo]) => (
                  <_DocumentRow
                    key={`property-document-${documentName}-${documentInfo.status}`}
                    documentName={documentName}
                    documentInfo={documentInfo}
                  />
                ));
              })} */}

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
        {/* </div> */}
      </div>
    </div>
  );
}
