import Link from "next/link";
import { redirect } from "next/navigation";
import { InterventionDetailsPage } from "./owner-intervention-details-page";
import { getSession } from "@/services/server/auth-service";
import { createClient } from "@/lib/supabase/server";
import { InterventionWithAllRelations } from "@/services/client/intervention-service";

export default async function Page({ params }: { params: { interventionId: string } }) {
  const session = await getSession();
  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  const interventionId = Number(params.interventionId);
  if (Number.isNaN(interventionId)) {
    redirect("/user/owner/interventions");
  }

  const supabase = createClient();
  const { data } = await supabase
    .from("interventions")
    .select("*, properties!inner(*), tenant_files(*), payments(*)")
    .eq("intervention_id", interventionId)
    .maybeSingle();

  if (!data) {
    return (
      <div className="mx-auto max-w-2xl p-8 text-center">
        <h1 className="font-serif text-2xl font-medium text-darkBlueDK">Intervention introuvable</h1>
        <p className="mt-2 text-sm text-slate-600">
          Cette intervention n&apos;existe pas ou ne dépend pas de votre patrimoine.
        </p>
        <Link
          href="/user/owner/interventions"
          className="mt-6 inline-flex rounded-full bg-darkBlueDK px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pinkDK"
        >
          Retour aux incidents
        </Link>
      </div>
    );
  }

  return (
    <InterventionDetailsPage
      session={session}
      interventionId={params.interventionId}
      intervention={data as unknown as InterventionWithAllRelations}
    />
  );
}
