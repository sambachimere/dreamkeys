import { InterventionPage } from "./InterventionPage";
import { getSession } from "@/services/AuthService";

export default async function Page() {
  const session = await getSession();

  return <InterventionPage session={session} />;
}
