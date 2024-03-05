import { redirect } from "next/navigation";

import { AdminHomePage } from "@/app/(admin)/admin/dashboard/admin-home-page";
import { getSession } from "@/services/server/auth-service";

export default async function Page() {
  const session = await getSession();

  if (!session) {
    redirect("/");
  }

  return <AdminHomePage />;
}
