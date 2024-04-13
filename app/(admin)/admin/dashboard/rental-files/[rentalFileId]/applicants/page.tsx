import { AdminTenantApplicantsPage } from "@/app/(admin)/admin/dashboard/rental-files/[rentalFileId]/applicants/admin-applicants";
import { getGuarantorsByTenant } from "@/services/admin/guarantor-service";
import { getTenantsByTenantFileId } from "@/services/admin/tenant-service";
import { getTenantFileById } from "@/services/admin/tenant-files-service";
import { ClientSideWrapper } from "@/components/utils/client-side-wrapper";

export default async function Page({ params }) {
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

  return (
    <ClientSideWrapper>
      <AdminTenantApplicantsPage tenantFile={tenantFile} tenants={updatedTenants} />
    </ClientSideWrapper>
  );
}
