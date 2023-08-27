import { getSession } from "@/services/AuthService";
import { UserEditProfilePage } from "./UserEditProfilePage";

export default async function Page() {
  const session = await getSession();

  return <UserEditProfilePage session={session} />;
}
