import { getSession } from "@/services/server/auth-service";
import { getCurrentProfile } from "@/services/server/profile-service";

import { HomePage } from "./home-page";

export default async function Page() {
  const session = await getSession();
  const userProfile = await getCurrentProfile({ userId: session?.user?.id });

  return <HomePage userProfile={userProfile} />;
}
