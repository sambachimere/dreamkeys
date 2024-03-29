'use client';

import { CircleOff, User, Folders } from 'lucide-react';

import { HomesManagers } from '@/types/database/owner-onboarding/home-managers';
import { useOwnerOnboardingStore } from '@/stores/owner-onboarding-store';

export function StepThree() {
  const [ownerOnboardingPropertyInfos, setOwnerOnboardingPropertyInfos] =
    useOwnerOnboardingStore((state) => [
      state.ownerOnboardingPropertyInfos,
      state.setOwnerOnboardingPropertyInfos,
    ]);

  const homeManagers = [
    { id: HomesManagers.NOBODY, SVG: CircleOff },
    { id: HomesManagers.AGENCY, SVG: Folders },
    { id: HomesManagers.SOMEONE, SVG: User },
  ];

  return (
    <div className="text-blackDK mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 pb-20 sm:pb-0 lg:min-h-[calc(100vh-5rem)] lg:gap-10 lg:py-10 2xl:px-0">
      <div className="space-y-5 text-center md:space-y-10">
        <h1 className="text-4xl font-semibold lg:text-5xl">
          Qui gère vos logements actuellement ?
        </h1>
        <p className="mx-auto max-w-3xl space-y-4 text-lg md:text-xl lg:text-2xl">
          Si vous êtes chez une agence traditionnelle nous pouvons récupérer
          votre dossier locatif.
        </p>
      </div>

      <div className="mt-5 grid w-full max-w-[1000px] gap-5 sm:grid-cols-3 sm:gap-10">
        {homeManagers.map(({ id, SVG }) => (
          <SelectableCard
            key={id}
            onClick={() =>
              setOwnerOnboardingPropertyInfos({ housings_managers: id })
            }
            name={id}
            isSelected={ownerOnboardingPropertyInfos.housings_managers === id}
          >
            <SVG
              color={
                ownerOnboardingPropertyInfos.housings_managers === id
                  ? '#222222'
                  : '#636373'
              }
              width="100%"
              height="100%"
            />
          </SelectableCard>
        ))}
      </div>
    </div>
  );
}

function SelectableCard({ onClick, children, name, isSelected }) {
  return (
    <div
      onClick={onClick}
      className={`rounded-[24px] ${isSelected ? 'border-blackDK text-blackDK border-[2px] bg-[#F7F7F7]' : 'border-[2px] border-[#A8A8A8] text-[#A8A8A8]'} flex cursor-pointer flex-col items-center justify-between gap-3 p-5 text-center`}
    >
      <div className="h-[40px] w-[40px] lg:h-[50px] lg:w-[50px]">
        {children}
      </div>
      <p className="text-lg font-semibold xl:text-xl">{name}</p>
    </div>
  );
}
