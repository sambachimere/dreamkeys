"use client";

import { ClientSideWrapper } from "@/components/utils/client-side-wrapper";
import { OwnerCreatePropertyFooter } from "@/components/views/properties/create/owner-create-property-footer";
import { createClient } from "@/lib/supabase/client";
import { getSession } from "@/services/client/auth-service";
import { Profiles, getProfileByUserId } from "@/services/client/profile-service";
import { useOwnerCreatePropertyStore } from "@/stores/properties/create-properties-store";
import { OnboardingOwnerMetadata } from "@/types/database/profiles/onboarding-metadata";
import { useEffect } from "react";

export type OwnerCreatePropertyLayoutProps = {
  children?: React.ReactNode;
};
export function OwnerCreatePropertyLayout({ children }: OwnerCreatePropertyLayoutProps) {
  const supabase = createClient();
  const [
    currentProfile, //
    currentProperty,
    currentMandate,
    setCurrentProfile,
    setCurrentProperty,
    setCurrentMandate,
    resetStoreDefaultValues,
  ] = useOwnerCreatePropertyStore((state) => [
    state.currentProfile,
    state.currentProperty,
    state.currentMandate,
    state.setCurrentProfile,
    state.setCurrentProperty,
    state.setCurrentMandate,
    state.resetStoreDefaultValues,
  ]);

  useEffect(() => {
    _initOwnerCreatePropertyData();

    return () => {
      resetStoreDefaultValues();
    };
  }, []);

  async function _initOwnerCreatePropertyData() {
    const session = await getSession();
    const userProfile = await getProfileByUserId({ userId: session?.user?.id });

    console.log("[OwnerCreatePropertyLayout] _initOwnerCreatePropertyData(); userProfile", session, userProfile);

    if (!userProfile) {
      console.error("[OwnerCreatePropertyLayout] _initOwnerCreatePropertyData(); userProfile not found");
      return;
    }
    setCurrentProfile(userProfile);
  }

  return (
    <div className="onboarding-layout relative flex h-[calc(100svh-68px)] w-full flex-col items-center justify-center">
      <div className="flex h-full w-full flex-col items-center justify-center overflow-y-auto">
        <ClientSideWrapper>{children}</ClientSideWrapper>
      </div>

      <OwnerCreatePropertyFooter />
    </div>
  );
}
