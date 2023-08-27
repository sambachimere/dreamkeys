import { getCurrentProfile } from "@/services/ProfileService";
import { OwnerHomePage } from "./OwnerHomePage";
import { getSession } from "@/services/AuthService";
import { redirect } from "next/navigation";

export default async function Page() {
  const session = await getSession();

  if (!session) {
    redirect("/");
  }

  return <OwnerHomePage session={session} />;
}
