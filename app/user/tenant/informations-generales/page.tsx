import { UserInformationsGeneralesPage } from "./UserInformationsGeneralesPage";
import { getSession } from "@/services/AuthService";

export default async function Page() {
  const session = await getSession();

  return <UserInformationsGeneralesPage session={session} />;
}
