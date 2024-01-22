import { getSession } from "@/services/server/auth-service";
import LandingPage from "./landing-page";

export default async function RootPage() {
  const session = await getSession();

  return <LandingPage session={session} />;
}
