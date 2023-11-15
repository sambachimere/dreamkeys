import { getCurrentProfile } from "@/services/client/profile-service";
import { AdminHomePage } from "./admin-home-page";
import { getSession } from "@/services/server/auth-service";
import { redirect } from "next/navigation";

export default async function Page() {
  const session = await getSession();

  if (!session) {
    redirect("/");
  }

  return <AdminHomePage session={session} />;
}
