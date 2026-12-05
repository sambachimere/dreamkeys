import { Database } from '@/types/database/schema';
import { createClient } from '@/lib/supabase/client';

import { Profiles } from './profile-service';
import { Properties } from './properties-service';
import { TenantFiles } from './tenant-files-service';

export type Payments = Database['public']['Tables']['payments'];
export type PaymentsWithAllRelations = Payments['Row'] & {
  tenant_files: TenantFiles['Row'][];
  properties: Properties['Row'][];
};

const supabase = createClient();

// export type GetOwnerMonthlyGainsByProperty = Awaited<ReturnType<typeof getOwnerMonthlyGainsByProperty>>;
export type GetOwnerMonthlyGainsByProperty = {
  amount: number;
  created_at: string;
  date: string;
  note: string;
  payment_id: number;
  property_id: number;
  receiver: string;
  sender: string;
  status: string;
  tenant_file_id: number;
  type?: {};
  formattedDate?: any;
};
export async function getOwnerMonthlyGainsByProperty(params: { year; month; propertyId: number; ownerId }) {
  const currentMonthStr = new Date(params.year, params.month).toISOString().slice(0, 7);
  const lastDayOfMonth = new Date(
    new Date(params.year, params.month).getFullYear(),
    new Date(params.year, params.month).getMonth(),
    0,
  );
  const currentMonthStart = `${currentMonthStr}-01`;
  const currentMonthEnd = `${currentMonthStr}-${lastDayOfMonth.getDate()}`;
  const { data, error, status } = await supabase //
    .from('payments')
    .select('*')
    .eq('property_id', params.propertyId)
    .eq('receiver', params.ownerId)
    .gte('date', currentMonthStart)
    .lte('date', currentMonthEnd);

  if (error && status !== 406) {
    console.warn(error);
  }

  return data as GetOwnerMonthlyGainsByProperty[];
}

// export type GetOwnerMonthlySpendingsByProperty = Awaited<ReturnType<typeof getOwnerMonthlySpendingsByProperty>>;
export type GetOwnerMonthlySpendingsByProperty = {
  amount: number;
  created_at: string;
  date: string;
  note: string;
  payment_id: number;
  property_id: number;
  receiver: string;
  sender: string;
  status: string;
  tenant_file_id: number;
  type?: {};
  formattedDate?: any;
};
export async function getOwnerMonthlySpendingsByProperty(params: { year; month; propertyId: number; ownerId }) {
  // // console.log("[getOwnerMonthlyGainsByProperty] params: ", params);
  const currentMonthStr = new Date(params.year, params.month).toISOString().slice(0, 7);
  const lastDayOfMonth = new Date(
    new Date(params.year, params.month).getFullYear(),
    new Date(params.year, params.month).getMonth(),
    0,
  );
  const currentMonthStart = `${currentMonthStr}-01`;
  const currentMonthEnd = `${currentMonthStr}-${lastDayOfMonth.getDate()}`;
  const { data, error, status } = await supabase //
    .from('payments')
    .select('*')
    .eq('property_id', params.propertyId)
    .eq('sender', params.ownerId)
    .gte('date', currentMonthStart)
    .lte('date', currentMonthEnd);

  if (error && status !== 406) {
    console.warn(error);
  }

  // // console.log("[getMonthlyGainsByProperty] data: ", data);

  return data as GetOwnerMonthlySpendingsByProperty[];
}

// export type GetOwnerMonthlyProfitByProperty = Awaited<ReturnType<typeof getOwnerMonthlyProfitByProperty>>;
export type GetOwnerMonthlyProfitByProperty = {
  date?: any;
  total_profit: number;
  formattedDate?: any;
};
export async function getOwnerMonthlyProfitByProperty(params: { year; month; propertyId: number; ownerId }) {
  const currentMonthStr = new Date(params.year, params.month).toISOString().slice(0, 7);
  const currentMonth = `${currentMonthStr}-01`;

  const { data, error, status } = (await supabase
    .rpc('get_user_monthly_profit_by_property', {
      p_user_id: params.ownerId,
      p_month: currentMonth,
      p_property_id: params.propertyId,
    })
    .single()) as any;

  if (error && status !== 406) {
    console.warn(error);
  }

  const result = {
    // total_profit: data[0]?.profit,
    total_profit: data?.profit,
    date: data?.date,
  };
  // console.log("result: ", result);

  return result as GetOwnerMonthlyProfitByProperty;
}

export type GetOwnerMonthlyProfitByDatetime = Awaited<ReturnType<typeof getOwnerMonthlyProfitByDatetime>>;
export async function getOwnerMonthlyProfitByDatetime(params: {
  startDate: string;
  endDate: string;
  ownerId: Profiles['Row']['profile_id'];
}) {
  const { data, error, status } = await supabase.rpc('get_user_monthly_profit_by_datetime', {
    p_user_id: params.ownerId,
    p_start_datetime: params.startDate,
    p_end_datetime: params.endDate,
  });

  if (error && status !== 406) {
    console.warn(error);
  }

  return data;
}

export type GetOwnerAnnualProfitByDatetime = Awaited<ReturnType<typeof getOwnerAnnualProfitByDatetime>>;
export async function getOwnerAnnualProfitByDatetime(params: {
  startDate: string;
  endDate: string;
  ownerId: Profiles['Row']['profile_id'];
}) {
  const { data, error, status } = await supabase.rpc('get_user_annual_profit_by_datetime', {
    p_user_id: params.ownerId,
    p_start_datetime: params.startDate,
    p_end_datetime: params.endDate,
  });

  if (error && status !== 406) {
    console.warn(error);
  }

  return data;
}

