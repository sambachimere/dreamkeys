'use client';

import { Navbar } from '@/components/views/website/navbar';
import { ClientSideWrapper } from '@/components/utils/client-side-wrapper';

export function AppartmentsLayout({
  children,
  userProfile,
}: {
  children: React.ReactNode;
  userProfile: any;
}) {
  return (
    <div className="pt-header">
      <Navbar fullWidth userProfile={userProfile} />

      <div className="relative h-[calc(100vh-4rem)]">
        <ClientSideWrapper>{children}</ClientSideWrapper>
      </div>
    </div>
  );
}
