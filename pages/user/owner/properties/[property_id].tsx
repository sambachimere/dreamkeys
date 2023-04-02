import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import {
  PropertiesDocuments,
  getUserPropertyDocuments,
  createPropertyDocuments,
  updatePropertyDocuments,
  deletePropertyDocuments,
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

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }

    retrieveUserPropertyDocuments();
  }, [session]);

  useEffect(() => {
    console.log("[property_id.tsx] -- property documents: ", propertyDocuments);
  }, [propertyDocuments]);

  async function retrieveUserPropertyDocuments() {
    console.log("propertyId: ", propertyId);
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

  async function handleCreatePropertyDocuments() {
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

  async function deleteUserPropertyDocuments(
    propertyDocumentsId: PropertiesDocuments["Row"]["property_documents_id"]
  ) {
    await deletePropertyDocuments({ propertyDocumentsId }).then(() => retrieveUserPropertyDocuments());
  }

  // light orange text-[#F6E05E]

  return (
    <div className="mx-5 space-y-5 mt-5">
      <h1>{`Propriété: ${propertyId}`}</h1>
      <button onClick={handleCreatePropertyDocuments} className="text-white font-bold border">
        Create property documents
      </button>

      {propertyDocuments.map((propertyDocument) => (
        <div key={propertyDocument.property_documents_id} className="text-white font-bold">
          <h2>{`property_documents_id: ${propertyDocument.property_documents_id}`}</h2>
        </div>
      ))}
      <button
        onClick={() => deleteUserPropertyDocuments(5)}
        className="text-[#F6E05E] font-bold border border-[#F6E05E]"
      >
        UPDATE PROPERTY DOCUMENTS
      </button>
      <button
        onClick={() => deleteUserPropertyDocuments(5)}
        className="text-[#E53E3E] font-bold border border-[#E53E3E]"
      >
        DELETE PROPERTY DOCUMENTS
      </button>
    </div>
  );
}
