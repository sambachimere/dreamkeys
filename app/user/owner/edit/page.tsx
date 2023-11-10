import { getSession } from "@/services/server/auth-service";
import { getCurrentProfile } from "@/services/server/profile-service";
import { OwnerEditProfilePage } from "./owner-edit-profile-page";
import { getUserSignedMandatesWithProperties } from "@/services/server/mandate-service";

export default async function Page() {
  const session = await getSession();

  const profile = await getCurrentProfile({ userId: session.user.id });

  const signedMandatesWithProperties = await getUserSignedMandatesWithProperties({
    userId: session.user.id,
  });

  console.log("signedMandatesWithProperties", signedMandatesWithProperties);

  return <OwnerEditProfilePage session={session} profile={profile} signedMandatesWithProperties={signedMandatesWithProperties} />;
}
