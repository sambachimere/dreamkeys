import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { Profiles } from "../client/profile-service";

export async function getOwnerGains(params: { ownerId }) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  const { data, error, status } = await supabase.rpc("get_user_gains", {
    p_user_id: params.ownerId,
  });

  if (error && status !== 406) {
    console.warn(error);
  }

  if (!data) {
    return [];
  }

  return data;
}

export async function getOwnerSpendings(params: { ownerId }) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  const { data, error, status } = await supabase.rpc("get_user_spendings", {
    p_user_id: params.ownerId,
  });

  if (error && status !== 406) {
    console.warn(error);
  }

  if (!data) {
    return [];
  }

  return data;
}

export async function getAllPaymentsByPropertyId(params: { propertyId: number }) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  const { data, error, status } = await supabase //
    .from("payments")
    .select("*")
    .eq("property_id", params.propertyId)
    .order("date", { ascending: false });

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }

  return data;
}

export type GetOwnerMonthlyProfitByDatetime = Awaited<ReturnType<typeof getOwnerMonthlyProfitByDatetime>>;
export async function getOwnerMonthlyProfitByDatetime(params: {
  startDate: string;
  endDate: string;
  ownerId: Profiles["Row"]["profile_id"];
}) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  const { data, error, status } = await supabase.rpc("get_user_monthly_profit_by_datetime", {
    p_user_id: params.ownerId,
    p_start_datetime: params.startDate,
    p_end_datetime: params.endDate,
  });

  if (error && status !== 406) {
    console.warn(error);
  }

  return data;
}

export async function getOwnerCurrentMonthlyBenefit(params: { ownerId }) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  const { data, error, status } = await supabase.rpc("get_current_monthly_benefit_for_owner ", {
    p_owner_id: params.ownerId,
  });

  if (error && status !== 406) {
    console.error(error);
  }

  return data;
}

export async function getOwnerAnnualBenefit(params: { ownerId }) {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  const { data, error, status } = await supabase.rpc("get_annual_benefit_for_owner ", {
    p_owner_id: params.ownerId,
  });

  if (error && status !== 406) {
    console.error(error);
  }

  return data;
}
