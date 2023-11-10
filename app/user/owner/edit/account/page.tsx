import { getSession } from "@/services/server/auth-service";
import { getCurrentProfile } from "@/services/server/profile-service";
import { Account } from "./account";

export default async function Page() {
  const session = await getSession();

  const profile = await getCurrentProfile({ userId: session.user.id });

  return <Account session={session} profile={profile} />;
}
