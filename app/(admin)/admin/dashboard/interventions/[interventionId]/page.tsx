import Link from "next/link";
import { AdminInterventionDetailsPage } from "./admin-intervention-details-page";
import { getSession } from "@/services/server/auth-service";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { InterventionWithAllRelations } from "@/services/client/intervention-service";

export default async function Page({ params }: { params: { interventionId: string } }) {
  const session = await getSession();
  const interventionId = Number(params.interventionId);

  if (Number.isNaN(interventionId)) {
    return (
      <div className="mx-auto max-w-2xl p-8 text-center">
        <h1 className="font-serif text-2xl font-medium text-darkBlueDK">Intervention introuvable</h1>
        <p className="mt-2 text-sm text-slate-600">L&apos;identifiant d&apos;intervention demandé est invalide.</p>
        <Link
          href="/admin/dashboard/interventions"
          className="mt-6 inline-flex rounded-full bg-darkBlueDK px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pinkDK"
        >
          Retour aux interventions
        </Link>
      </div>
    );
  }

  const { data } = await supabaseAdmin
    .from("interventions")
    .select("*, properties(*), tenant_files(*), payments(*)")
    .eq("intervention_id", interventionId)
    .maybeSingle();

  if (!data) {
    return (
      <div className="mx-auto max-w-2xl p-8 text-center">
        <h1 className="font-serif text-2xl font-medium text-darkBlueDK">Intervention introuvable</h1>
        <p className="mt-2 text-sm text-slate-600">
          Cette intervention n&apos;existe pas ou a été supprimée.
        </p>
        <Link
          href="/admin/dashboard/interventions"
          className="mt-6 inline-flex rounded-full bg-darkBlueDK px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-pinkDK"
        >
          Retour aux interventions
        </Link>
      </div>
    );
  }

  return (
    <AdminInterventionDetailsPage
      interventionId={params.interventionId}
      session={session}
      initialIntervention={data as unknown as InterventionWithAllRelations}
    />
  );
}
