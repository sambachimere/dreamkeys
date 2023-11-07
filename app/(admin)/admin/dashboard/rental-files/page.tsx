import { AdminRentalFiles } from "@/app/(admin)/admin/dashboard/rental-files/admin-rental-files";
import { getSession } from "@/services/server/auth-service";
import { getTenantFilesWithAllRelations } from "@/app/(admin)/supabase-admin";

export default async function Page() {
  const session = await getSession();

  if (!session?.user?.id) {
    return;
  }

  const tenantFiles = await getTenantFilesWithAllRelations();

  // console.log("tenantFiles", { tenantFiles });

  return <AdminRentalFiles session={session} tenantFiles={tenantFiles} />;
}
