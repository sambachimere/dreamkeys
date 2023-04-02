import { UserTypes } from "./../types/core/UserTypes";
import { Database } from "@/types/database/schema";
import { supabase } from "@/utils/supabase";
import { getProfileByUserId } from "./ProfileService";

export type PropertiesDocuments = Database["public"]["Tables"]["properties_documents"];

export async function getUserPropertyDocuments(params: { userId: string; propertyId: number }) {
  if (!params.userId || !params.propertyId) {
    return console.warn("Unable to retrieve user property documents: Missing params");
  }

  let propertyDocuments;

  Promise.all([
    supabase
      .from("properties")
      .select("*")
      .eq("owner_id", params.userId)
      .eq("property_id", params.propertyId)
      .then(({ data, error, status }) => {
        console.log("service -- properties: ", data);
        supabase
          .from("properties_documents")
          .select("*")
          .eq("property_id", data[0].property_id)
          .then(({ data, error, status }) => {
            console.log("service -- properties documents: ", data);

            propertyDocuments = data;

            if (error && status !== 406) {
              throw error;
            }
          });

        if (error && status !== 406) {
          throw error;
        }
      }),
  ]);

  return propertyDocuments as PropertiesDocuments["Row"][];
}

export async function createPropertyDocuments(params: {
  userId: string;
  propertyDocuments: PropertiesDocuments["Insert"][];
}) {
  if (!params.userId) {
    return console.warn("Unable to create property documents: Missing params");
  }

  if (!params.propertyDocuments || params.propertyDocuments.length <= 0) {
    return console.warn("No property documents to create");
  }

  const userProfile = await getProfileByUserId({ userId: params.userId });

  if (userProfile.type !== UserTypes.OWNER) {
    return console.warn(`Cannot create property documents for current user type: ${userProfile.type}`);
  }

  const propertyDocuments = params.propertyDocuments.map((property_documents) => ({
    ...property_documents,
  }));

  //TODO: Make it work when row level security is enabled
  const { error, status } = await supabase //
    .from("properties_documents")
    .insert(propertyDocuments);

  if (error && status !== 406) {
    throw error;
  }
}

//TODO: Check if it works without rls; then make it work when rls is enabled
export async function updatePropertyDocuments(params: {
  userId: string;
  propertyDocuments: PropertiesDocuments["Update"];
}) {
  if (!params.userId) {
    return console.warn("Unable to retrieve user property documents: Missing params");
  }

  if (!params.propertyDocuments) {
    return console.warn("No property documents to update");
  }

  const userProfile = await getProfileByUserId({ userId: params.userId });

  if (userProfile.type === UserTypes.TENANT) {
    return console.warn(`Cannot create property documents for current user type: ${UserTypes.TENANT}`);
  }

  const propertyDocuments = {
    ...params.propertyDocuments,
  };

  const { error, status } = await supabase
    .from("properties_documents")
    .update(propertyDocuments)
    .eq("property_documents_id", propertyDocuments.property_documents_id);

  if (error && status !== 406) {
    throw error;
  }
}

export async function deletePropertyDocuments(params: {
  propertyDocumentsId: PropertiesDocuments["Row"]["property_documents_id"];
}) {
  if (!params.propertyDocumentsId) {
    console.warn("Unable to delete property documents: Missing params");
    return;
  }

  // console.log("Property documents id: ", params.propertyDocumentsId);

  //TODO: Make it work when row level security is enabled
  const { error, status } = await supabase //
    .from("properties_documents")
    .delete()
    .eq("property_documents_id", params.propertyDocumentsId);

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }
}

export async function uploadPropertyDocumentMediaFiles(userId: string, file: File) {}
