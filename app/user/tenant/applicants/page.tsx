import { UserTenantApplicantsPage } from "./UserTenantApplicantsPage";
import { getSession } from "@/services/server/auth-service";
import { getGuarantorsByTenant, getGuarantorsByTenantFileId, getGuarantorsByTenantIds } from "@/services/client/GuarantorService";
import { getTenantFilesByUserId, getUserTenantFile } from "@/services/client/TenantFilesService";
import { getTenantsByTenantFileId } from "@/services/client/TenantService";

export default async function Page() {
  const session = await getSession();

  // console.log("session user id : ", session?.user?.id);

  let tenantFile = await getUserTenantFile({ userId: session?.user?.id });

  // console.log("tenantFile: ", tenantFile);

  let updatedTenants = [];
  let tenantsByTenantFile = [];
  if (tenantFile) {
    tenantsByTenantFile = await getTenantsByTenantFileId({ tenantFileId: tenantFile.tenant_file_id });

    updatedTenants = await Promise.all(
      tenantsByTenantFile.map(async (tenant) => {
        const guarantors = await getGuarantorsByTenant({ tenantId: tenant.tenant_id });
        return {
          ...tenant,
          guarantors,
        };
      })
    );
  }

  return <UserTenantApplicantsPage session={session} tenantFile={tenantFile} tenants={updatedTenants} />;
}
