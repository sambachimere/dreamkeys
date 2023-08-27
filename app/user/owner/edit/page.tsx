import { getSession } from "@/services/AuthService";
import { AccountPage } from "./AccountPage";

export default async function Page() {
  const session = await getSession();

  return <AccountPage session={session} />;
}
