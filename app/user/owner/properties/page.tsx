import { redirect } from "next/navigation";

import { getSession } from "@/services/server/auth-service";
import { getUserPropertiesWithAllRelations } from "@/services/client/properties-service";
import { getProfileByUserId } from "@/services/server/profile-service";

import { PropertiesPage } from "./properties-page";

export default async function Page() {
  const session = await getSession();
  const profile = await getProfileByUserId({ userId: session?.user?.id });

  if (!session?.user?.id) {
    return;
  }

  const properties = await getUserPropertiesWithAllRelations({ userId: session.user.id });
  // console.log("/user/owner/properties -> properties", properties);

  if (!properties) {
    return <div>No properties found</div>;
  }

  if (properties?.length === 1) {
    redirect(`/user/owner/properties/${properties[0].property_id}`);
  }

  return <PropertiesPage session={session} profile={profile} userProperties={properties} />;
}
