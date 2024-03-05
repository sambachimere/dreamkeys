"use client";

import { useTenantOnboardingStore } from "@/stores/tenant-onboarding-store";
import { TenantInformationsForm } from "@/components/UI/custom/forms/tenant-onboarding/tenant-informations-form";

export function TenantOnboardingTenantsInformations() {
  const [tenantOnboardingInfos, setTenantOnboardingInfos] = useTenantOnboardingStore((state) => [
    state.tenantOnboardingInfos,
    state.setTenantOnboardingInfos,
  ]);

  return (
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 pb-20 text-blackDK sm:pb-0 lg:min-h-[calc(100vh-5rem)] lg:gap-10 lg:py-10 lg:pt-20 2xl:px-0">
      <div className="space-y-5 text-center md:space-y-10">
        <h1 className="text-4xl font-semibold lg:text-5xl">Parlez-nous des locataires</h1>
        <p className="mx-auto max-w-3xl space-y-4 text-lg md:text-xl lg:text-2xl">
          Au cours de cette étape, renseignez les informations concernant chacun des locataires du futur logement. Les noms
          renseignés seront ceux qui apparaîtront sur le bail.
        </p>
      </div>

      <div className="w-full rounded-[24px] bg-[#F7F7F7] p-10">
        <TenantInformationsForm />
      </div>
    </div>
  );
}
