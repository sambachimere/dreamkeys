import { AdminCreateInterventionPage } from "./admin-create-intervention-page";
import { getSession } from "@/services/server/auth-service";

type Props = {};

export default async function Page({}: Props) {
  const session = await getSession();

  return <AdminCreateInterventionPage session={session} />;
}
