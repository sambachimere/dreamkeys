import { getSession } from "../supabase-server";
import LandingPage from "./LandingPage";

export default async function RootPage() {
  const session = await getSession();

  return <LandingPage session={session} />;
}
