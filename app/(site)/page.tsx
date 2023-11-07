import { getSession } from "@/services/server/auth-service";
import LandingPage from "./landing-page";

export default async function RootPage() {
  const session = await getSession();
  // const supabase = createServerComponentClient({ cookies });

  // const {
  //   data: { session },
  // } = await supabase.auth.getSession();

  // console.log("RootPage -> session", session);

  // console.log("RootPage -> session", session);

  // console.log("RootPage -> session", session);

  // console.log("RootPage -> session", session);

  return <LandingPage session={session} />;
}
