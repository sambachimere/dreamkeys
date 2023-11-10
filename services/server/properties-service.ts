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

export async function createProperty(params: { userId: string; mandateId: number }) {
  const cookiesStore = cookies();
  const supabase = createClient(cookiesStore);
  if (!params.userId || !params.mandateId) {
    return console.warn("Unable to create property");
  }

  const { data, error, status } = await supabase //
    .from("properties")
    .insert({
      owner_id: params.userId,
      mandate_id: params.mandateId,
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
      `
    )
    .match({ owner_id: params.userId });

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
      `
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
