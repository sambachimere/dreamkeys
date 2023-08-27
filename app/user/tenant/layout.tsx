import { getSession } from "@/services/AuthService";
import { TenantDashboardLayout } from "./TenantDashboardLayout";
import { redirect } from "next/navigation";

export default async function Layout({ children }) {
  const session = await getSession();

  if (!session) {
    redirect("/");
  }

  return <TenantDashboardLayout session={session}>{children}</TenantDashboardLayout>;
}
