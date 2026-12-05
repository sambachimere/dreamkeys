import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { AdminDashboardLayout } from "@/app/(admin)/admin/dashboard/admin-dashboard-layout";

import { getSession } from "@/services/server/auth-service";
import { getDemoRoleForEmail } from "@/lib/demo";
import { DemoRoleSwitcher } from "@/components/ui/custom/demo/demo-role-switcher";

export const metadata: Metadata = {
  title: "Back-office Agence | DreamKeys",
};

export default async function Layout({ children }) {
  const session = await getSession();

  if (!session) {
    redirect("/");
  }

  const demoRole = getDemoRoleForEmail(session.user?.email);

  return (
    <>
      <AdminDashboardLayout session={session}>{children}</AdminDashboardLayout>
      {demoRole ? <DemoRoleSwitcher initialRole={demoRole} /> : null}
    </>
  );
}
