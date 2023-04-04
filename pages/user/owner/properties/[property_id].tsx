import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import {
  PropertiesDocuments,
  getUserPropertyDocuments,
  createPropertyDocuments,
  updatePropertyDocuments,
  deletePropertyDocuments,
  uploadPropertyDocumentMediaFile,
} from "@/services/PropertiesDocumentsService";
import { useSession } from "@supabase/auth-helpers-react";

type Props = {};

const INITIAL_CREATE_PROPERTY_DOCUMENTS_FORM_VALUE: PropertiesDocuments["Insert"] = {
  housing_insurance_path: "",
  housing_insurance_status: null,
  kbis_path: "",
  kbis_status: false,
  last_call_for_funds_path: "",
  last_call_for_funds_status: false,
  last_property_tax_path: "",
  last_property_tax_status: false,
  last_statement_of_charges_path: "",
  last_statement_of_charges_status: false,
  owner_identity_card_path: "",
  owner_identity_card_status: false,
  owner_rib_path: "",
  owner_rib_status: false,
  "rules_of_co-ownership_path": "",
  "rules_of_co-ownership_status": false,
  sci_path: "",
  sci_status: false,
  title_deed_path: "",
  title_deed_status: false,
};

export default function PropertyDetails({}: Props) {
  const router = useRouter();
  const { propertyId } = router.query;
  const session = useSession();
  const [propertyDocuments, setPropertyDocuments] = useState<PropertiesDocuments["Row"][]>([]);
  const [createPropertyDocumentsForm, setCreatePropertyDocumentsForm] = useState<
    PropertiesDocuments["Insert"]
  >({
    ...INITIAL_CREATE_PROPERTY_DOCUMENTS_FORM_VALUE,
  });
  const [updatePropertyForm, setUpdatePropertyForm] = useState<PropertiesDocuments["Update"] | null>(null);
  const [tmpPropertyDocumentImageFile, setTmpPropertyDocumentImageFile] = useState<File>(null);

  // Loading states
  const [isTmpFileUploading, setIsTmpFileUploading] = useState(false);

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }

    retrieveUserPropertyDocuments();
  }, [session]);

  useEffect(() => {
    console.log(
      "[property_id.tsx] -- property documents: ",
      propertyDocuments[0]?.owner_identity_card_status
    );
  }, [propertyDocuments]);

  async function retrieveUserPropertyDocuments() {
    // console.log("propertyId: ", propertyId);
    const _propertyDocuments = await getUserPropertyDocuments({
      userId: session.user.id,
      propertyId: Number(propertyId),
    });
    // console.log("properties documents: ", _propertyDocuments);
    if (!_propertyDocuments) {
      return console.warn("No property documents retrieved");
    }

    setPropertyDocuments(_propertyDocuments);
  }

  async function handleCreateUserPropertyDocuments() {
    if (!session?.user?.id) {
      return console.warn("No user logged in");
    }

    const propertyDocumentsToInsert: PropertiesDocuments["Insert"] = {
      ...createPropertyDocumentsForm,
      property_id: Number(propertyId),
    };

    console.log("[handleCreatePropertyDocuments] insert", propertyDocumentsToInsert);

    await createPropertyDocuments({
      userId: session.user.id,
      propertyDocuments: [propertyDocumentsToInsert],
    }).then(() => {
      setCreatePropertyDocumentsForm({ ...INITIAL_CREATE_PROPERTY_DOCUMENTS_FORM_VALUE });
      // setTmpPropertyImageFiles([]);
      retrieveUserPropertyDocuments();
    });
  }

  // TODO: Finish it
  async function handleUpdateUserPropertyDocuments() {
    setUpdatePropertyForm({
      ...propertyDocuments[0],
      housing_insurance_path: "updated housing insurance path",
    });
    console.log("[handleUpdateUserPropertyDocuments] update 0", updatePropertyForm);

    // const removeKeyNamedProperties = () => {
    setUpdatePropertyForm((current) => {
      const { properties, ...rest } = current;

      return rest;
    });
    // };

    console.log("[handleUpdateUserPropertyDocuments] update 1", updatePropertyForm);

    // await updatePropertyDocuments({
    //   userId: session.user.id,
    //   propertyDocuments: updatePropertyForm,
    // });
  }

  async function handleDeleteUserPropertyDocuments(
    propertyDocumentsId: PropertiesDocuments["Row"]["property_documents_id"]
  ) {
    await deletePropertyDocuments({ propertyDocumentsId }).then(() => retrieveUserPropertyDocuments());
  }

  async function handleLoadTmpPropertyDocumentImageFile(e: React.ChangeEvent<HTMLInputElement>) {
    try {
      setIsTmpFileUploading(true);

      if (!e.target.files || e.target.files.length === 0) {
        throw new Error("You must select an image to upload.");
      }

      const file = e.target.files[0];
      setTmpPropertyDocumentImageFile(file);
    } catch (error) {
      console.warn(error);
    } finally {
      setIsTmpFileUploading(false);
    }
  }

  async function handleStoreUserPropertyDocument() {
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

  return (
    <div className="mx-5 space-y-5 mt-5">
      <div className="text-white font-bold">
        <h1>{`Propriété ID: ${propertyId}`}</h1>
        {propertyDocuments.map((propertyDocument) => (
          <div key={propertyDocument.property_documents_id}>
            <h2>{`Documents de la propriété ID: ${propertyDocument.property_documents_id}`}</h2>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap justify-between py-10">
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-[#24b47e]">LOGEMENT</h2>
          <div>
            <div>
              <div className="font-bold border border-[#24b47e] text-white text-center p-2">
                <label className="text-white" htmlFor="single">
                  {isTmpFileUploading ? "Téléchargement en cours ..." : "Télécharger votre pièce d'identité"}
                </label>
                <input
                  style={{
                    visibility: "hidden",
                    position: "absolute",
                  }}
                  type="file"
                  id="single"
                  accept="image/*"
                  onChange={handleLoadTmpPropertyDocumentImageFile}
                  disabled={isTmpFileUploading}
                />
              </div>
              <div className="">
                {tmpPropertyDocumentImageFile && (
                  <p key={tmpPropertyDocumentImageFile.name}>{tmpPropertyDocumentImageFile.name}</p>
                )}
              </div>
            </div>
            <button
              onClick={() => handleStoreUserPropertyDocument()}
              className="text-white font-bold border primary block "
            >
              Mettre à jour votre pièce d'identité
            </button>
            <div>
              Statut:{" "}
              {propertyDocuments[0]?.owner_identity_card_status === null
                ? "En attente de validation"
                : propertyDocuments[0]?.owner_identity_card_status === false
                ? "invalide"
                : "validé"}{" "}
            </div>
          </div>
          <div>
            <button
              onClick={() => handleUpdateUserPropertyDocuments()}
              className="text-primary font-bold border border-[#24b47e]"
            >
              Télécharger RIB
            </button>
            <div>
              Statut:{" "}
              {propertyDocuments[0]?.owner_rib_status === null
                ? "En attente de validation"
                : propertyDocuments[0]?.owner_rib_status === false
                ? "invalide"
                : "validé"}{" "}
            </div>
          </div>
          <div>
            <button
              onClick={() => handleUpdateUserPropertyDocuments()}
              className="text-primary font-bold border border-[#24b47e]"
            >
              Télécharger statut de la SCI
            </button>
            <div>
              Statut:{" "}
              {propertyDocuments[0]?.sci_status === null
                ? "En attente de validation"
                : propertyDocuments[0]?.sci_status === false
                ? "invalide"
                : "validé"}{" "}
            </div>
          </div>
          <div>
            <button
              onClick={() => handleUpdateUserPropertyDocuments()}
              className="text-primary font-bold border border-[#24b47e]"
            >
              Télécharger extrait K-bis
            </button>
            <div>
              Statut:{" "}
              {propertyDocuments[0]?.kbis_status === null
                ? "En attente de validation"
                : propertyDocuments[0]?.kbis_status === false
                ? "invalide"
                : "validé"}{" "}
            </div>
          </div>
        </div>
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-[#24b47e]">COPROPRIÉTÉ</h2>
          <div>
            <button
              onClick={() => handleUpdateUserPropertyDocuments()}
              className="text-primary font-bold border border-[#24b47e]"
            >
              Télécharger titre de propriété
            </button>
            <div>
              Statut:{" "}
              {propertyDocuments[0]?.title_deed_status === null
                ? "En attente de validation"
                : propertyDocuments[0]?.title_deed_status === false
                ? "invalide"
                : "validé"}{" "}
            </div>
          </div>
          <div>
            <button
              onClick={() => handleUpdateUserPropertyDocuments()}
              className="text-primary font-bold border border-[#24b47e]"
            >
              Télécharger assurance du logement
            </button>
            <div>
              Statut:{" "}
              {propertyDocuments[0]?.housing_insurance_status === null
                ? "En attente de validation"
                : propertyDocuments[0]?.housing_insurance_status === false
                ? "invalide"
                : "validé"}{" "}
            </div>
          </div>
          <div>
            <button
              onClick={() => handleUpdateUserPropertyDocuments()}
              className="text-primary font-bold border border-[#24b47e]"
            >
              Télécharger dernier décompte de charges
            </button>
            <div>
              Statut:{" "}
              {propertyDocuments[0]?.last_statement_of_charges_status === null
                ? "En attente de validation"
                : propertyDocuments[0]?.last_statement_of_charges_status === false
                ? "invalide"
                : "validé"}{" "}
            </div>
          </div>
        </div>
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-[#24b47e]">IDENTITÉ</h2>
          <div>
            <button
              onClick={() => handleUpdateUserPropertyDocuments()}
              className="text-primary font-bold border border-[#24b47e]"
            >
              Télécharger dernier appel de fonds
            </button>
            <div>
              Statut:{" "}
              {propertyDocuments[0]?.last_call_for_funds_status === null
                ? "En attente de validation"
                : propertyDocuments[0]?.last_call_for_funds_status === false
                ? "invalide"
                : "validé"}{" "}
            </div>
          </div>
          <div>
            <button
              onClick={() => handleUpdateUserPropertyDocuments()}
              className="text-primary font-bold border border-[#24b47e]"
            >
              Télécharger règlement de copropriété
            </button>
            {/* <div>
              Statut:{" "}
              {propertyDocuments[0]["rules_of_co-ownership_status"] === null
                ? "En attente de validation"
                : propertyDocuments[0]["rules_of_co-ownership_status"] === false
                ? "invalide"
                : "validé"}{" "}
            </div> */}
          </div>
        </div>
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-[#24b47e]">IMPÔTS</h2>
          <div>
            <button
              onClick={() => handleUpdateUserPropertyDocuments()}
              className="text-primary font-bold border border-[#24b47e]"
            >
              Télécharger dernière taxe foncière
            </button>
            <div>
              Statut:{" "}
              {propertyDocuments[0]?.last_property_tax_status === null
                ? "En attente de validation"
                : propertyDocuments[0]?.last_property_tax_status === false
                ? "invalide"
                : "validé"}{" "}
            </div>
          </div>
        </div>
      </div>

      <button onClick={handleCreateUserPropertyDocuments} className="primary text-white font-bold border">
        Mettre à jour les documents
      </button>

      {/* <button
        onClick={() => handleUpdateUserPropertyDocuments()}
        className="text-[#F6E05E] font-bold border border-[#F6E05E]"
      >
        UPDATE PROPERTY DOCUMENTS
      </button>
      <button
        onClick={() => handleDeleteUserPropertyDocuments(9)}
        className="text-[#E53E3E] font-bold border border-[#E53E3E]"
      >
        DELETE PROPERTY DOCUMENTS
      </button> */}
    </div>
  );
}
