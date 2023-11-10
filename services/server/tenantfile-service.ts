"use server";
import "server-only";

import { cookies } from "next/headers";

import { createClient } from "@/lib/supabase/server";
import { Database } from "@/types/database/schema";

export type TenantFiles = Database["public"]["Tables"]["tenant_files"];

export async function getUserTenantFile(params: { userId: string }) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  if (!params.userId) {
    console.warn("Unable to retrieve tenant file: Missing params");
    return;
  }

  // console.log("params.userId", params.userId);

  const { data, error, status } = await supabase //
    .from("tenant_files")
    .select("*")
    .eq("user_id", params.userId)
    .single();

  if (error && status !== 406) {
    console.warn(error);
  }

  return data;
}
