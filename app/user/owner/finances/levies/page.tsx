import { redirect } from "next/navigation";
import { getSession } from "@/services/server/auth-service";
import { createClient } from "@/lib/supabase/server";
import { OwnerLevies } from "./owner-levies";

export default async function Page() {
  const session = await getSession();
  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  const supabase = createClient();
  const { data } = await supabase
    .from("payments")
    .select("*")
    .eq("sender", session.user.id)
    .order("date", { ascending: false });

  return (
    <div className="m-4">
      <OwnerLevies user={session.user} spendings={data || []} />
    </div>
  );
}
