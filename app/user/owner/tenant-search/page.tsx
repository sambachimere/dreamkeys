import { getSession } from "@/services/server/auth-service";
import { getProfileByUserId } from "@/services/server/profile-service";

import { redirect } from "next/navigation";
import { ClientSideWrapper } from "@/components/utils/client-side-wrapper";
import { TenantSearchPage } from "@/app/user/owner/tenant-search/tenant-search-page";
import { getUserPropertiesWithAllRelations } from "@/services/server/properties-service";

export default async function Page() {
  const session = await getSession();

  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  const [profile, propertiesWithAllRelations] = await Promise.all([
    getProfileByUserId({ userId: session.user.id }),
    getUserPropertiesWithAllRelations({ userId: session.user.id }),
  ]);

  return <TenantSearchPage profile={profile} properties={propertiesWithAllRelations} />;
}
