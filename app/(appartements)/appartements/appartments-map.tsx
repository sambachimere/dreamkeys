"use client";

import { Navbar } from "@/components/UI/navbar";
import { ClientSideWrapper } from "@/components/utils/ClientSideWrapper";

export function AppartmentsMap({ children, userProfile }: { children: React.ReactNode; userProfile: any }) {
  return (
    <div>
      <Navbar fullWidth userProfile={userProfile} />

      <div className="relative h-[calc(100vh-4rem)]">
        <ClientSideWrapper>{children}</ClientSideWrapper>
      </div>
    </div>
  );
}
