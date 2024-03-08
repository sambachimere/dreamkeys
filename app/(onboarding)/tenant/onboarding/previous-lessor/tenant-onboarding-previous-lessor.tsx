'use client';

import { useRouter } from 'next/navigation';
import { User, Building2 } from 'lucide-react';

import { PreviousLessorTypes } from '@/types/database/TenantFile/PreviousLessorTypes';
import { useTenantOnboardingStore } from '@/stores/tenant-onboarding-store';
import { SelectableCard } from '@/components/ui/custom/selectable-card';
import { LucideIconHandshakeFullSize } from '@/components/ui/custom/svgs/svg-icons';
import { PreviousLessorInformationsForm } from '@/components/ui/custom/forms/previous-lessor-informations-form';

export function TenantOnboardingPreviousLessor() {
  const router = useRouter();
  const [tenantOnboardingInfos, setTenantOnboardingInfos] =
    useTenantOnboardingStore((state) => [
      state.tenantOnboardingInfos,
      state.setTenantOnboardingInfos,
    ]);

  const previousLessor = [
    { id: PreviousLessorTypes.RELATIVE, SVG: User },
    { id: PreviousLessorTypes.AGENCY, SVG: Building2 },
    { id: PreviousLessorTypes.PRIVATE_OWNER, SVG: LucideIconHandshakeFullSize },
  ];

  return (
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 pb-20 text-blackDK sm:pb-0 lg:min-h-[calc(100vh-5rem)] lg:gap-10 lg:py-10 lg:pt-20 2xl:px-0">
      <div className="space-y-5 text-center md:space-y-10">
        <h1 className="text-4xl font-semibold lg:text-5xl">
          Qui était votre précédent bailleur ?
        </h1>
        <p className="mx-auto max-w-3xl space-y-4 text-lg md:text-xl lg:text-2xl">
          Si vous avez eu un propriétaire précédent, fournir ses coordonnées
          peut renforcer votre candidature. Nous pourrions le contacter pour
          vérifier votre profil.
        </p>
      </div>

      <div className="flex flex-col space-y-5 lg:space-y-10">
        <button
          onClick={() => {
            setTenantOnboardingInfos({ previous_lessor_type: null });
            router.push('/tenant/onboarding/tenants-informations');
          }}
          className="mx-auto inline-block text-lg text-pinkDK underline md:text-xl"
        >
          Je n'ai pas eu de bailleurs précédent. Passer cette étape.
        </button>
        <div className="grid w-full max-w-[1000px] gap-5 sm:grid-cols-3 sm:gap-10">
          {previousLessor.map(({ id, SVG }) => (
            <SelectableCard
              key={id}
              onClick={() =>
                setTenantOnboardingInfos({ previous_lessor_type: id })
              }
              name={id}
              isSelected={tenantOnboardingInfos.previous_lessor_type === id}
            >
              <SVG
                color={
                  tenantOnboardingInfos.previous_lessor_type === id
                    ? '#222222'
                    : '#636373'
                }
                width="100%"
                height="100%"
              />
            </SelectableCard>
          ))}
        </div>
        <PreviousLessorInformationsForm />
      </div>
    </div>
  );
}
