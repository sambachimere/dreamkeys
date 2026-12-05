import { UserTypes } from "../../types/database/user-types";
import { Database } from "@/types/database/schema";
import { SUPABASE_PUBLIC_STORAGE_URL } from "@/lib/supabase";
import { getProfileByUserId } from "./profile-service";
import { createClient } from "@/lib/supabase/client";

export type PropertiesDocuments = Database["public"]["Tables"]["properties_documents"];

const supabase = createClient();

export async function getUserPropertyDocuments(params: { userId: string; propertyId: number }) {
  if (!params.userId || !params.propertyId) {
    return console.warn("Unable to retrieve user property documents: Missing params");
  }

  // console.log("params: ", params.userId);

  const { data, error } = await supabase //
    .from("properties_documents")
    .select("*")
    .match({
      property_id: params.propertyId,
    });

  if (error) {
    throw error;
  }

  return data;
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

  if (!userProfile) {
    return console.warn("Unable to create property documents: User profile not found");
  }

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
  // console.log("updatePropertyDocuments: propertyDocuments", params.propertyDocuments);

  if (!params.userId) {
    return console.warn("Unable to retrieve user property documents: Missing params");
  }

  if (!params.propertyDocuments) {
    return console.warn("No property documents to update");
  }

  const userProfile = await getProfileByUserId({ userId: params.userId });

  if (!userProfile) {
    return console.warn("Unable to create property documents: User profile not found");
  }

  if (userProfile.type === UserTypes.TENANT) {
    return console.warn(`Cannot update property documents for current user type: ${UserTypes.TENANT}`);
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

export async function uploadPropertyDocumentMediaFile(
  propertyDocumentsId: string,
  folderName: string,
  file: File,
): Promise<string> {
  const filePath = `${propertyDocumentsId}/${folderName}/${file.name}`;

  // console.log("filePath: ", filePath);

  const { error: uploadError } = await supabase.storage //
    .from("property-documents")
    .upload(filePath, file, { upsert: true });

  if (uploadError) {
    console.warn(uploadError);
    throw uploadError;
  }

  return filePath;
}

export async function deletePropertyDocumentMediaFile(filePath: string) {
  const { error: deleteError } = await supabase.storage //
    .from("property-documents")
    .remove([filePath]);

  if (deleteError) {
    console.warn(deleteError);
    throw deleteError;
  }
}

// uploadPropertyDocumentMediaFile(38d256d4-5622-4dc6-ae9c-e9ee802458a0, kbis, file);

export function getPropertyDocumentImageSrc({ propertyDocumentImagePath }: { propertyDocumentImagePath?: string | null }) {
  const cleaned = (propertyDocumentImagePath || "").trim().replace(/^\/+/, "");
  if (!cleaned) return "";
  if (/^https?:\/\//i.test(cleaned)) return cleaned;
  const encoded = cleaned
    .split("/")
    .filter(Boolean)
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return `/api/property-documents/${encoded}`;
}

// TODO: move to supabase-admin.ts
export async function updatePropertyDocumentsAdmin(params: { propertyDocuments: PropertiesDocuments["Update"] }) {
  // console.log("updatePropertyDocuments: propertyDocuments", params.propertyDocuments);

  if (!params.propertyDocuments) {
    return console.warn("No property documents to update");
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

// export async function updatePropertyDocument(columnName, newValue, propertDocumentsId) {
//   console.log("updatePropertyDocument: {columnName, newValue, propertDocumentsId}: ", {
//     columnName,
//     newValue,
//     propertDocumentsId,
//   });

//   try {
//     const updates = { [columnName]: newValue }; // Computed property name
//     const { data, error } = await supabase
//       .from("properties_documents")
//       .update(updates)
//       .eq("property_documents_id", propertDocumentsId); // Assume you have the row ID

//     if (error) throw error;

//     console.log("Update successful:", data);
//   } catch (error) {
//     console.error("Error updating:", error.message);
//   }
// }
