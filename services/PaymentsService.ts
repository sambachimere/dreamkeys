import { Database } from "@/types/database/schema";
import { supabase } from "@/utils/supabase";

import { round10 } from "@/utils/math";

export type Payments = Database["public"]["Tables"]["payments"];

export async function getOwnerMonthlyGainsByProperty(params: { year; month; propertyId: number; ownerId }) {
  // console.log("[getOwnerMonthlyGainsByProperty] params: ", params);
  const currentMonthStr = new Date(params.year, params.month).toISOString().slice(0, 7);
  const lastDayOfMonth = new Date(
    new Date(params.year, params.month).getFullYear(),
    new Date(params.year, params.month).getMonth(),
    0
  );
  const currentMonthStart = `${currentMonthStr}-01`;
  const currentMonthEnd = `${currentMonthStr}-${lastDayOfMonth.getDate()}`;
  const { data, error, status } = await supabase //
    .from("payments")
    .select("*")
    .eq("property_id", params.propertyId)
    .eq("receiver", params.ownerId)
    .gte("date", currentMonthStart)
    .lte("date", currentMonthEnd);

  if (error && status !== 406) {
    console.warn(error);
  }

  // console.log("[getMonthlyGainsByProperty] data: ", data);

  return data as Payments["Row"][];
}

export async function getOwnerMonthlySpendingsByProperty(params: { year; month; propertyId: number; ownerId }) {
  // console.log("[getOwnerMonthlyGainsByProperty] params: ", params);
  const currentMonthStr = new Date(params.year, params.month).toISOString().slice(0, 7);
  const lastDayOfMonth = new Date(
    new Date(params.year, params.month).getFullYear(),
    new Date(params.year, params.month).getMonth(),
    0
  );
  const currentMonthStart = `${currentMonthStr}-01`;
  const currentMonthEnd = `${currentMonthStr}-${lastDayOfMonth.getDate()}`;
  const { data, error, status } = await supabase //
    .from("payments")
    .select("*")
    .eq("property_id", params.propertyId)
    .eq("sender", params.ownerId)
    .gte("date", currentMonthStart)
    .lte("date", currentMonthEnd);

  if (error && status !== 406) {
    console.warn(error);
  }

  // console.log("[getMonthlyGainsByProperty] data: ", data);

  return data as Payments["Row"][];
}

export async function getOwnerMonthlyProfitByProperty(params: { year; month; propertyId: number; ownerId }) {
  const currentMonthStr = new Date(params.year, params.month).toISOString().slice(0, 7);
  const currentMonth = `${currentMonthStr}-01`;

  const { data, error, status } = await supabase.rpc("get_user_monthly_profit_by_property", {
    p_user_id: params.ownerId,
    p_month: currentMonth,
    p_property_id: params.propertyId,
  });
  // console.log("getOwnerMonthlyProfitByProperty data: ", data);

  if (error && status !== 406) {
    console.warn(error);
  }

  const result = {
    total_profit: data[0]?.profit,
    date: data[0]?.date,
  };
  // console.log("result: ", result);

  return result;
}

export async function getOwnerMonthlyProfit(params: { year; month; ownerId }) {
  const currentMonthStr = new Date(params.year, params.month).toISOString().slice(0, 7);
  const currentMonth = `${currentMonthStr}-01`;

  // console.log("currentMonth: ", currentMonth);

  const { data, error, status } = await supabase.rpc("get_user_monthly_profit", {
    p_user_id: params.ownerId,
    p_month: currentMonth,
  });
  // console.log("getOwnerMonthlyProfit data: ", data);

  if (error && status !== 406) {
    console.warn(error);
  }
  if (!data) {
    return null;
  }

  const result = {
    date: data[0]?.date,
    profit: data[0]?.profit,
  };

  return result;
}

export async function getOwnerAnnuallyProfit(params: { year; month; ownerId }) {
  const currentYearStr = new Date(params.year, params.month).toISOString().slice(0, 7);
  const currentYear = `${currentYearStr}-01`;

  console.log("currentYear: ", currentYear);

  const { data, error, status } = await supabase.rpc("get_user_annually_profit", {
    p_user_id: params.ownerId,
    p_year: currentYear,
  });
  console.log("getOwnerAnnuallyProfit data: ", data);

  if (error && status !== 406) {
    console.warn(error);
  }
  if (!data) {
    return null;
  }

  let result = data.reduce((acc, cur) => acc + cur.profit, 0);

  return result;
}