// export type GetOwnerMonthlyProfit = Awaited<ReturnType<typeof getOwnerMonthlyProfit>>;
export type GetOwnerMonthlyProfit = {
  date?: any;
  profit: number;
  formattedDate?: any;
};
export async function getOwnerMonthlyProfit(params: { year; month; ownerId }) {
  const currentMonthStr = new Date(params.year, params.month).toISOString().slice(0, 7);
  const currentMonth = `${currentMonthStr}-01`;

  const { data, error, status } = await supabase.rpc('get_user_monthly_profit', {
    p_user_id: params.ownerId,
    p_month: currentMonth,
  });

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

  return result as GetOwnerMonthlyProfit;
}

export type GetOwnerAnnuallyProfit = Awaited<ReturnType<typeof getOwnerAnnuallyProfit>>;
export async function getOwnerAnnuallyProfit(params: { year: number; ownerId }) {
  const currentYearStr = new Date(params.year).toISOString().slice(0, 7);
  const currentYear = `${currentYearStr}-01`;

  const { data, error, status } = await supabase.rpc('get_user_annually_profit', {
    p_user_id: params.ownerId,
    p_year: currentYear,
  });
  // // console.log("getOwnerAnnuallyProfit data: ", data);

  if (error && status !== 406) {
    console.warn(error);
  }

  if (!data) {
    return null;
  }

  let result = data.reduce((acc, cur) => acc + cur.profit, 0);

  return result;
}

export type GetOwnerGain = {
  date: string;
  amount: number;
  type: string;
  // status: string;
  // sender: string;
  note: string;
  formattedDate?: string;
};

export async function getOwnerGains(params: { ownerId }) {
  // console.log("owner id: ", params.ownerId);
  const { data, error, status } = await supabase.rpc('get_user_gains', {
    p_user_id: params.ownerId,
  });

  if (error && status !== 406) {
    console.warn(error);
  }

  if (!data) {
    return [];
  }

  return data as GetOwnerGain[];
}

export async function getOwnerSpendings(params: { ownerId }) {
  // console.log("owner id: ", params.ownerId);
  const { data, error, status } = await supabase.rpc('get_user_spendings', {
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

export async function getAllUserPayments(params: { userId: Profiles['Row']['profile_id'] }) {
  const { data, error, status } = await supabase //
    .from('payments')
    .select('*')
    .or(`sender.eq.${params.userId}, receiver.eq.${params.userId}`)
    .order('date', { ascending: false });

  if (error && status !== 406) {
    console.warn(error);
  }

  if (!data) {
    return [];
  }

  return data;
}

export type GetUserMonthlyProfitByPeriod = {
  date: any;
  total_profit: number;
};
export const getUserMonthlyProfitsByPeriod = async (params: {
  userId: Profiles['Row']['profile_id'];
  startDate: string;
  endDate: string;
}) => {
  if (!params.userId) return [];

  let query = supabase
    .from('payments')
    .select('date, amount, receiver, sender')
    .or(`receiver.eq.${params.userId},sender.eq.${params.userId}`)
    .order('date', { ascending: true });

  if (params.startDate) {
    query = query.gte('date', params.startDate);
  }
  if (params.endDate) {
    query = query.lte('date', params.endDate);
  }

  const { data, error, status } = await query;

  if (error && status !== 406) {
    console.warn(error);
    return [];
  }

  if (!data || data.length === 0) {
    return [];
  }

  const byMonth: Record<string, number> = {};
  for (const row of data) {
    if (!row?.date) continue;
    const monthKey = String(row.date).slice(0, 7); // YYYY-MM
    const amount = Math.abs(Number(row.amount) || 0);
    if (!byMonth[monthKey]) byMonth[monthKey] = 0;
    if (row.receiver === params.userId) byMonth[monthKey] += amount;
    if (row.sender === params.userId) byMonth[monthKey] -= amount;
  }

  return Object.entries(byMonth)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([monthKey, total_profit]) => ({
      date: `${monthKey}-01`,
      total_profit: Math.round(total_profit * 100) / 100,
    })) as GetUserMonthlyProfitByPeriod[];
};

// TODO: move to supabase-admin.ts - start
export async function createPaymentAdmin(params: { payment: Payments['Insert'] }) {
  console.log('createPaymentAdmin params: ', params);

  const { data, error, status } = await supabase //
    .from('payments')
    .insert(params.payment)
    .select()
    .single();

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }

  return data as Payments['Insert'];
}

export async function getAllPaymentsByPropertyIdAdmin(params: { propertyId: number }) {
  // console.log("getPaymentsByPropertyIdAdmin params: ", params);

  const { data, error, status } = await supabase //
    .from('payments')
    .select('*')
    .eq('property_id', params.propertyId);

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }

  return data as Payments['Row'][];
}

export async function updatePaymentAdmin(params: { payment: Payments['Update'] }) {
  // console.log("updatePaymentAdmin params: ", params);

  const { data, error, status } = await supabase //
    .from('payments')
    .update(params.payment)
    .eq('payment_id', params.payment.payment_id)
    .select();

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }

  return data as Payments['Update'];
}

export async function deletePaymentAdmin(params: { paymentId: number }) {
  // console.log("deletePaymentAdmin params: ", params);

  const { error, status } = await supabase //
    .from('payments')
    .delete()
    .eq('payment_id', params.paymentId);

  if (error && status !== 406) {
    console.warn(error);
    throw error;
  }
}

// TODO: move to supabase-admin.ts - end
