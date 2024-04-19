import { redirect } from "next/navigation";

import { PropertiesPage } from "./properties-page";
import { getSession } from "@/services/server/auth-service";

import { getUserPropertiesWithAllRelations } from "@/services/client/properties-service";
import { getProfileByUserId } from "@/services/server/profile-service";
import { getProfileLastUnsignedMandate } from "@/services/server/mandate-legacy-service";
import { getLastCreatedPropertyReference } from "@/services/server/properties-service";

export default async function Page() {
  const session = await getSession();
  const profile = await getProfileByUserId({ userId: session?.user?.id });

  if (!session?.user?.id) {
    return;
  }

  // const lastUnsignedMandate = await getProfileLastUnsignedMandate({
  //   profileId: profile.profile_id,
  //   lastProfileMandateId: profile.last_mandate_id,
  // });

  // console.log("/user/owner/properties -> lastUnsignedMandate", lastUnsignedMandate);

  const properties = await getUserPropertiesWithAllRelations({ userId: session.user.id });

  // console.log("/user/owner/properties -> properties", properties);

  if (!properties) {
    return (<div>
      No properties found
    </div>);
  }

  if (properties?.length === 1) {
    redirect(`/user/owner/properties/${properties[0].property_id}`);
  }

  return <PropertiesPage session={session} profile={profile} userProperties={properties} />;
}
