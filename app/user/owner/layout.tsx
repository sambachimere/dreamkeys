import { redirect } from "next/navigation";

import OwnerDashboardLayout from "./OwnerDashboardLayout";
import { getSession } from "@/services/AuthService";

export default async function Layout({ children }) {
  const session = await getSession();

  if (!session) {
    redirect("/");
  }

  return <OwnerDashboardLayout session={session}>{children}</OwnerDashboardLayout>;
}
