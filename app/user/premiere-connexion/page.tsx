import { getProfileByUserId } from "@/services/server/profile-service";
import { FirstConnexionPage } from "./first-connexion-page";
import { getSession } from "@/services/server/auth-service";
import { getProfileLastMandate } from "@/services/server/mandate-legacy-service";

// TODO dismiss legacy code

export default async function Page() {
  const session = await getSession();

  if (!session) {
    return;
  }

  const profile = await getProfileByUserId({ userId: session.user.id });
  // console.log("userProfile", profile);

  const lastProfileMandate = await getProfileLastMandate({
    profileId: profile.profile_id,
    lastProfileMandateId: profile.last_mandate_id,
  });
  // console.log("lastProfileMandate", lastProfileMandate);

  return <FirstConnexionPage session={session} profile={profile} lastProfileMandate={lastProfileMandate} />;
}
