import { getUserTenantFile } from "@/services/client/tenant-files-service";
import { TenantHomePage } from "./tenant-home-page";
import { getSession } from "@/services/server/auth-service";
import { getTenantsByTenantFileId } from "@/services/client/tenant-service";
import { getGuarantorsByTenant } from "@/services/client/guarantor-service";
import { getProfileByUserId } from "@/services/client/profile-service";
import { getApplicationsByTenantFileId } from "@/services/client/application-service";
import { ClientSideWrapper } from "@/components/utils/client-side-wrapper";

export default async function Page() {
  const session = await getSession();

  const tenantFile = await getUserTenantFile({ userId: session.user.id });

  let tenantsByTenantFile = [];
  let updatedTenants = [];
  let applications = [];
  if (tenantFile) {
    tenantsByTenantFile = await getTenantsByTenantFileId({ tenantFileId: tenantFile.tenant_file_id });

    updatedTenants = await Promise.all(
      tenantsByTenantFile.map(async (tenant) => {
        const guarantors = await getGuarantorsByTenant({ tenantId: tenant.tenant_id });
        return {
          ...tenant,
          guarantors,
        };
      }),
    );

    applications = (await getApplicationsByTenantFileId({ tenantFileId: tenantFile.tenant_file_id })) || [];
  }

  const profile = await getProfileByUserId({ userId: session.user.id });

  // console.log("updatedTenants", updatedTenants);

  return (
    <ClientSideWrapper>
      <TenantHomePage
        tenantFile={tenantFile}
        tenants={updatedTenants}
        userProfile={profile}
        applications={applications}
      />
    </ClientSideWrapper>
  );
}
