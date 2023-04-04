import { UserTypes } from "./../types/core/UserTypes";
import { Database } from "@/types/database/schema";
import { supabase } from "@/utils/supabase";
import { getProfileByUserId } from "./ProfileService";

export type PropertiesDocuments = Database["public"]["Tables"]["properties_documents"];

export async function getUserPropertyDocuments(params: { userId: string; propertyId: number }) {
  if (!params.userId || !params.propertyId) {
    return console.warn("Unable to retrieve user property documents: Missing params");
  }

  console.log("params: ", params.userId);

  const { data, error } = await supabase //
    .from("properties_documents")
    .select("*, properties(*)")
    .match({
      property_id: params.propertyId,
      "properties.owner_id": params.userId,
    });

  if (error) {
    throw error;
  }

  // console.log("service -- properties documents: ", data);

  return data as PropertiesDocuments["Row"][];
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

  const { error, status } = await supabase //
    .from("properties_documents")
    .insert(propertyDocuments);

  if (error && status !== 406) {
    throw error;
  }
}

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

  const { error, status } = await supabase //
    .from("properties_documents")
    .delete()
    .eq("property_documents_id", params.propertyDocumentsId);

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }
}

// export async function uploadPropertyDocumentMediaFile(userId: string, folderName: string, file: File) {
export async function uploadPropertyDocumentMediaFile(propertyId: string, folderName: string, file: File) {
  // const filePath = `${userId}/${folderName}/${file.name}`;
  const filePath = `${propertyId}/${folderName}/${file.name}`;

  console.log("filePath: ", filePath);

  const { error: uploadError } = await supabase.storage //
    .from("property-documents")
    .upload(filePath, file, { upsert: true });

  if (uploadError) {
    console.warn(uploadError);
    throw uploadError;
  }

  return filePath;
}
// uploadPropertyDocumentMediaFile(38d256d4-5622-4dc6-ae9c-e9ee802458a0, kbis, file);
