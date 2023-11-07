import { CreateInterventionPage } from "./CreateInterventionPage";
import { getSession } from "@/services/server/auth-service";

type Props = {};

export default async function Page({}: Props) {
  const session = await getSession();

  return <CreateInterventionPage session={session} />;
}
