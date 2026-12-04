"use client";

import { useParams } from "next/navigation";

import { Navbar } from "@/components/views/website/navbar";
import { ClientSideWrapper } from "@/components/utils/client-side-wrapper";
import { initI18n } from "@/i18n/i18n";
import { Profiles } from "@/services/client/profile-service";

initI18n();

export type AppartmentsLayoutProps = {
  children: React.ReactNode;
  userProfile: Profiles["Row"];
};

export function AppartmentsLayout({ children, userProfile }: AppartmentsLayoutProps) {
  const params = useParams();
  const isDetailPage = Boolean(params?.address);

  return (
    <div className="pt-header">
      <Navbar fullWidth={!isDetailPage} userProfile={userProfile} />

      <div className={isDetailPage ? "relative min-h-[calc(100dvh-4.5rem)]" : "relative h-[calc(100dvh-4.5rem)] overflow-hidden"}>
        <ClientSideWrapper>{children}</ClientSideWrapper>
      </div>
    </div>
  );
}
