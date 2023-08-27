import { FirstConnexionPage } from "./FirstConnexionPage";
// import { getSession } from "@/services/AuthService";
import { getSession } from "../../supabase-server";

export default async function Page() {
  const session = await getSession();

  if (!session) {
    return;
  }

  return <FirstConnexionPage session={session} />;
}
