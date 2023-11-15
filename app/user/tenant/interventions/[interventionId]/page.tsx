import { TenantInterventionDetailsPage } from "./tenant-intervention-details-page";
import { getSession } from "@/services/server/auth-service";
import { getInterventionById } from "@/services/client/intervention-service";

export default async function Page({ params }: { params: { interventionId: string } }) {
  const session = await getSession();

  const interventionId = Number(params.interventionId);
  const intervention = await getInterventionById({ interventionId });

  return <TenantInterventionDetailsPage interventionId={params.interventionId} session={session} intervention={intervention} />;
}
