import { getSession } from "@/services/server/auth-service";
import { getCurrentProfile } from "@/services/server/profile-service";
import { OwnerEditProfilePage } from "./owner-edit-profile-page";

export default async function Page() {
  const session = await getSession();

  const profile = await getCurrentProfile({ userId: session.user.id });

  return <OwnerEditProfilePage session={session} profile={profile} />;
}
