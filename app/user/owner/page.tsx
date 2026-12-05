import { redirect } from "next/navigation";
import { getSession } from "@/services/server/auth-service";
import { getProfileByUserId } from "@/services/server/profile-service";
import { getUserPropertiesWithAllRelations } from "@/services/server/properties-service";
import { getOwnerAnnualBenefit, getOwnerCurrentMonthlyBenefit } from "@/services/server/payments-service";
import { createClient } from "@/lib/supabase/server";
import { OwnerHomePage } from "./owner-home-page";

export default async function Page() {
  const session = await getSession();

  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  const supabase = createClient();

  const [
    userProfile,
    ownerAnnualBenefit,
    rawMonthlyBenefit,
    initialProperties,
    { count: applicationCount },
    { count: interventionCount },
  ] = await Promise.all([
    getProfileByUserId({ userId: session.user.id }).catch(() => null),
    getOwnerAnnualBenefit({ ownerId: session.user.id }).catch(() => []),
    getOwnerCurrentMonthlyBenefit({ ownerId: session.user.id }).catch(() => []),
    getUserPropertiesWithAllRelations({ userId: session.user.id }).catch(() => []),
    supabase
      .from("applications")
      .select("application_id, properties!inner(owner_id)", { count: "exact", head: true })
      .eq("properties.owner_id", session.user.id),
    supabase
      .from("interventions")
      .select("intervention_id, properties!inner(owner_id)", { count: "exact", head: true })
      .eq("properties.owner_id", session.user.id),
  ]);

  const currentYear = new Date().getFullYear();
  const currentYearBenefit = Array.isArray(ownerAnnualBenefit)
    ? (ownerAnnualBenefit as any[]).find((result) => new Date(result.year).getFullYear() === currentYear)
    : null;

  const currentMonthlyBenefit = Array.isArray(rawMonthlyBenefit)
    ? (rawMonthlyBenefit as any[])?.[0]?.monthly_benefit ?? 0
    : 0;

  return (
    <OwnerHomePage
      session={session}
      userProfile={userProfile}
      currentMonthlyBenefit={currentMonthlyBenefit}
      currentYearBenefit={currentYearBenefit}
      initialProperties={initialProperties || []}
      initialApplicationCount={applicationCount || 0}
      initialInterventionCount={interventionCount || 0}
    />
  );
}
