"use server";
import "server-only";

import { cookies } from "next/headers";

import { createClient } from "@/lib/supabase/server";
import { Database } from "@/types/database/schema";

export type TenantFiles = Database["public"]["Tables"]["tenant_files"];

export async function getUserTenantFile(params: { userId: string }) {
  const supabase = createClient();

  if (!params.userId) {
    console.warn("Unable to retrieve tenant file: Missing params");
    return;
  }
  // console.log("params.userId", params.userId);

  const { data, error, status } = await supabase //
    .from("tenant_files")
    .select("*")
    .eq("user_id", params.userId)
    .order("created_at", { ascending: false });
  console.log("getUserTenantFile() --> data", data);

  if (error && status !== 406) {
    console.warn("[Tenant Files Service] getUserTenantFile() ERROR", error);
  }

  return data?.[0] as TenantFiles["Row"];
}
