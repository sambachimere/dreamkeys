import { redirect } from "next/navigation";

import { AdminDashboardLayout } from "../../components/admin-dashboard-layout";
import { getSession } from "@/services/server/auth-service";
import { Toaster } from "@/components/UI/toaster";

export default async function Layout({ children }) {
  const session = await getSession();

  if (!session) {
    redirect("/");
  }

  return (
    <>
      <AdminDashboardLayout session={session}>{children}</AdminDashboardLayout>
      <Toaster />
    </>
  );
}
