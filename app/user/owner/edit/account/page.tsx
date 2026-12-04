import { redirect } from "next/navigation";
import { getSession } from "@/services/server/auth-service";
import { getProfileByUserId } from "@/services/server/profile-service";
import { Account } from "./account";

export default async function Page() {
  const session = await getSession();
  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  const profile = await getProfileByUserId({ userId: session.user.id });

  return <Account session={session} profile={profile || { profile_id: session.user.id, email: session.user.email }} />;
}
