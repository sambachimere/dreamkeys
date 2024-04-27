import { UserTypes } from "../../types/database/UserTypes";
import { Database } from "@/types/database/schema";
import { SUPABASE_PUBLIC_STORAGE_URL } from "@/lib/supabase";
import { createClient } from "@/lib/supabase/client";
import { Profiles, getProfileByUserId } from "./profile-service";
import { Applications } from "./application-service";
import { TenantFiles } from "./tenant-files-service";
import { Tenants } from "./tenant-service";
import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";
import { PropertiesDocuments } from "./properties-documents-service";
import { LatLngBounds } from "@/types/core/map/lat-lng-bounds";
import { generatePropertySlug } from "@/lib/utils";
import { PublicMediaFile } from "@/types/database/storage/public-media-storage";
import { ApplicationStatuses } from "@/types/database/ApplicationStatuses";
import { PropertyPhoto } from "@/types/database/Properties/property-medias/PropertyPhoto";

const supabase = createClient();

export type KeyOfProperties = keyof Properties["Row"];
export type AttributesOfProperties = { [key in KeyOfProperties]?: Properties["Row"][key] };
export type Properties = Database["public"]["Tables"]["properties"];
export type PropertiesWithAllRelations = Properties["Row"] & {
  /** owner's profile */
  profiles?: Profiles["Row"];
  properties_documents?: PropertiesDocuments["Row"][];
  applications?: (Applications["Row"] & {
    tenant_files?: TenantFiles["Row"] & {
      profiles: Profiles["Row"];
      tenants?: (Tenants["Row"] & {
        guarantors?: Database["public"]["Tables"]["guarantors"]["Row"][];
      })[];
    };
  })[];
};

export async function getAllProperties() {
  const { data, error, status } = await supabase //
    .from("properties")
    .select("*");

  if (error && status !== 406) {
    throw error;
  }

  return data as Properties["Row"][];
}

export async function getFeaturedProperties() {
  const { data, error, status } = await supabase //
    .from("properties")
    .select("*")
    .match({ featured: true, published: true });

  if (error && status !== 406) {
    throw error;
  }

  return data as Properties["Row"][];
}

export async function getIsCurrentPropertyOccupied(params: { propertyId: Properties["Row"]["property_id"] }) {
  const { data, error, status } = await supabase //
    .from("properties")
    .select("applications(rental_end_date)")
    .eq("property_id", params.propertyId)
    .eq("applications.status", ApplicationStatuses.VALIDATED)
    .lte("applications.rental_start_date", new Date().toISOString())
    .or(`rental_end_date.is.NULL,rental_end_date.gt.${new Date().toISOString()}`, { referencedTable: "applications" });

  if (error && status !== 406) {
    throw error;
  }

  return Boolean(data?.[0].applications?.length > 0);
}

