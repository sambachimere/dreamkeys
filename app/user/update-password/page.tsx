import { getSession } from "@/services/server/auth-service";
import { UpdatePasswordPage } from "./update-password-page";
import { getProfileByUserId } from "@/services/server/profile-service";

export default async function Page() {
  const session = await getSession();

  const userProfile = await getProfileByUserId({ userId: session.user.id });

  // console.log("/user/update-password userProfile", userProfile);

  return <UpdatePasswordPage session={session} profile={userProfile} />;
}
