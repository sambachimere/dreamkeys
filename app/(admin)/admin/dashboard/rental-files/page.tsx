import { AdminRentalFiles } from "@/app/(admin)/admin/dashboard/rental-files/admin-rental-files";
import { ClientSideWrapper } from "@/components/utils/client-side-wrapper";
import { getTenantFilesWithAllRelations } from "@/services/admin/tenant-files-service";
import { getSession } from "@/services/server/auth-service";

export default async function Page() {
  const session = await getSession();

  if (!session?.user?.id) {
    return;
  }

  const tenantFiles = await getTenantFilesWithAllRelations();

  // console.log("tenantFiles", { tenantFiles });

  return (
    <ClientSideWrapper>
      <AdminRentalFiles tenantFiles={tenantFiles} />
    </ClientSideWrapper>
  );
}
