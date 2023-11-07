import { getSession } from "@/services/server/auth-service";
import { UserEditProfilePage } from "./UserEditProfilePage";

export default async function Page() {
  const session = await getSession();

  return <UserEditProfilePage session={session} />;
}