export async function getAvailablePropertiesByCoordinates(params: { mapBounds: LatLngBounds }) {
  const { mapBounds } = params;

  const properties = await supabase //
    .from("properties")
    .select("*")
    .gte("geo_coords->lat", mapBounds.southWest.lat)
    .gte("geo_coords->lng", mapBounds.southWest.lng)
    .lte("geo_coords->lat", mapBounds.northEast.lat)
    .lte("geo_coords->lng", mapBounds.northEast.lng)
    .eq("published", true)
    .neq("webpage_slug", null)
    .neq("webpage_slug", "");

  // console.log("getAvailablePropertiesByCoordinates -> properties", properties);

  return properties.data as Properties["Row"][];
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

export async function getUserPropertiesByMandateId(params: { userId: string }) {
  // if (!params.userId || !params.mandateId) {
  if (!params.userId) {
    return console.warn("Unable to retrieve user properties by mandate id: missing params");
  }

  const userProfile = await getProfileByUserId({ userId: params.userId });

  // console.log("getUserPropertiesByMandateId -> userProfile:  ", userProfile);

  if (!userProfile) {
    return console.warn("Unable to retrieve user properties by mandate id: missing user profile");
  }

  const { data, error, status } = await supabase //
    .from("properties")
    .select("*")
    .eq("owner_id", params.userId)
    .eq("mandate_id", userProfile.last_mandate_id)
    .order("created_at", { ascending: true });

  if (error && status !== 406) {
    throw error;
  }

  // console.log("getUserPropertiesByMandateId: ", data);

  return data as Properties["Row"][];
}

export async function getUserPropertiesWithAllRelations(params: { userId: string }) {
  if (!params.userId) {
    console.warn("Unable to retrieve user properties: Missing params");
    return [];
  }

  const { data, error, status } = await supabase //
    .from("properties")
    .select(
      `
        *
        , properties_documents(*)
        , applications(*,
            tenant_files(*,
              profiles(*),
              tenants(*,
                guarantors(*)
              )
            )
          )
      `,
    )
    .eq("owner_id", params.userId)
    .order("created_at", { ascending: false });

  if (error && status !== 406) {
    console.error("Error fetching user properties: ", error);
    return [];
  }

  return data as PropertiesWithAllRelations[];
}

export async function getUserPropertiesByIdWithAllRelations(params: {
  userId: Properties["Row"]["owner_id"];
  propertyId: Properties["Row"]["property_id"];
}) {
  if (!params.userId) {
    return console.warn("Unable to retrieve user properties: Missing params");
  }

  const { data, error, status } = await supabase //
    .from("properties")
    .select(
      `
        *
        , properties_documents(*)
        , applications(*,
            tenant_files(*,
              profiles(*),
              tenants(*,
                guarantors(*)
              )
            )
          )
      `,
    )
    .match({
      owner_id: params.userId,
      property_id: params.propertyId,
    })
    .single();

  if (error && status !== 406) {
    throw error;
  }

  return data as PropertiesWithAllRelations;
}

export async function getPropertyBySlug(slug: string) {
  try {
    let { data, error } = await supabase.from("properties").select("*").eq("webpage_slug", slug).single();

    if (error) {
      console.error("[Propert Service] getPropertyBySlug() ERROR", error);
      throw error;
    }

    return data as Properties["Row"];
  } catch (error) {
    console.error("[Propert Service] getPropertyBySlug() ERROR", error);
    throw error;
  }
}

export async function createProperties(params: { userId: string; properties: Properties["Insert"][] }) {
  if (!params.properties || params.properties.length <= 0) {
    console.warn("No properties to create");
    return [];
  }

  const userProfile = await getProfileByUserId({ userId: params.userId });

  if (userProfile && userProfile.type === UserTypes.TENANT) {
    console.warn(`Cannot create properties for current user type: ${userProfile.type}`);
    return [];
  }

  const lastReferenceNumber = await getLastCreatedPropertyReference();
  let referenceNumber = lastReferenceNumber ? lastReferenceNumber + 1 : 1;

  // const properties = params.properties.map((property) => ({
  //   ...property,
  //   owner_id: params.userId, // * to make sure correct owner_id is passed
  // }));

  const properties = params.properties.map((property) => {
    const newReference = referenceNumber;
    referenceNumber++;

    return {
      ...property,
      reference: newReference,
      webpage_slug: generatePropertySlug(property.address, property.furnished),
      owner_id: params.userId,
    };
  });

  console.log("createProperties -> properties", properties);

  const { data, error, status } = await supabase //
    .from("properties")
    .insert(properties)
    .select();

  console.log("createProperties -> data", data);
  console.log("createProperties -> error", error);

  if (error && status !== 406) {
    console.error("Error creating properties: ", error);
    return [];
  }

  return data as Properties["Row"][];
}

export async function getLastCreatedPropertyReference() {
  try {
    const { data, error } = await supabase
      .from("properties")
      .select("reference")
      .order("created_at", { ascending: false })
      .limit(1);

    if (error) {
      throw error;
    }

    if (data && data.length > 0) {
      const lastPropertyReference = data[0].reference;
      return lastPropertyReference;
    } else {
      return null; // No properties found
    }
  } catch (error) {
    console.error("Error fetching last property reference:", error);
    return null;
  }
}

export async function updateProperties(params: { userId: string; property: Properties["Update"] }) {
  console.log("updateProperties -> updateProperty ", params.property);
  if (!params.userId) {
    return console.warn("Unable to retrieve user properties: Missing params");
  }

  if (!params.property) {
    return console.warn("No properties to update");
  }

  const userProfile = await getProfileByUserId({ userId: params.userId });

  if (userProfile && userProfile.type === UserTypes.TENANT) {
    return console.warn(`Cannot create properties for current user type: ${UserTypes.TENANT}`);
  }

  const _webpage_slug =
    params.property.webpage_slug === null || params.property.webpage_slug.trim() === ""
      ? generatePropertySlug(params.property.address, params.property.furnished)
      : params.property.webpage_slug;

  console.log("updateProperties -> _webpage_slug", _webpage_slug);

  const property = {
    ...params.property,
    owner_id: params.userId, // * to make sure correct owner_id is passed
    webpage_slug: _webpage_slug,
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

export async function deletePropertyMediaFiles(filePath: string[]) {
  const { error: uploadError } = await supabase.storage //
    .from("properties")
    .remove([...filePath]);

  if (uploadError) {
    console.warn(uploadError);
    throw uploadError;
  }
}

export function getPropertyMediaSrc(propertyMedia: PropertyMedia) {
  if (!propertyMedia) return;

  return `${SUPABASE_PUBLIC_STORAGE_URL}/properties/${propertyMedia.image_filepath}`;
}

export async function getPropertyImagesUrlsFromStorage(propertyId: Properties["Row"]["property_id"]) {
  if (!propertyId) return;

  const { data, error } = await supabase.storage.from("properties").list(String(propertyId));

  if (error) {
    console.error(error.message);
    return;
  }

  const images: PublicMediaFile[] = data.map((file) => {
    const filePath = `${propertyId}/${file.name}`;
    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${propertyId}/${file.name}`;
    return { filePath, url: url };
  });

  return images;
}

export async function getPublicPropertyPhotosFromStorage(propertyId: Properties["Row"]["property_id"]) {
  if (!propertyId) return;

  const folderPath = `${propertyId}/photos`;
  const { data, error } = await supabase.storage.from("properties").list(folderPath);

  if (error) {
    console.error(error.message);
    return;
  }

  const images: PublicMediaFile[] = data.map((file) => {
    const filePath = `${folderPath}/${file.name}`;
    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${folderPath}/${file.name}`;
    return { filePath, url: url };
  });

  return images;
}

export async function getPublicPropertyVirtualVisitsFromStorage(propertyId: Properties["Row"]["property_id"]) {
  if (!propertyId) return;

  const folderPath = `${propertyId}/virtual-visits`;
  const { data, error } = await supabase.storage.from("properties").list(`${folderPath}`);

  if (error) {
    console.error(error.message);
    return;
  }

  const images: PublicMediaFile[] = data.map((file) => {
    const filePath = `${folderPath}/${file.name}`;
    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${folderPath}/${file.name}`;
    return { filePath, url: url };
  });

  return images;
}

export async function getPublicPropertyVideosFromStorage(propertyId: Properties["Row"]["property_id"]) {
  if (!propertyId) return;

  const folderPath = `${propertyId}/videos`;
  const { data, error } = await supabase.storage.from("properties").list(`${folderPath}`);

  if (error) {
    console.error(error.message);
    return;
  }

  const images: PublicMediaFile[] = data.map((file) => {
    const filePath = `${folderPath}/${file.name}`;
    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${folderPath}/${file.name}`;
    return { filePath, url: url };
  });

  return images;
}

export async function getPublicPropertyPlansFromStorage(propertyId: Properties["Row"]["property_id"]) {
  if (!propertyId) return;

  const folderPath = `${propertyId}/plans`;
  const { data, error } = await supabase.storage.from("properties").list(`${folderPath}`);

  if (error) {
    console.error(error.message);
    return;
  }

  const images: PublicMediaFile[] = data.map((file) => {
    const filePath = `${folderPath}/${file.name}`;
    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${folderPath}/${file.name}`;
    return { filePath, url: url };
  });

  return images;
}

export function getPublicUrlPropertyPhotos(propertyPhotos: PropertyPhoto[]) {
  if (!propertyPhotos || propertyPhotos.length <= 0) return [];

  const images: PublicMediaFile[] = propertyPhotos.map((propertyPhoto) => {
    const filePath = `${propertyPhoto.image_filepath}`;
    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${filePath}`;
    return { filePath, url: url };
  });

  return images;
}

export async function getPropertyByReference(reference: string) {
  try {
    let { data, error } = await supabase
      .from("properties")
      .select("*")
      .match({ reference: reference, published: true });
    // console.log("get property by reference -> data", data);

    if (error) {
      // console.log("error getting property by reference", error);
      throw error;
    }

    return data as Properties["Row"][];
  } catch (error) {
    console.log("error getting property by reference", error);
    throw error;
  }
}

// TODO: move to supabase-admin.ts

export async function getUserPropertiesByIdWithAllRelationsAdmin(params: {
  propertyId: Properties["Row"]["property_id"];
}) {
  const { data, error, status } = await supabase //
    .from("properties")
    .select(
      `
        *
        , properties_documents(*)
        , applications(*,
            tenant_files(*,
              profiles(*),
              tenants(*,
                guarantors(*)
              )
            )
          )
      `,
    )
    .eq("property_id", params.propertyId)
    .single();

  if (error && status !== 406) {
    throw error;
  }

  return data as PropertiesWithAllRelations;
}

export async function getApplicationCountByPropertyId(params: { propertyId: Properties["Row"]["property_id"] }) {
  if (!params.propertyId) {
    console.warn("[Application Service] Unable to get application count: Missing params");
    return;
  }

  const { data, error } = await supabase //
    .from("properties")
    .select("*, applications(*)")
    .eq("property_id", params.propertyId)
    .eq("applications.status", ApplicationStatuses.VALIDATED);
  if (error) {
    console.error("[Application Service] Error getting application count", error);
    return;
  }

  return data?.[0]?.applications?.length;
}
