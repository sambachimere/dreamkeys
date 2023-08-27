import { UserTenantApplicantsPage } from "./UserTenantApplicantsPage";
import { getSession } from "@/services/AuthService";

export default async function Page() {
  const session = await getSession();

  return <UserTenantApplicantsPage session={session} />;
}
