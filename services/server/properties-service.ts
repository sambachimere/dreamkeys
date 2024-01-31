import { cookies } from "next/headers";

import { createClient } from "@/lib/supabase/server";

import { Database } from "@/types/database/schema";

import { Profiles } from "./profile-service";
import { Applications } from "./application-service";
import { TenantFiles } from "./tenantfile-service";
import { Tenants } from "./tenant-service";
import { PropertiesDocuments } from "./properties-documents-service";

export type Properties = Database["public"]["Tables"]["properties"];
export type PropertiesWithAllRelations = Properties["Row"] & {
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

export async function getFeaturedProperties() {
  const cookiesStore = cookies();
  const supabase = createClient(cookiesStore);

  const { data, error, status } = await supabase //
    .from("properties")
    .select("*")
    .match({ featured: true, published: true });

  if (error && status !== 406) {
    throw error;
  }

  return data as Properties["Row"][];
}

export async function getUserPropertiesByMandateId(params: { userId: string; mandateId: number }) {
  const cookiesStore = cookies();
  const supabase = createClient(cookiesStore);

  if (!params.userId || !params.mandateId) {
    return console.warn("Unable to retrieve user properties by mandate id: missing params");
  }

  const { data, error, status } = await supabase //
    .from("properties")
    .select("*")
    .match({ owner_id: params.userId, mandate_id: params.mandateId })
    .order("created_at", { ascending: true });

  if (error && status !== 406) {
    throw error;
  }

  // console.log("getUserPropertiesByMandateId: ", data);

  return data as Properties["Row"][];
}

export async function initMandateProperty(params: { userId: string; mandateId: number }) {
  const cookiesStore = cookies();
  const supabase = createClient(cookiesStore);
  if (!params.userId || !params.mandateId) {
    return console.warn("Unable to create property");
  }

  const lastReferenceNumber = await getLastCreatedPropertyReference();
  const referenceNumber = lastReferenceNumber ? lastReferenceNumber + 1 : 1;

  const { data, error, status } = await supabase //
    .from("properties")
    .insert({
      owner_id: params.userId,
      mandate_id: params.mandateId,
      reference: referenceNumber,
    })
    .select("*")
    .single();

  // console.log("createProperties -> data", data);
  // console.log("createProperties -> error", error);

  if (error && status !== 406) {
    throw error;
  }

  return data as Properties["Row"];
}

export async function getLastCreatedPropertyReference() {
  const cookiesStore = cookies();
  const supabase = createClient(cookiesStore);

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

export async function getUserPropertiesWithAllRelations(params: { userId: Properties["Row"]["owner_id"] }) {
  const cookiesStore = cookies();
  const supabase = createClient(cookiesStore);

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
    .match({ owner_id: params.userId })
    .order("created_at", { ascending: false });

  if (error && status !== 406) {
    throw error;
  }

  return data as PropertiesWithAllRelations[];
}

export async function getUserPropertyByIdWithAllRelations(params: {
  userId: Properties["Row"]["owner_id"];
  propertyId: Properties["Row"]["property_id"];
}) {
  const cookiesStore = cookies();
  const supabase = createClient(cookiesStore);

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

export async function getPropertyImagesUrlsFromStorage(propertyId: Properties["Row"]["property_id"]) {
  const cookiesStore = cookies();
  const supabase = createClient(cookiesStore);

  if (!propertyId) return;

  const { data, error } = await supabase.storage.from("properties").list(String(propertyId));

  if (error) {
    console.error(error.message);
    return;
  }

  const images = data.map((file) => {
    const filePath = `${propertyId}/${file.name}`;
    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${propertyId}/${file.name}`;
    return { filePath, url: url };
  });

  console.log("getPropertyImagesUrlsFromStorage -> images", images);

  return images;
}

export async function getPublicPropertyPhotosFromStorage(propertyId: Properties["Row"]["property_id"]) {
  const cookiesStore = cookies();
  const supabase = createClient(cookiesStore);

  if (!propertyId) return;

  const folderPath = `${propertyId}/photos`;
  const { data, error } = await supabase.storage.from("properties").list(`${folderPath}`);

  if (error) {
    console.error(error.message);
    return;
  }

  const images = data.map((file) => {
    const filePath = `${folderPath}/${file.name}`;
    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${folderPath}/${file.name}`;
    return { filePath, url: url };
  });

  return images;
}

export async function getPublicPropertyVirtualVisitsFromStorage(propertyId: Properties["Row"]["property_id"]) {
  const cookiesStore = cookies();
  const supabase = createClient(cookiesStore);

  if (!propertyId) return;

  const folderPath = `${propertyId}/virtual-visits`;
  const { data, error } = await supabase.storage.from("properties").list(`${folderPath}`);

  if (error) {
    console.error(error.message);
    return;
  }

  const images = data.map((file) => {
    const filePath = `${folderPath}/${file.name}`;
    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${folderPath}/${file.name}`;
    return { filePath, url: url };
  });

  return images;
}

export async function getPublicPropertyVideosFromStorage(propertyId: Properties["Row"]["property_id"]) {
  const cookiesStore = cookies();
  const supabase = createClient(cookiesStore);

  if (!propertyId) return;

  const folderPath = `${propertyId}/videos`;
  const { data, error } = await supabase.storage.from("properties").list(`${folderPath}`);

  if (error) {
    console.error(error.message);
    return;
  }

  const images = data.map((file) => {
    const filePath = `${folderPath}/${file.name}`;
    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${folderPath}/${file.name}`;
    return { filePath, url: url };
  });

  return images;
}

export async function getPublicPropertyPlansFromStorage(propertyId: Properties["Row"]["property_id"]) {
  const cookiesStore = cookies();
  const supabase = createClient(cookiesStore);

  if (!propertyId) return;

  const folderPath = `${propertyId}/plans`;
  const { data, error } = await supabase.storage.from("properties").list(`${folderPath}`);

  if (error) {
    console.error(error.message);
    return;
  }

  const images = data.map((file) => {
    const filePath = `${folderPath}/${file.name}`;
    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${folderPath}/${file.name}`;
    return { filePath, url: url };
  });

  return images;
}

export async function getPropertyById(params: { propertyId: Properties["Row"]["property_id"] }) {
  const cookiesStore = cookies();
  const supabase = createClient(cookiesStore);

  if (!params.propertyId) {
    return console.warn("Unable to retrieve property: Missing params");
  }

  const { data, error, status } = await supabase //
    .from("properties")
    .select("*")
    .match({
      property_id: params.propertyId,
    })
    .single();

  console.log("getPropertyById", data);

  if (error && status !== 406) {
    console.log("getPropertyById error", error);
    throw error;
  }

  return data as Properties["Row"];
}
