import { getUserTenantFile } from "@/services/client/tenant-files-service";
import { UserInformationsGeneralesPage } from "./user-informations-generales-page";
import { getSession } from "@/services/server/auth-service";
import { ClientSideWrapper } from "@/components/utils/client-side-wrapper";

export default async function Page() {
  const session = await getSession();

  const tenantFile = await getUserTenantFile({ userId: session.user.id });

  console.log("tenantFile: ", tenantFile);

  return (
    <ClientSideWrapper>
      <UserInformationsGeneralesPage session={session} tenantFile={tenantFile} />
    </ClientSideWrapper>
  );
}
