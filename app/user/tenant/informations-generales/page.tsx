import { getUserTenantFile } from "@/services/client/tenant-files-service";
import { UserInformationsGeneralesPage } from "./UserInformationsGeneralesPage";
import { getSession } from "@/services/server/auth-service";

export default async function Page() {
  const session = await getSession();

  const tenantFile = await getUserTenantFile({ userId: session.user.id });

  return <UserInformationsGeneralesPage session={session} tenantFile={tenantFile} />;
}
