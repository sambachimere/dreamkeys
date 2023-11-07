import { AdminInterventionDetailsPage } from "./admin-intervention-details-page";
import { getSession } from "@/services/server/auth-service";

export default async function Page({ params }: { params: { interventionId: string } }) {
  const session = await getSession();

  return <AdminInterventionDetailsPage interventionId={params.interventionId} session={session} />;
}
