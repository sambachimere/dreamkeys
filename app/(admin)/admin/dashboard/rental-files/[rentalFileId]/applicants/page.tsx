import { AdminTenantApplicantsPage } from "./admin-applicants";
import { getSession } from "@/services/server/auth-service";
import { getGuarantorsByTenant } from "@/services/admin/guarantor-service";
import { getTenantsByTenantFileId } from "@/services/admin/tenant-service";
import { getTenantFileById } from "@/services/admin/tenant-files-service";

export default async function Page({ params }) {
  const session = await getSession();
  let tenantFile = null;
  let updatedTenants = [];

  try {
    tenantFile = await getTenantFileById({ tenantFileId: params.rentalFileId });

    if (!tenantFile) {
      throw new Error("Tenant file not found");
    }

    const tenantFileId = tenantFile.tenant_file_id;
    const tenantsByTenantFile = await getTenantsByTenantFileId({ tenantFileId });

    updatedTenants = await Promise.all(
      tenantsByTenantFile.map(async (tenant) => {
        const guarantors = await getGuarantorsByTenant({ tenantId: tenant.tenant_id });
        return {
          ...tenant,
          guarantors,
        };
      }),
    );
  } catch (error) {
    console.error("An error occurred:", error);
  }

  return <AdminTenantApplicantsPage session={session} params={params} tenantFile={tenantFile} tenants={updatedTenants} />;
}
