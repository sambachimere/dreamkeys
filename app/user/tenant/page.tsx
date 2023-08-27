import { TenantHomePage } from "./TenantHomePage";
import { getSession } from "@/services/AuthService";

export default async function Page() {
  const session = await getSession();

  return <TenantHomePage session={session} />;
}
