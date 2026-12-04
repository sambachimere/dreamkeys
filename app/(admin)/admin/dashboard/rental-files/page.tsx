import { redirect } from "next/navigation";
import { AdminRentalFiles } from "@/app/(admin)/admin/dashboard/rental-files/admin-rental-files";
import { ClientSideWrapper } from "@/components/utils/client-side-wrapper";
import { getTenantFilesWithAllRelations } from "@/services/admin/tenant-files-service";
import { getSession } from "@/services/server/auth-service";

export default async function Page() {
  const session = await getSession();

  if (!session?.user?.id) {
    redirect("/sign-in");
  }

  const allFiles = (await getTenantFilesWithAllRelations()) || [];
  // Only show genuine tenant rental files that actually have applicants (hide empty admin/owner profile shells)
  const tenantFiles = allFiles.filter(
    (file: any) => Array.isArray(file?.tenants) && file.tenants.length > 0,
  );

  return (
    <ClientSideWrapper>
      <AdminRentalFiles tenantFiles={tenantFiles} />
    </ClientSideWrapper>
  );
}
