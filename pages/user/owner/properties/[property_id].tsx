import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import {
  PropertiesDocuments,
  getUserPropertyDocuments,
  updatePropertyDocuments,
  uploadPropertyDocumentMediaFile,
} from "@/services/PropertiesDocumentsService";
import { useSession } from "@supabase/auth-helpers-react";

type Props = {};

type PropertyDocumentsImageFiles = {
  housing_insurance_path: File;
  kbis_path: File;
  last_call_for_funds_path: File;
  last_property_tax_path: File;
  last_statement_of_charges_path: File;
  owner_identity_card_path: File;
  owner_rib_path: File;
  "rules_of_co-ownership_path": File;
  sci_path: File;
  title_deed_path: File;
};

export default function PropertyDetails({}: Props) {
  const router = useRouter();
  const { propertyId } = router.query;
  const session = useSession();
  const [propertyDocuments, setPropertyDocuments] = useState<PropertiesDocuments["Row"]>(null);
  const [propertyDocumentsImageFiles, setPropertyDocumentsImageFiles] =
    useState<PropertyDocumentsImageFiles>();
  const [updatePropertyDocumentsForm, setUpdatePropertyDocumentsForm] = useState<
    PropertiesDocuments["Update"] | null
  >(null);

  // Loading states
  const [isFileUploading, setIsFileUploading] = useState(false);

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }

    retrievePropertyDocuments();
  }, [session]);

  useEffect(() => {
    // console.log("[property_id.tsx] -- property documents: ", propertyDocuments);
    // console.log("[property_id.tsx] -- property documents image files: ", propertyDocumentsImageFiles);
    console.log("[property_id.tsx] -- update property documents: ", updatePropertyDocumentsForm);
  }, [propertyDocuments, updatePropertyDocumentsForm, propertyDocumentsImageFiles]);

  async function retrievePropertyDocuments() {
    // console.log("propertyId: ", propertyId);
    const _propertyDocuments = await getUserPropertyDocuments({
      userId: session.user.id,
      propertyId: Number(propertyId),
    });
    // console.log("properties documents: ", _propertyDocuments[0]);

    if (!_propertyDocuments) {
      return console.warn("No property documents retrieved");
    }

    setPropertyDocuments(_propertyDocuments[0]);

    const { properties, ...rest } = _propertyDocuments[0];
    // console.log("rest: ", rest);
    // console.log("properties: ", properties);

    setUpdatePropertyDocumentsForm(rest);
  }

  async function handleLoadPropertyDocumentFile(
    e: React.ChangeEvent<HTMLInputElement>,
    propertyDocumentName: string
  ) {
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

  // TODO
  async function handleUpdatePropertyDocument() {
    if (!session.user.id) {
      return console.warn("No active session");
    }

    try {
      const uploadedFilePath = await uploadPropertyDocumentMediaFile(
        // session.user.id,
        propertyId,
        "piece-identite",
        tmpPropertyDocumentImageFile
      );

      const _property_document_media = {
        image_filepath: uploadedFilePath || "",
        description: "image description",
      };

      console.log("_property_document_media", _property_document_media);

      return _property_document_media;
    } catch (e) {
      console.warn(e);
    }
  }

  async function handleUpdatePropertyDocuments() {
    const _updatePropertyDocumentsForm = {};
    for (const propertyDocument in propertyDocumentsImageFiles) {
      try {
        // const uploadedFilePath = await uploadPropertyDocumentMediaFile(
        //   propertyId,
        //   propertyDocument,
        //   propertyDocumentsImageFiles[propertyDocument]
        // );
        const uploadedFilePath = "propertyId/folderName/fileName";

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
      // Remove properties attribute to use it
      // ...propertyDocuments,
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

  return (
    <div className="mx-5 space-y-5 mt-5">
      <div className="text-white font-bold">
        <h1>{`Propriété ID: ${propertyId}`}</h1>
        <div key={propertyDocuments?.property_documents_id}>
          <h2>{`Documents de la propriété ID: ${propertyDocuments?.property_documents_id}`}</h2>
        </div>
      </div>

      <div className="flex flex-wrap justify-between py-10">
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-[#24b47e]">LOGEMENT</h2>
          <PropertyDocumentComp
            isFileUploading={isFileUploading}
            downloadDocumentButtonLabel="Télécharger votre pièce d'identité"
            updateDocumentButtonLabel="Mettre à jour votre pièce d'identité"
            propertyDocumentImage={propertyDocuments?.owner_identity_card_path}
            handleLoadPropertyDocumentFile={(e) =>
              handleLoadPropertyDocumentFile(e, "owner_identity_card_path")
            }
            propertyDocumentImageFilePath={propertyDocumentsImageFiles?.owner_identity_card_path}
            propertyDocumentStatus={propertyDocuments?.owner_identity_card_status}
            propertyDocumentName="owner_identity_card_path"
            handleUpdatePropertyDocument={() => handleUpdatePropertyDocument()}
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
            handleUpdatePropertyDocument={() => handleUpdatePropertyDocument()}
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
            handleUpdatePropertyDocument={() => handleUpdatePropertyDocument()}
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
            handleUpdatePropertyDocument={() => handleUpdatePropertyDocument()}
          />
        </div>
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-[#24b47e]">COPROPRIÉTÉ</h2>
          <PropertyDocumentComp
            isFileUploading={isFileUploading}
            downloadDocumentButtonLabel="Télécharger titre de propriété"
            updateDocumentButtonLabel="Mettre à jour le titre de propriété"
            propertyDocumentImage={propertyDocuments?.title_deed_path}
            handleLoadPropertyDocumentFile={(e) => handleLoadPropertyDocumentFile(e, "title_deed_path")}
            propertyDocumentImageFilePath={propertyDocumentsImageFiles?.title_deed_path}
            propertyDocumentStatus={propertyDocuments?.title_deed_status}
            propertyDocumentName="title_deed_path"
            handleUpdatePropertyDocument={() => handleUpdatePropertyDocument()}
          />
          <PropertyDocumentComp
            isFileUploading={isFileUploading}
            downloadDocumentButtonLabel="Télécharger assurance du logement"
            updateDocumentButtonLabel="Mettre à jour assurance du logement"
            propertyDocumentImage={propertyDocuments?.housing_insurance_path}
            handleLoadPropertyDocumentFile={(e) =>
              handleLoadPropertyDocumentFile(e, "housing_insurance_path")
            }
            propertyDocumentImageFilePath={propertyDocumentsImageFiles?.housing_insurance_path}
            propertyDocumentStatus={propertyDocuments?.housing_insurance_status}
            propertyDocumentName="housing_insurance_path"
            handleUpdatePropertyDocument={() => handleUpdatePropertyDocument()}
          />
          <PropertyDocumentComp
            isFileUploading={isFileUploading}
            downloadDocumentButtonLabel="Télécharger dernier décompte de charges"
            updateDocumentButtonLabel="Mettre à jour dernier décompte de charges"
            propertyDocumentImage={propertyDocuments?.last_statement_of_charges_path}
            handleLoadPropertyDocumentFile={(e) =>
              handleLoadPropertyDocumentFile(e, "last_statement_of_charges_path")
            }
            propertyDocumentImageFilePath={propertyDocumentsImageFiles?.last_statement_of_charges_path}
            propertyDocumentStatus={propertyDocuments?.last_statement_of_charges_status}
            propertyDocumentName="last_statement_of_charges_path"
            handleUpdatePropertyDocument={() => handleUpdatePropertyDocument()}
          />
        </div>
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-[#24b47e]">IDENTITÉ</h2>
          <PropertyDocumentComp
            isFileUploading={isFileUploading}
            downloadDocumentButtonLabel="Télécharger dernier appel de fonds"
            updateDocumentButtonLabel="Mettre à jour dernier appel de fonds"
            propertyDocumentImage={propertyDocuments?.last_call_for_funds_path}
            handleLoadPropertyDocumentFile={(e) =>
              handleLoadPropertyDocumentFile(e, "last_call_for_funds_path")
            }
            propertyDocumentImageFilePath={propertyDocumentsImageFiles?.last_call_for_funds_path}
            propertyDocumentStatus={propertyDocuments?.last_call_for_funds_status}
            propertyDocumentName="last_call_for_funds_path"
            handleUpdatePropertyDocument={() => handleUpdatePropertyDocument()}
          />
          <PropertyDocumentComp
            isFileUploading={isFileUploading}
            downloadDocumentButtonLabel="Télécharger règlement de copropriété"
            updateDocumentButtonLabel="Mettre à jour règlement de copropriété"
            propertyDocumentImage={propertyDocuments?.["rules_of_co-ownership_status"]}
            handleLoadPropertyDocumentFile={(e) =>
              handleLoadPropertyDocumentFile(e, "rules_of_co-ownership_path")
            }
            propertyDocumentImageFilePath={propertyDocumentsImageFiles?.["rules_of_co-ownership_path"]}
            propertyDocumentStatus={propertyDocuments?.["rules_of_co-ownership_status"]}
            propertyDocumentName="rules_of_co-ownership_path"
            handleUpdatePropertyDocument={() => handleUpdatePropertyDocument()}
          />
        </div>
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-[#24b47e]">IMPÔTS</h2>
          <PropertyDocumentComp
            isFileUploading={isFileUploading}
            downloadDocumentButtonLabel="Télécharger dernière taxe foncière"
            updateDocumentButtonLabel="Mettre à jour dernière taxe foncière"
            handleLoadPropertyDocumentFile={(e) =>
              handleLoadPropertyDocumentFile(e, "last_property_tax_path")
            }
            propertyDocumentName="last_property_tax_path"
            propertyDocumentImage={propertyDocuments?.last_property_tax_path}
            propertyDocumentImageFilePath={propertyDocumentsImageFiles?.last_property_tax_path}
            propertyDocumentStatus={propertyDocuments?.last_property_tax_status}
            handleUpdatePropertyDocument={() => handleUpdatePropertyDocument()}
          />
        </div>
      </div>

      <button onClick={handleUpdatePropertyDocuments} className="primary text-white font-bold border">
        Mettre à jour tous les documents
      </button>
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
          <label className="text-white" htmlFor={propertyDocumentName}>
            {isFileUploading ? "Téléchargement en cours ..." : downloadDocumentButtonLabel}
          </label>
          <input
            style={{
              visibility: "hidden",
              position: "absolute",
            }}
            type="file"
            id={propertyDocumentName}
            accept="image/*"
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
      <button onClick={handleUpdatePropertyDocument} className="text-white font-bold border primary block ">
        {updateDocumentButtonLabel}
      </button>
      <div>
        Statut:{" "}
        {propertyDocumentStatus === null
          ? "En attente de validation"
          : propertyDocumentStatus === false
          ? "invalide"
          : "validé"}{" "}
      </div>
      <div className="text-[#24b47e]">
        Image to display:
        <h3 className="text-[#24b47e]">{propertyDocumentImage}</h3>
      </div>
    </div>
  );
};
