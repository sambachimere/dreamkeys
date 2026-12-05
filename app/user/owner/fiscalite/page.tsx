import { redirect } from "next/navigation";
import { getSession } from "@/services/server/auth-service";
import { createClient } from "@/lib/supabase/server";
import { OwnerFiscaliteClient } from "./fiscalite-client";

export default async function Page() {
  const session = await getSession();
  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  const supabase = createClient();
  const year = new Date().getFullYear();
  const yearStart = `${year}-01-01`;

  const [{ data: gains }, { data: spendings }] = await Promise.all([
    supabase
      .from("payments")
      .select("payment_id, amount, type, date, note, properties(address)")
      .eq("receiver", session.user.id)
      .gte("date", yearStart)
      .order("date", { ascending: false }),
    supabase
      .from("payments")
      .select("payment_id, amount, type, date, note, properties(address)")
      .eq("sender", session.user.id)
      .gte("date", yearStart)
      .order("date", { ascending: false }),
  ]);

  return (
    <OwnerFiscaliteClient
      year={year}
      gains={(gains || []) as any[]}
      spendings={(spendings || []) as any[]}
    />
  );
}
