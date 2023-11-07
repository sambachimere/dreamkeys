import { getSession } from "@/services/server/auth-service";
import { AccountPage } from "./AccountPage";

export default async function Page() {
  const session = await getSession();

  return <AccountPage session={session} />;
}
