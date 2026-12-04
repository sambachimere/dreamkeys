import { redirect } from "next/navigation";

import { AdminDashboardLayout } from "@/app/(admin)/admin/dashboard/admin-dashboard-layout";
import { Toaster } from "@/components/ui/toaster";

import { getSession } from "@/services/server/auth-service";
import { getDemoRoleForEmail } from "@/lib/demo";

export default async function Layout({ children }) {
  const session = await getSession();

  if (!session) {
    redirect("/");
  }

  const demoRole = getDemoRoleForEmail(session.user?.email);

  return (
    <div data-dk-demo-role={demoRole || undefined}>
      <AdminDashboardLayout session={session}>{children}</AdminDashboardLayout>
      <Toaster />
    </div>
  );
}
