import { getSession } from "@/services/server/auth-service";
import { getCurrentProfile } from "@/services/server/profile-service";
import { Notifications } from "./notifications";

export default async function Page() {
  const session = await getSession();

  const profile = await getCurrentProfile({ userId: session.user.id });

  return <Notifications session={session} profile={profile} />;
}
