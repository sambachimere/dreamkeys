"use client";

import { ClientSideWrapper } from "@/components/utils/client-side-wrapper";
import { OnboardingTenantFooter } from "@/components/views/onboarding/tenant/onboarding-tenant-footer";
import { OnboardingTenantHeader } from "@/components/views/onboarding/tenant/onboarding-tenant-header";
import { createClient } from "@/lib/supabase/client";
import { getSession } from "@/services/client/auth-service";
import { Profiles, getProfileByUserId } from "@/services/client/profile-service";
import { useOnboardingTenantStore } from "@/stores/onboarding/onboarding-tenant-store";
import { OnboardingTenantMetadata } from "@/types/database/profiles/onboarding-metadata";
import { useEffect } from "react";

export type OnboardingTenantLayoutProps = {
  children?: React.ReactNode;
};
export function OnboardingTenantLayout({ children }: OnboardingTenantLayoutProps) {
  const supabase = createClient();
  const [
    setCurrentProfile, //
    setCurrentTenantFile,
    setCurrentTenants,
    setCurrentGuarantors,
    resetStoreDefaultValues,
  ] = useOnboardingTenantStore((state) => [
    state.setCurrentProfile, //
    state.setCurrentTenantFile, //
    state.setCurrentTenants, //
    state.setCurrentGuarantors, //
    state.resetStoreDefaultValues, //
  ]);

  useEffect(() => {
    _initOnboardingData();

    return () => {
      resetStoreDefaultValues();
    };
  }, []);

  async function _initOnboardingData() {
    const session = await getSession();
    const userProfile = await getProfileByUserId({ userId: session?.user?.id });

    console.log("[OnboardingOwnerLayout] _initOnboardingData(); userProfile", session, userProfile);

    if (!userProfile) {
      console.error("[OnboardingOwnerLayout] _initOnboardingData(); userProfile not found");
      return;
    }
    setCurrentProfile(userProfile);

    const onboardingMetadata = userProfile.onboarding_metadata as OnboardingTenantMetadata;

    if (onboardingMetadata) {
      console.log("[OnboardingOwnerLayout] _initOnboardingData(); onboardingMetadata", onboardingMetadata);
      const onboardingCurrentProfile: Profiles["Row"] = {
        ...onboardingMetadata.currentProfile,
        ...userProfile,
      };

      if (onboardingCurrentProfile) {
        setCurrentProfile(onboardingCurrentProfile);
      }
      if (onboardingMetadata.currentTenantFile) {
        setCurrentTenantFile(onboardingMetadata.currentTenantFile);
      }
      if (onboardingMetadata.currentTenants) {
        setCurrentTenants(onboardingMetadata.currentTenants);
      }
      if (onboardingMetadata.currentGuarantors) {
        setCurrentGuarantors(onboardingMetadata.currentGuarantors);
      }
    }
  }

  return (
    <div className="onboarding-layout relative flex h-[100svh] w-full flex-col items-center justify-start overflow-hidden">
      <OnboardingTenantHeader />

      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-y-auto">
        <ClientSideWrapper>{children}</ClientSideWrapper>
      </div>

      <OnboardingTenantFooter />
    </div>
  );
}
