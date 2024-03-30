import { getSession } from "@/services/server/auth-service";
import { TenantEditProfilePage } from "./tenant-edit-profile-page";
import { getProfileByUserId } from "@/services/server/profile-service";

export default async function Page() {
  const session = await getSession();

  const userProfile = await getProfileByUserId({ userId: session.user.id });

  return <TenantEditProfilePage session={session} profile={userProfile} />;
}
