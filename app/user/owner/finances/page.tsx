import { redirect } from "next/navigation";
import { getSession } from "@/services/server/auth-service";
import { createClient } from "@/lib/supabase/server";
import { OwnerSummaryFinances } from "./owner-summary-finances";

export default async function Page() {
  const session = await getSession();
  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  const supabase = createClient();
  const year = new Date().getFullYear();
  const yearStart = `${year}-01-01`;
  const yearEnd = `${year}-12-31`;

  const [{ data: payments }, { data: properties }] = await Promise.all([
    supabase
      .from("payments")
      .select("date, amount, receiver, sender")
      .or(`receiver.eq.${session.user.id},sender.eq.${session.user.id}`)
      .gte("date", yearStart)
      .lte("date", yearEnd)
      .order("date", { ascending: true }),
    supabase
      .from("properties")
      .select("*")
      .eq("owner_id", session.user.id)
      .order("created_at", { ascending: true }),
  ]);

  const byMonth: Record<string, number> = {};
  for (const row of payments || []) {
    if (!row?.date) continue;
    const monthKey = String(row.date).slice(0, 7);
    const amount = Math.abs(Number(row.amount) || 0);
    if (!byMonth[monthKey]) byMonth[monthKey] = 0;
    if (row.receiver === session.user.id) byMonth[monthKey] += amount;
    if (row.sender === session.user.id) byMonth[monthKey] -= amount;
  }

  const initialMonthlyProfits = Object.entries(byMonth)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([monthKey, total_profit]) => ({
      date: `${monthKey}-01`,
      total_profit: Math.round(total_profit * 100) / 100,
    }));

  return (
    <OwnerSummaryFinances
      user={session.user}
      initialMonthlyProfits={initialMonthlyProfits}
      initialProperties={(properties || []) as any[]}
    />
  );
}

