import { OwnerApplicationsPage } from "./owner-applications-page";
import { getSession } from "@/services/server/auth-service";

import { getOwnerPropertiesWithApplications } from "@/services/server/application-service";

export default async function Page() {
  const session = await getSession();

  if (!session?.user?.id) {
    return;
  }

  const propertiesWithApplications = await getOwnerPropertiesWithApplications({ ownerId: session.user.id });

  // console.log("propertiesWithApplications", propertiesWithApplications);

  return <OwnerApplicationsPage propertiesWithApplications={propertiesWithApplications} />;
}
