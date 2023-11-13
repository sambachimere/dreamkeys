import { AdminPropertiesWithApplications } from "./admin-properties-with-applications";
import { getSession } from "@/services/server/auth-service";

import { getPropertiesWithApplications } from "@/app/(admin)/supabase-admin";

export default async function Page() {
  const session = await getSession();

  if (!session?.user?.id) {
    return;
  }

  const propertiesWithApplications = await getPropertiesWithApplications();

  // console.log("propertiesWithApplications", propertiesWithApplications);

  return <AdminPropertiesWithApplications propertiesWithApplications={propertiesWithApplications} />;
}
