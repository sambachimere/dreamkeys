import { getProfileByUserId } from "@/services/server/profile-service";
import { CreateYourPropertyPage } from "./create-your-property-page";
import { getSession } from "@/services/server/auth-service";
import { getProfileLastUnsignedMandate } from "@/services/server/mandate-legacy-service";
import { initMandateProperty, getUserPropertiesByMandateId } from "@/services/server/properties-service";
import { createMandate } from "@/services/server/mandate-legacy-service";
import { updateUserProfileByUserId } from "@/services/server/profile-service";
import { Properties } from "@/services/client/properties-service";

export default async function Page() {
  const session = await getSession();

  const profile = await getProfileByUserId({ userId: session.user.id });
  // console.log("/user/owner/properties/create/your-property -> profile", profile);

  let lastProfileUnsignedMandate = await getProfileLastUnsignedMandate({
    profileId: profile.profile_id,
    lastProfileMandateId: profile.last_mandate_id,
  });
  // console.log("/user/owner/properties/create/your-property -> lastProfileUnsignedMandate", lastProfileUnsignedMandate);
  if (lastProfileUnsignedMandate === null) {
    lastProfileUnsignedMandate = await createMandate({
      profileId: profile.profile_id,
    });

    updateUserProfileByUserId({
      userId: session.user.id,
      updateParams: { last_mandate_id: lastProfileUnsignedMandate.id },
    });
  }
  // console.log("/user/owner/properties/create/your-property -> lastProfileUnsignedMandate", lastProfileUnsignedMandate);

  // let properties = [];
  const properties =
    (await getUserPropertiesByMandateId({
      userId: session.user.id,
      mandateId: profile.last_mandate_id,
    })) || [];
  // console.log("/user/owner/properties/create/your-property -> properties", properties);

  if (properties.length === 0) {
    let property = (await initMandateProperty({
      userId: session.user.id,
      mandateId: profile.last_mandate_id,
    })) as Properties["Row"];

    properties.push(property);
  }

  // console.log("/user/owner/properties/create/your-property -> properties", properties);

  return (
    <CreateYourPropertyPage
      session={session}
      profile={profile}
      lastProfileMandate={lastProfileUnsignedMandate}
      properties={properties}
    />
  );
}
