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
  console.log("params: ", params);
  function isNavbarFullWidth() {
    if (params.address) {
      return false;
    }
    return true;
  }
  return (
    <div className="pt-header">
      <Navbar fullWidth={isNavbarFullWidth()} userProfile={userProfile} />

      <div className="relative h-[calc(100vh-4rem)]">
        <ClientSideWrapper>{children}</ClientSideWrapper>
      </div>
    </div>
  );
}
