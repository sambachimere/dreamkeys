import { getSession } from "@/services/server/auth-service";
import { getProfileByUserId } from "@/services/server/profile-service";
import { BankDetailsAndSubscriptions } from "./bank-details-and-subscriptions";
import { getUserSignedMandatesWithProperties } from "@/services/server/mandate-legacy-service";

export default async function Page() {
  const session = await getSession();

  const profile = await getProfileByUserId({ userId: session.user.id });

  const signedMandatesWithProperties = await getUserSignedMandatesWithProperties({
    userId: session.user.id,
  });

  // console.log("signedMandatesWithProperties", signedMandatesWithProperties);

  return (
    <BankDetailsAndSubscriptions
      session={session}
      profile={profile}
      signedMandatesWithProperties={signedMandatesWithProperties}
    />
  );
}
