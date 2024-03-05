import { redirect } from 'next/navigation';

import { AdminDashboardLayout } from '@/app/(admin)/admin/dashboard/admin-dashboard-layout';
import { Toaster } from '@/components/UI/toaster';

import { getSession } from '@/services/server/auth-service';

export default async function Layout({ children }) {
  const session = await getSession();

  if (!session) {
    redirect('/');
  }

  return (
    <>
      <AdminDashboardLayout session={session}>{children}</AdminDashboardLayout>
      <Toaster />
    </>
  );
}
