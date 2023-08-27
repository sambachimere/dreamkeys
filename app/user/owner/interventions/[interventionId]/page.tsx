import { InterventionDetailsPage } from "./InterventionDetailsPage";
import { getSession } from "@/services/AuthService";

export default async function Page({ params }: { params: { interventionId: string } }) {
  const session = await getSession();

  return <InterventionDetailsPage interventionId={params.interventionId} session={session} />;
}
