import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { useSession } from "@supabase/auth-helpers-react";

import {
  PropertiesDocuments,
  deletePropertyDocumentMediaFile,
  getPropertyDocumentImageSrc,
  getUserPropertyDocuments,
  updatePropertyDocuments,
  uploadPropertyDocumentMediaFile,
} from "@/services/PropertiesDocumentsService";
import { SUPABASE_PUBLIC_STORAGE_URL } from "@/utils/supabase";
import { PropertiesWithAllRelations, getUserPropertiesByIdWithAllRelations } from "@/services/PropertiesService";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/20/solid";
import {
  DOCUMENT_FIELD_LABEL_MAP,
  DOCUMENT_STATUS_CRITICITY_MAP,
  DocumentStatus,
  DocumentStatusMap,
  getPropertyDocumentsStatusMap,
} from "@/utils/PropertiesDocumentsUtils";
import { classNames } from "@/utils/classNames";
import {
  CheckCircleIcon,
  ClockIcon,
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
  PencilIcon,
  PencilSquareIcon,
  TrashIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";

type Props = {};

type PropertyDocumentsImageFiles = {
  housing_insurance_path: File;
  kbis_path: File;
  last_call_for_funds_path: File;
  last_property_tax_path: File;
  last_statement_of_charges_path: File;
  owner_identity_card_path: File;
  owner_rib_path: File;
  rules_of_co_ownership_path: File;
  sci_path: File;
  title_deed_path: File;
};

type GroupedDocumentsStatus = {
  title: string;
  documents: {
    [documentInfo: string]: {
      status: DocumentStatus;
      path: string;
    };
  };
};

export default function PropertyDetails({}: Props) {
  const session = useSession();
  const router = useRouter();
  const { property_id } = router.query;

  const [selectedProperty, fetchUserPropertyById] = usePropertiesStore((state) => [
    state.selectedProperty,
    state.fetchUserPropertyById,
  ]);
  const [documentStatusMap, setDocumentStatusMap] = useState<DocumentStatusMap>({});
  const [groupedDocumentsStatus, setGroupedDocumentsStatus] = useState<GroupedDocumentsStatus[]>([]);

  // const [property, setProperty] = useState<PropertiesWithAllRelations>(null);
  const [propertyDocuments, setPropertyDocuments] = useState<PropertiesDocuments["Row"]>(null);
  const [propertyDocumentsImageFiles, setPropertyDocumentsImageFiles] = useState<PropertyDocumentsImageFiles>();
  const [updatePropertyDocumentsForm, setUpdatePropertyDocumentsForm] = useState<PropertiesDocuments["Update"] | null>(null);

  // Loading states
  const [isFileUploading, setIsFileUploading] = useState(false);

  useEffect(() => {
    if (!session?.user?.id || !property_id) {
      return;
    }

    initialLoad();

    // TODO remove
    retrievePropertyDocuments();
  }, [session, router.query]);

  useEffect(() => {
    if (!selectedProperty) {
      return;
    }

    const _documentsStatusMap = getPropertyDocumentsStatusMap(selectedProperty.properties_documents[0]);
    const _groupedDocumentsStatus = [
      {
        title: "Diagnotics",
        documents: {
          energy_diagnostic: {
            status: _documentsStatusMap.energy_diagnostic,
            path: selectedProperty.properties_documents[0].energy_diagnostic_path,
          },
        },
      },
      {
        title: "Identité",
        documents: {
          owner_identity_card: {
            status: _documentsStatusMap.owner_identity_card,
            path: selectedProperty.properties_documents[0].owner_identity_card_path,
          },
          owner_rib: {
            status: _documentsStatusMap.owner_rib,
            path: selectedProperty.properties_documents[0].owner_rib_path,
          },
          sci: {
            status: _documentsStatusMap.sci,
            path: selectedProperty.properties_documents[0].sci_path,
          },
          kbis: {
            status: _documentsStatusMap.kbis,
            path: selectedProperty.properties_documents[0].kbis_path,
          },
        },
      },
      {
        title: "Logement",
        documents: {
          title_deed: {
            status: _documentsStatusMap.title_deed,
            path: selectedProperty.properties_documents[0].title_deed_path,
          },
          housing_insurance: {
            status: _documentsStatusMap.housing_insurance,
            path: selectedProperty.properties_documents[0].housing_insurance_path,
          },
          last_statement_of_charges: {
            status: _documentsStatusMap.last_statement_of_charges,
            path: selectedProperty.properties_documents[0].last_statement_of_charges_path,
          },
        },
      },
      {
        title: "Copropriété",
        documents: {
          last_call_for_funds: {
            status: _documentsStatusMap.last_call_for_funds,
            path: selectedProperty.properties_documents[0].last_call_for_funds_path,
          },
          rules_of_co_ownership: {
            status: _documentsStatusMap.rules_of_co_ownership,
            path: selectedProperty.properties_documents[0].rules_of_co_ownership_path,
          },
        },
      },
      {
        title: "Impôts",
        documents: {
          last_property_tax: {
            status: _documentsStatusMap.last_property_tax,
            path: selectedProperty.properties_documents[0].last_property_tax_path,
          },
        },
      },
    ];

    setDocumentStatusMap(_documentsStatusMap);
    setGroupedDocumentsStatus(_groupedDocumentsStatus);

    console.log({ _documentsStatusMap });
  }, [selectedProperty]);

  function initialLoad() {
    fetchUserPropertyById({ userId: session.user.id, propertyId: Number(property_id) });
  }

  async function retrievePropertyDocuments() {
    const _propertyDocuments = await getUserPropertyDocuments({
      userId: session.user.id,
      propertyId: Number(property_id),
    });

    if (!_propertyDocuments) {
      return console.warn("No property documents retrieved");
    }

    // setDocumentStatusMap();
    setPropertyDocuments(_propertyDocuments[0]);
    setUpdatePropertyDocumentsForm(_propertyDocuments[0]);
  }

  async function handleLoadPropertyDocumentFile(e: React.ChangeEvent<HTMLInputElement>, propertyDocumentName: string) {
    try {
      setIsFileUploading(true);

      if (!e.target.files || e.target.files.length === 0) {
        throw new Error("You must select an image to upload.");
      }

      console.log("propertyDocumentName: ", propertyDocumentName);

      const file = e.target.files[0];
      setPropertyDocumentsImageFiles({ ...propertyDocumentsImageFiles, [propertyDocumentName]: file });
    } catch (error) {
      console.warn(error);
    } finally {
      setIsFileUploading(false);
    }
  }
  // TODO (?)
  async function handleUpdatePropertyDocument() {}
  async function handleUpdatePropertyDocuments() {
    const _updatePropertyDocumentsForm = {};
    for (const propertyDocument in propertyDocumentsImageFiles) {
      try {
        const uploadedFilePath = await uploadPropertyDocumentMediaFile(
          propertyDocuments.property_documents_id.toString(),
          propertyDocument,
          propertyDocumentsImageFiles[propertyDocument]
        );

        _updatePropertyDocumentsForm[propertyDocument] = uploadedFilePath;
      } catch (e) {
        console.warn(e);
      }
    }

    setUpdatePropertyDocumentsForm({
      ...updatePropertyDocumentsForm,
      ..._updatePropertyDocumentsForm,
    });

    const propertyDocumentsToUpdate: PropertiesDocuments["Update"] = {
      ...updatePropertyDocumentsForm,
      ..._updatePropertyDocumentsForm,
    };

    console.log("handleUpdatePropertyDocuments -- updatePropertyDocumentsForm", propertyDocumentsToUpdate);

    await updatePropertyDocuments({
      userId: session.user.id,
      propertyDocuments: propertyDocumentsToUpdate,
    }).then(() => {
      retrievePropertyDocuments();
    });
  }

  const _IconByDocumentStatus = ({ documentStatus }: { documentStatus: DocumentStatus }) => {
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
  };

  const _DocumentsStatuses = () => {
    function isCurrentGroupValid(group: (typeof groupedDocumentsStatus)[number]) {
      if (!group) return;

      const _criticities: number[] = Object.values(group.documents).map(
        (document) => DOCUMENT_STATUS_CRITICITY_MAP[document.status]
      );
      const maxCriticity = Math.max(..._criticities);

      return maxCriticity < 2;
    }

    return (
      <div className={classNames("grid grid-cols-5 gap-4")}>
        {groupedDocumentsStatus.map((group) => (
          <div key={`grouped-document-status-${group.title}`} className="flex flex-col">
            <div
              className={classNames(
                "flex justify-center px-10 py-4 rounded-md",
                isCurrentGroupValid(group) ? "bg-greenDK text-white" : "bg-gray-200"
              )}
            >
              <h2>Diagnotics</h2>
            </div>
            <div className="flex flex-col p-2">
              {Object.entries(group.documents).map(([documentName, documentInfo]) => (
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
    function getDocumentStatusText(status: DocumentStatus) {
      switch (status) {
        case DocumentStatus.APPROVED:
          return "a été approuvé";
        case DocumentStatus.MISSING:
          return "est manquant";
        case DocumentStatus.PENDING:
          return "est en attente de vérification";
        case DocumentStatus.REJECTED:
          return "à été rejeté";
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
      try {
        if (!e.target.files || e.target.files.length === 0) {
          throw new Error("You must select an image to upload.");
        }

        const file: File = e.target.files[0];
        const fileExtension = file.name.split(".").pop();
        const _file = new File([file], `${documentName}.${fileExtension}`, { type: file.type });

        const isValid = confirm("(TODO create better modal) file to upload : " + _file.name);

        console.log({ isValid });
        if (!isValid) {
          console.log("file upload canceled");
          return;
        }

        const { property_id } = selectedProperty.properties_documents[0];
        const uploadedFilePath = await uploadPropertyDocumentMediaFile(String(property_id), documentName, _file);

        const _updatedPropertyDocument: PropertiesDocuments["Update"] = {
          ...selectedProperty.properties_documents[0],
          [`${documentName}_path`]: uploadedFilePath,
        };

        await updatePropertyDocuments({
          userId: session.user.id,
          propertyDocuments: _updatedPropertyDocument,
        });

        initialLoad();
        alert("(TODO create better modal) File uploaded !");
      } catch (error) {
        console.warn(error);
      }
    }

    async function handleDocumentDelete() {
      const isValid = confirm("(TODO create better modal) Do you really want to delete this file ?");

      if (!isValid) {
        console.log("file deletion canceled");
        return;
      }

      console.log("CHECK", documentInfo.path);

      deletePropertyDocumentMediaFile(documentInfo.path);

      const _updatedPropertyDocument: PropertiesDocuments["Update"] = {
        ...selectedProperty.properties_documents[0],
        [`${documentName}_path`]: "",
      };

      await updatePropertyDocuments({
        userId: session.user.id,
        propertyDocuments: _updatedPropertyDocument,
      });

      initialLoad();
      alert("(TODO create better modal) File deleted !");
    }

    return (
      <div
        key={`property-document-${documentName}-${documentInfo.status}`}
        className="grid grid-cols-[2fr_5fr_1fr_1fr] gap-8 p-4 border-b h-56"
      >
        {/* File image */}
        <div className="border h-full flex justify-center items-center overflow-hidden">
          {documentInfo.path && (
            <img src={getPropertyDocumentImageSrc({ propertyDocumentImagePath: documentInfo.path })} alt={documentName} />
          )}
        </div>
        {/* File Details */}
        <div className="flex flex-col">
          <h2 className="text-lg mb-2">{DOCUMENT_FIELD_LABEL_MAP[documentName].long}</h2>
          <div className={classNames("flex items-center gap-2", getStatusTextColor(documentInfo.status))}>
            <div className="min-w-6">
              <_IconByDocumentStatus documentStatus={documentInfo.status} />
            </div>
            <p className="text-sm font-semibold">
              Votre {DOCUMENT_FIELD_LABEL_MAP[documentName].short} {getDocumentStatusText(documentInfo.status)}
            </p>
          </div>
        </div>

        {/* Edit Button */}
        <div className="flex justify-center items-center text-gray-500 hover:text-greenDK">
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

        {/* Delete Button */}
        <button
          className="flex justify-center items-center text-gray-500 hover:text-greenDK"
          onClick={() => handleDocumentDelete()}
        >
          <TrashIcon className="w-7" />
        </button>
      </div>
    );
  };

  return (
    <div className="mx-5 mt-5">
      <header className="mb-8">
        <h2 className="text-4xl">Uploader mes justificatifs</h2>
      </header>

      <div className="flex items-center mb-8">
        <Link href="/user/owner/properties">
          <p className="text-sm text-[#24b47e] underline">Tous mes biens</p>
        </Link>
        <ChevronRightIcon className="w-5 h-5 text-[#24b47e]" />
        {<p className="text-sm text-[#24b47e] underline">{selectedProperty?.address}</p>}
      </div>

      <div className="mb-6">
        <h2 className="text-3xl text-greenDK">{selectedProperty?.address}</h2>
        <h3 className="text-xl">
          {selectedProperty?.surface} m² - {selectedProperty?.price}€ / mois
        </h3>
      </div>

      {/* Alert div if documents are missing or invalid */}
      <div className="border-l-8 border-orange-600 rounded-md shadow-shadowDK mb-8 p-4">
        <h2 className="text-md">
          Vos documents sont obligatoire pour la mise en lcoation et la gestion de votre bien. Nous ne precedrons pas a la mise en
          location sans ces documents
        </h2>
      </div>

      {/* Documents status */}
      <div className="mb-8">
        <_DocumentsStatuses />
      </div>

      {/* Tips div for documents updloads */}
      <div className="border-l-8 border-greenDK rounded-md shadow-shadowDK mb-8 p-4">
        <h2 className="text-lg text-greenDK mb-1">Ajout des documents</h2>
        <h3 className="text-md">
          La tailles des documents ne doit pas depasser <span className="text-greenDK">5 Mo</span>. pour Reducire la taille de vos
          documents, vous pouvez utilisez le service{" "}
          <a target="_blank" href="https://smallpdf.com/fr/compresser-pdf" className="text-greenDK underline">
            smallpdf
          </a>{" "}
          ou{" "}
          <a target="_blank" href="https://www.ilovepdf.com/fr/compresser_pdf" className="text-greenDK underline">
            ilovepdf
          </a>
          .
        </h3>
      </div>

      <div className="shadow-shadowDK rounded-md">
        <header className="grid grid-cols-[2fr_5fr_1fr_1fr] gap-8 p-4 bg-gray-100 border-b">
          <h3>Fichier</h3>
          <h3>Détails</h3>
          <h3 className="justify-self-center">Modifier</h3>
          <h3 className="justify-self-center">Supprimer</h3>
        </header>
        <div className="flex flex-col">
          {groupedDocumentsStatus.flatMap((group) => {
            return Object.entries(group.documents).map(([documentName, documentInfo]) => (
              <_DocumentRow
                key={`property-document-${documentName}-${documentInfo.status}`}
                documentName={documentName}
                documentInfo={documentInfo}
              />
            ));
          })}
        </div>
      </div>

      {/* TODO REMOVE */}
      {/*
      <div className="text-white font-bold">
        <h1 className="">{`Propriété ID: ${property_id}`}</h1>
        <div key={propertyDocuments?.property_documents_id}>
          <h2>{`Documents de la propriété ID: ${propertyDocuments?.property_documents_id}`}</h2>
        </div>
      </div>

      <div className="flex flex-wrap justify-between py-10">
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-[#24b47e]">IDENTITÉ</h2>
          <PropertyDocumentComp
            isFileUploading={isFileUploading}
            downloadDocumentButtonLabel="Télécharger votre pièce d'identité"
            updateDocumentButtonLabel="Mettre à jour votre pièce d'identité"
            propertyDocumentImage={propertyDocuments?.owner_identity_card_path}
            handleLoadPropertyDocumentFile={(e) => handleLoadPropertyDocumentFile(e, "owner_identity_card_path")}
            propertyDocumentImageFilePath={propertyDocumentsImageFiles?.owner_identity_card_path}
            propertyDocumentStatus={propertyDocuments?.owner_identity_card_status}
            propertyDocumentName="owner_identity_card_path"
            handleUpdatePropertyDocument={handleUpdatePropertyDocuments}
          />
          <PropertyDocumentComp
            isFileUploading={isFileUploading}
            downloadDocumentButtonLabel="Télécharger votre RIB"
            updateDocumentButtonLabel="Mettre à jour votre RIB"
            propertyDocumentImage={propertyDocuments?.owner_rib_path}
            handleLoadPropertyDocumentFile={(e) => handleLoadPropertyDocumentFile(e, "owner_rib_path")}
            propertyDocumentImageFilePath={propertyDocumentsImageFiles?.owner_rib_path}
            propertyDocumentStatus={propertyDocuments?.owner_rib_status}
            propertyDocumentName="owner_rib_path"
            handleUpdatePropertyDocument={handleUpdatePropertyDocuments}
          />
          <PropertyDocumentComp
            isFileUploading={isFileUploading}
            downloadDocumentButtonLabel="Télécharger le statut de la SCI"
            updateDocumentButtonLabel="Mettre à jour le statut de la SCI"
            propertyDocumentImage={propertyDocuments?.sci_path}
            handleLoadPropertyDocumentFile={(e) => handleLoadPropertyDocumentFile(e, "sci_path")}
            propertyDocumentImageFilePath={propertyDocumentsImageFiles?.sci_path}
            propertyDocumentStatus={propertyDocuments?.sci_status}
            propertyDocumentName="sci_path"
            handleUpdatePropertyDocument={handleUpdatePropertyDocuments}
          />
          <PropertyDocumentComp
            isFileUploading={isFileUploading}
            downloadDocumentButtonLabel="Télécharger extrait K-bis"
            updateDocumentButtonLabel="Mettre à jour le K-bis"
            propertyDocumentImage={propertyDocuments?.kbis_path}
            handleLoadPropertyDocumentFile={(e) => handleLoadPropertyDocumentFile(e, "kbis_path")}
            propertyDocumentImageFilePath={propertyDocumentsImageFiles?.kbis_path}
            propertyDocumentStatus={propertyDocuments?.kbis_status}
            propertyDocumentName="kbis_path"
            handleUpdatePropertyDocument={handleUpdatePropertyDocuments}
          />
        </div>
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-[#24b47e]">LOGEMENT</h2>
          <PropertyDocumentComp
            isFileUploading={isFileUploading}
            downloadDocumentButtonLabel="Télécharger titre de propriété"
            updateDocumentButtonLabel="Mettre à jour le titre de propriété"
            propertyDocumentImage={propertyDocuments?.title_deed_path}
            handleLoadPropertyDocumentFile={(e) => handleLoadPropertyDocumentFile(e, "title_deed_path")}
            propertyDocumentImageFilePath={propertyDocumentsImageFiles?.title_deed_path}
            propertyDocumentStatus={propertyDocuments?.title_deed_status}
            propertyDocumentName="title_deed_path"
            handleUpdatePropertyDocument={handleUpdatePropertyDocuments}
          />
          <PropertyDocumentComp
            isFileUploading={isFileUploading}
            downloadDocumentButtonLabel="Télécharger assurance du logement"
            updateDocumentButtonLabel="Mettre à jour assurance du logement"
            propertyDocumentImage={propertyDocuments?.housing_insurance_path}
            handleLoadPropertyDocumentFile={(e) => handleLoadPropertyDocumentFile(e, "housing_insurance_path")}
            propertyDocumentImageFilePath={propertyDocumentsImageFiles?.housing_insurance_path}
            propertyDocumentStatus={propertyDocuments?.housing_insurance_status}
            propertyDocumentName="housing_insurance_path"
            handleUpdatePropertyDocument={handleUpdatePropertyDocuments}
          />
          <PropertyDocumentComp
            isFileUploading={isFileUploading}
            downloadDocumentButtonLabel="Télécharger dernier décompte de charges"
            updateDocumentButtonLabel="Mettre à jour dernier décompte de charges"
            propertyDocumentImage={propertyDocuments?.last_statement_of_charges_path}
            handleLoadPropertyDocumentFile={(e) => handleLoadPropertyDocumentFile(e, "last_statement_of_charges_path")}
            propertyDocumentImageFilePath={propertyDocumentsImageFiles?.last_statement_of_charges_path}
            propertyDocumentStatus={propertyDocuments?.last_statement_of_charges_status}
            propertyDocumentName="last_statement_of_charges_path"
            handleUpdatePropertyDocument={handleUpdatePropertyDocuments}
          />
        </div>
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-[#24b47e]">COPROPRIÉTÉ</h2>
          <PropertyDocumentComp
            isFileUploading={isFileUploading}
            downloadDocumentButtonLabel="Télécharger dernier appel de fonds"
            updateDocumentButtonLabel="Mettre à jour dernier appel de fonds"
            propertyDocumentImage={propertyDocuments?.last_call_for_funds_path}
            handleLoadPropertyDocumentFile={(e) => handleLoadPropertyDocumentFile(e, "last_call_for_funds_path")}
            propertyDocumentImageFilePath={propertyDocumentsImageFiles?.last_call_for_funds_path}
            propertyDocumentStatus={propertyDocuments?.last_call_for_funds_status}
            propertyDocumentName="last_call_for_funds_path"
            handleUpdatePropertyDocument={handleUpdatePropertyDocuments}
          />
          <PropertyDocumentComp
            isFileUploading={isFileUploading}
            downloadDocumentButtonLabel="Télécharger règlement de copropriété"
            updateDocumentButtonLabel="Mettre à jour règlement de copropriété"
            propertyDocumentImage={propertyDocuments?.["rules_of_co_ownership_path"]}
            handleLoadPropertyDocumentFile={(e) => handleLoadPropertyDocumentFile(e, "rules_of_co_ownership_path")}
            propertyDocumentImageFilePath={propertyDocumentsImageFiles?.["rules_of_co_ownership_path"]}
            propertyDocumentStatus={propertyDocuments?.["rules_of_co-ownership_status"]}
            propertyDocumentName="rules_of_co_ownership_path"
            handleUpdatePropertyDocument={handleUpdatePropertyDocuments}
          />
        </div>
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-[#24b47e]">IMPÔTS</h2>
          <PropertyDocumentComp
            isFileUploading={isFileUploading}
            downloadDocumentButtonLabel="Télécharger dernière taxe foncière"
            updateDocumentButtonLabel="Mettre à jour dernière taxe foncière"
            handleLoadPropertyDocumentFile={(e) => handleLoadPropertyDocumentFile(e, "last_property_tax_path")}
            propertyDocumentName="last_property_tax_path"
            propertyDocumentImage={propertyDocuments?.last_property_tax_path}
            propertyDocumentImageFilePath={propertyDocumentsImageFiles?.last_property_tax_path}
            propertyDocumentStatus={propertyDocuments?.last_property_tax_status}
            handleUpdatePropertyDocument={handleUpdatePropertyDocuments}
          />
        </div>
      </div>

      <button onClick={handleUpdatePropertyDocuments} className="primary text-white font-bold border">
        Mettre à jour tous les documents
      </button>
      */}
    </div>
  );
}

const PropertyDocumentComp = ({
  isFileUploading,
  downloadDocumentButtonLabel,
  handleLoadPropertyDocumentFile,
  updateDocumentButtonLabel,
  propertyDocumentImageFilePath,
  propertyDocumentStatus,
  propertyDocumentName,
  propertyDocumentImage,
  handleUpdatePropertyDocument,
}) => {
  return (
    <div>
      <div>
        <div className="font-bold border border-[#24b47e] text-white text-center p-2">
          <label className="text-black" htmlFor={propertyDocumentName}>
            {isFileUploading ? "Téléchargement en cours ..." : downloadDocumentButtonLabel}
          </label>
          <input
            style={{
              visibility: "hidden",
              position: "absolute",
            }}
            type="file"
            accept="image/*, application/pdf"
            id={propertyDocumentName}
            onChange={handleLoadPropertyDocumentFile}
            disabled={isFileUploading}
          />
        </div>
        <div className="">
          {propertyDocumentImageFilePath && (
            <p key={propertyDocumentImageFilePath?.name}>{propertyDocumentImageFilePath?.name}</p>
          )}
        </div>
      </div>
      <button onClick={handleUpdatePropertyDocument} className="text-black font-bold border primary block ">
        {updateDocumentButtonLabel}
      </button>
      <div>
        Statut:{" "}
        {propertyDocumentStatus === null ? "En attente de validation" : propertyDocumentStatus === false ? "invalide" : "validé"}{" "}
      </div>
      <div className="text-[#24b47e]">
        Image to display:
        <h3 className="text-[#24b47e]">{propertyDocumentImage}</h3>
        <img
          className="w-52"
          src={`${SUPABASE_PUBLIC_STORAGE_URL}/property-documents/${propertyDocumentImage}`}
          alt={propertyDocumentImage}
        />
      </div>
    </div>
  );
};
