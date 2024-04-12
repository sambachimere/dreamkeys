'use client';

import { ClientSideWrapper } from '@/components/utils/client-side-wrapper';
import { OnboardingOwnerFooter } from '@/components/views/onboarding/owner/onboarding-owner-footer';
import { OnboardingOwnerHeader } from '@/components/views/onboarding/owner/onboarding-owner-header';
import { createClient } from '@/lib/supabase/client';
import { getSession } from '@/services/client/auth-service';
import { Profiles, getProfileByUserId } from '@/services/client/profile-service';
import { useOnboardingOwnerStore } from '@/stores/onboarding/onboarding-owner-store';
import { OnboardingOwnerMetadata } from '@/types/database/profiles/onboarding-metadata';
import { useEffect } from 'react';

export type OnboardingOwnerLayoutProps = {
  children?: React.ReactNode;
};
export function OnboardingOwnerLayout({ children }: OnboardingOwnerLayoutProps) {
  const supabase = createClient();
  const [
    currentProfile, //
    currentProperty,
    currentMandate,
    setCurrentProfile,
    setCurrentProperty,
    setCurrentMandate,
    resetStoreDefaultValues,
  ] = useOnboardingOwnerStore((state) => [
    state.currentProfile,
    state.currentProperty,
    state.currentMandate,
    state.setCurrentProfile,
    state.setCurrentProperty,
    state.setCurrentMandate,
    state.resetStoreDefaultValues,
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

    console.log('[OnboardingOwnerLayout] _initOnboardingData(); userProfile', session, userProfile);

    if (!userProfile) {
      console.error('[OnboardingOwnerLayout] _initOnboardingData(); userProfile not found');
      return;
    }
    setCurrentProfile(userProfile);

    const onboardingMetadata = userProfile.onboarding_metadata as OnboardingOwnerMetadata;

    if (onboardingMetadata) {
      console.log('[OnboardingOwnerLayout] _initOnboardingData(); onboardingMetadata', onboardingMetadata);
      const onboardingCurrentProfile: Profiles['Insert'] = {
        ...onboardingMetadata.currentProfile,
        ...userProfile,
      };

      if (onboardingCurrentProfile) {
        setCurrentProfile(onboardingCurrentProfile);
      }
      if (onboardingMetadata.currentProperty) {
        setCurrentProperty(onboardingMetadata.currentProperty);
      }
      if (onboardingMetadata.currentMandate) {
        setCurrentMandate(onboardingMetadata.currentMandate);
      }
    }
  }

  return (
    <div className="onboarding-layout relative flex h-[100svh] w-full flex-col items-center justify-center">
      <OnboardingOwnerHeader />

      <div className="flex h-full w-full flex-col items-center justify-center overflow-y-auto">
        <ClientSideWrapper>{children}</ClientSideWrapper>
      </div>

      <OnboardingOwnerFooter />
    </div>
  );
}
