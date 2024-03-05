import { AdminInterventionPage } from "@/app/(admin)/admin/dashboard/interventions/admin-intervention-page";
import { getSession } from "@/services/server/auth-service";
import { getInterventions } from "@/services/admin/intervention-service";

export default async function Page() {
  const session = await getSession();

  const interventions = await getInterventions();

  // console.log("Page -> interventions", interventions);

  return <AdminInterventionPage session={session} allInterventions={interventions} />;
}
