import { UserTypes } from "../types/database/UserTypes";
import { Database } from "@/types/database/schema";
import { supabase } from "@/utils/supabase";
import { getProfileByUserId } from "./ProfileService";

export type Properties = Database["public"]["Tables"]["properties"];

export async function getAllProperties() {
  const { data, error, status } = await supabase //
    .from("properties")
    .select("*");

  if (error && status !== 406) {
    throw error;
  }

  return data as Properties["Row"][];
}

export async function getAvailablePropertiesByDistanceToCoordinates(params: {
  coordinates: { latitude: number; longitude: number };
  distance: number; // in km
}) {
  // if (!params.coordinates || !params.distance) {
  //   return console.warn("Unable to retrieve properties: Missing params");
  // }
  // const { data, error, status } = await supabase //
  //   .rpc("get_properties_by_distance_to_coordinates", {
  //     coordinates: params.coordinates,
  //     distance: params.distance,
  //   });
  // if (error && status !== 406) {
  //   throw error;
  // }
  // return data as Properties["Row"][];
}

export async function getUserProperties(params: { userId: string }) {
  if (!params.userId) {
    return console.warn("Unable to retrieve user properties: Missing params");
  }

  const { data, error, status } = await supabase //
    .from("properties")
    .select("*")
    .eq("owner_id", params.userId);

  if (error && status !== 406) {
    throw error;
  }

  return data as Properties["Row"][];
}

export async function createProperties(params: { userId: string; properties: Properties["Insert"][] }) {
  if (!params.userId) {
    return console.warn("Unable to retrieve user properties: Missing params");
  }

  if (!params.properties || params.properties.length <= 0) {
    return console.warn("No properties to create");
  }

  const userProfile = await getProfileByUserId({ userId: params.userId });

  if (userProfile.type === UserTypes.TENANT) {
    return console.warn(`Cannot create properties for current user type: ${userProfile.type}`);
  }

  const properties = params.properties.map((property) => ({
    ...property,
    owner_id: params.userId, // * to make sure correct owner_id is passed
  }));

  const { error, status } = await supabase //
    .from("properties")
    .insert(properties);

  if (error && status !== 406) {
    throw error;
  }
}

export async function updateProperties(params: { userId: string; property: Properties["Update"] }) {
  if (!params.userId) {
    return console.warn("Unable to retrieve user properties: Missing params");
  }

  if (!params.property) {
    return console.warn("No properties to update");
  }

  const userProfile = await getProfileByUserId({ userId: params.userId });

  if (userProfile.type === UserTypes.TENANT) {
    return console.warn(`Cannot create properties for current user type: ${UserTypes.TENANT}`);
  }

  const property = {
    ...params.property,
    owner_id: params.userId, // * to make sure correct owner_id is passed
  };

  const { error, status } = await supabase.from("properties").update(property).eq("property_id", property.property_id);

  if (error && status !== 406) {
    throw error;
  }
}

export async function deleteProperties(params: { propertyId: Properties["Row"]["property_id"] }) {
  if (!params.propertyId) {
    console.warn("Unable to delete property: Missing params");
    return;
  }

  const { error, status } = await supabase //
    .from("properties")
    .delete()
    .eq("property_id", params.propertyId);

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }
}

export async function uploadPropertyMediaFiles(userId: string, file: File) {
  const filePath = `${userId}/${file.name}`;

  const { error: uploadError } = await supabase.storage //
    .from("properties")
    .upload(filePath, file, { upsert: true });

  if (uploadError) {
    console.warn(uploadError);
    throw uploadError;
  }

  return filePath;
}
