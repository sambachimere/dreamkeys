import { getProfileByUserId } from "@/services/server/profile-service";
import { CreatePropertyProjectPage } from "./create-property-project-page";
import { getSession } from "@/services/server/auth-service";
import { getProfileLastUnsignedMandate } from "@/services/server/mandate-legacy-service";
import { getUserPropertiesByMandateId } from "@/services/server/properties-service";

export default async function Page() {
  const session = await getSession();

  const profile = await getProfileByUserId({ userId: session.user.id });
  // console.log("/user/owner/properties/create/your-property -> profile", profile);

  let lastProfileUnsignedMandate = await getProfileLastUnsignedMandate({
    profileId: profile.profile_id,
    lastProfileMandateId: profile.last_mandate_id,
  });
  console.log("/user/owner/properties/create/project -> lastProfileUnsignedMandate", lastProfileUnsignedMandate);

  const properties = await getUserPropertiesByMandateId({
    userId: session.user.id,
    mandateId: profile.last_mandate_id,
  });
  console.log("/user/owner/properties/create/project -> properties", properties);

  return (
    <CreatePropertyProjectPage
      session={session}
      profile={profile}
      lastProfileMandate={lastProfileUnsignedMandate}
      properties={properties}
    />
  );
}
