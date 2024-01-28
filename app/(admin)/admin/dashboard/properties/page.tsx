import { AdminPropertiesPage } from "./admin-properties-page";
import { getSession } from "@/services/server/auth-service";
import { getPropertiesWithAllRelations } from "@/services/admin/properties-service";

export default async function Page() {
  const session = await getSession();

  if (!session?.user?.id) {
    return;
  }

  const properties = await getPropertiesWithAllRelations();

  // console.log("/admin/dashboard/properties", properties);

  return <AdminPropertiesPage session={session} properties={properties} />;
}
