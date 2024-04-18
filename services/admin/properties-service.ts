import "server-only";

import { supabaseAdmin } from "@/lib/supabase/admin";
import { unstable_noStore } from "next/cache";
import { Mandates } from "@/services/client/mandates-legacy-service";
import { Payments } from "@/services/client/payments-service";
import { Properties, PropertiesWithAllRelations } from "@/services/client/properties-service";
import { PublicMediaFile } from "@/types/database/storage/public-media-storage";

export async function getPropertiesWithAllRelations() {
  const { data, error, status } = await supabaseAdmin //
    .from("properties")
    .select(
      `
        *
        , profiles(*)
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
    .order("created_at", { ascending: true })
    .order("created_at", { referencedTable: "applications", ascending: false });

  if (error && status !== 406) {
    throw error;
  }

  return data as PropertiesWithAllRelations[];
}

export async function getPropertiesWithAllRelationsFiltered(filters: { published?: boolean } = {}) {
  const { data, error, status } = await supabaseAdmin //
    .from("properties")
    .select(
      `
        *
        , profiles(*)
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
    .eq("published", filters.published ?? true)
    .order("created_at", { ascending: true })
    .order("created_at", { referencedTable: "applications", ascending: false });

  if (error && status !== 406) {
    throw error;
  }

  return data as PropertiesWithAllRelations[];
}

export async function getPropertiesByIdWithAllRelations(params: { propertyId: Properties["Row"]["property_id"] }) {
  if (!params.propertyId) {
    return console.warn("Unable to retrieve property: Missing params");
  }

  const { data, error, status } = await supabaseAdmin //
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
      property_id: params.propertyId,
    })
    .single();

  // console.log("getPropertiesByIdWithAllRelations", data);

  if (error && status !== 406) {
    console.log("getPropertiesByIdWithAllRelations error", error);
    throw error;
  }

  return data as PropertiesWithAllRelations;
}

export async function getPropertyById(params: { propertyId: Properties["Row"]["property_id"] }) {
  unstable_noStore();

  if (!params.propertyId) {
    return console.warn("Unable to retrieve property: Missing params");
  }

  const { data, error, status } = await supabaseAdmin //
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

export async function publishProperty(params: { propertyId: Properties["Row"]["property_id"]; publish: boolean }) {
  if (!params.propertyId) {
    return console.warn("Unable to publish property: Missing params");
  }

  const { data, error, status } = await supabaseAdmin //
    .from("properties")
    .update({ published: params.publish })
    .match({
      property_id: params.propertyId,
    })
    .select()
    .single();

  // console.log("publishProperty", data);
  // console.log("publishProperty error", error);

  if (error && status !== 406) {
    console.log("publishProperty error", error);
    throw error;
  }

  return data as PropertiesWithAllRelations;
}

export async function updateProperty(params: { property: Properties["Row"] }) {
  if (!params.property) {
    return console.warn("Unable to update property: Missing params");
  }

  const { data, error, status } = await supabaseAdmin //
    .from("properties")
    .update(params.property)
    .match({
      property_id: params.property.property_id,
    })
    .select()
    .single();

  console.log("updateProperty", data);
  console.log("updateProperty error", error);

  if (error && status !== 406) {
    console.log("updateProperty error", error);
    throw error;
  }

  return data as PropertiesWithAllRelations;
}

export async function uploadPropertyMediaFiles(ownerId, file: File) {
  const filePath = `${ownerId}/${file.name}`;

  const { error: uploadError } = await supabaseAdmin.storage //
    .from("properties")
    .upload(filePath, file, { upsert: true });

  if (uploadError) {
    console.warn(uploadError);
    throw uploadError;
  }

  return filePath;
}

export function getPropertyImagePublicUrl(filePath: string) {
  try {
    const { data } = supabaseAdmin.storage //
      .from("properties")
      .getPublicUrl(filePath);

    return data;
  } catch (error) {
    console.log("getPropertyImagesPublicUrls error", error);
    throw error;
  }
}

export async function deletePropertyMediaFiles(filePath: string) {
  console.log("deletePropertyMediaFiles filePath", filePath);
  const { data, error: deleteError } = await supabaseAdmin.storage //
    .from("properties")
    .remove([filePath]);
  // .remove([...filePath]);

  console.log("deletePropertyMediaFiles data", data);
  console.log("deletePropertyMediaFiles deleteError", deleteError);

  if (deleteError) {
    console.warn(deleteError);
    throw deleteError;
  }
}

export async function getMandateByPropertyId(params: { propertyId: number }) {
  if (!params.propertyId) {
    console.warn("Unable to retrieve mandate: missing params");
    return;
  }

  const { data, error, status } = await supabaseAdmin.rpc("get_mandate", {
    p_property_id: params.propertyId,
  });

  // console.log("getMandateByPropertyId -> data", data);

  if (error && status !== 406) {
    console.error(error);
  }

  const mandate = data[0];

  return mandate as Mandates["Row"];
}

export async function getAllPaymentsByPropertyId(params: { propertyId: number }) {
  // console.log("getPaymentsByPropertyIdAdmin params: ", params);

  const { data, error, status } = await supabaseAdmin //
    .from("payments")
    .select("*")
    .eq("property_id", params.propertyId)
    .order("date", { ascending: false });

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }

  return data as Payments["Row"][];
}

export async function getPublicPropertyPhotosFromStorage(propertyId: Properties["Row"]["property_id"]) {
  if (!propertyId) return;

  const folderPath = `${propertyId}/photos`;
  const { data, error } = await supabaseAdmin.storage.from("properties").list(folderPath);

  if (error) {
    console.error(error.message);
    return;
  }

  const images: PublicMediaFile[] = data.map((file) => {
    const filePath = `${folderPath}/${file.name}`;
    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${filePath}`;
    return { filePath, url: url };
  });

  return images;
}

export async function getPublicPropertyVirtualVisitsFromStorage(propertyId: Properties["Row"]["property_id"]) {
  if (!propertyId) return;

  const folderPath = `${propertyId}/virtual-visits`;
  const { data, error } = await supabaseAdmin.storage.from("properties").list(folderPath);

  if (error) {
    console.error(error.message);
    return;
  }

  const images: PublicMediaFile[] = data.map((file) => {
    const filePath = `${folderPath}/${file.name}`;
    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${filePath}`;
    return { filePath, url: url };
  });

  return images;
}

export async function getPublicPropertyVideosFromStorage(propertyId: Properties["Row"]["property_id"]) {
  if (!propertyId) return;

  const folderPath = `${propertyId}/videos`;
  const { data, error } = await supabaseAdmin.storage.from("properties").list(folderPath);

  if (error) {
    console.error(error.message);
    return;
  }

  const images: PublicMediaFile[] = data.map((file) => {
    const filePath = `${folderPath}/${file.name}`;
    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${filePath}`;
    return { filePath, url: url };
  });

  return images;
}

export async function getPublicPropertyPlansFromStorage(propertyId: Properties["Row"]["property_id"]) {
  if (!propertyId) return;

  const folderPath = `${propertyId}/plans`;
  const { data, error } = await supabaseAdmin.storage.from("properties").list(folderPath);

  if (error) {
    console.error(error.message);
    return;
  }

  const images: PublicMediaFile[] = data.map((file) => {
    const filePath = `${folderPath}/${file.name}`;
    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${filePath}`;
    return { filePath, url: url };
  });

  return images;
}
