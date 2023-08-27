import { CreateInterventionPage } from "./CreateInterventionPage";
import { getSession } from "@/app/supabase-server";

type Props = {};

export default async function Page({}: Props) {
  const session = await getSession();

  return <CreateInterventionPage session={session} />;
}
