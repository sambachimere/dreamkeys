'use client';

import { Calendar, Bell, CalendarClock, Clock } from 'lucide-react';
import { UserCircleIcon } from '@heroicons/react/24/outline';

import { PreferedMoveInTimescopes } from '@/types/database/tenant-file/prefered-move-in-timescopes';
import { cn } from '@/lib/utils';
import { useTenantOnboardingStore } from '@/stores/tenant-onboarding-store';

export function TenantOnboardingMovingIn() {
  const [tenantOnboardingInfos, setTenantOnboardingInfos] =
    useTenantOnboardingStore((state) => [
      state.tenantOnboardingInfos,
      state.setTenantOnboardingInfos,
    ]);

  const movingIn = [
    { id: PreferedMoveInTimescopes.NOW, SVG: Calendar },
    { id: PreferedMoveInTimescopes.ONE_OR_TWO_WEEKS, SVG: Clock },
    { id: PreferedMoveInTimescopes.WITHIN_A_MONTH, SVG: CalendarClock },
    { id: PreferedMoveInTimescopes.OVER_ONE_MONTH, SVG: Bell },
  ];

  return (
    <div className="text-blackDK mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 pb-10 sm:pb-0 lg:min-h-[calc(100vh-5rem)] lg:gap-10 lg:py-10 2xl:px-0">
      <div className="space-y-5 text-center md:space-y-10">
        <h1 className="text-center text-4xl font-semibold lg:text-5xl">
          Quand souhaitez-vous emménager ?
        </h1>
        {/* TODO: delete cause it makes no sense regarding the options. Samba */}
        {/* <p className="mx-auto max-w-3xl space-y-4 text-lg md:text-xl lg:text-2xl">
          Veuillez sélectionner une date en dehors du week-end, afin qu’un agent Dreamkeys soit disponible pour vous accueillir
          lors de votre emménagement.
        </p> */}
      </div>

      <div className="mt-5 grid w-full max-w-[750px] grid-rows-2 gap-5 sm:gap-10">
        {movingIn.map(({ id, SVG }) => (
          <SelectableCard
            key={id}
            onClick={() =>
              setTenantOnboardingInfos({ prefered_move_in_timescope: id })
            }
            name={id}
            isSelected={tenantOnboardingInfos.prefered_move_in_timescope === id}
          >
            <SVG
              color={
                tenantOnboardingInfos.prefered_move_in_timescope === id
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
      className={cn(
        'flex cursor-pointer flex-col-reverse items-center justify-between gap-3 rounded-[24px] p-5 text-center sm:flex-row sm:text-left',
        isSelected
          ? 'border-blackDK text-blackDK border-[2px] bg-[#F7F7F7]'
          : 'border-[2px] border-[#A8A8A8] text-[#A8A8A8]',
      )}
    >
      <p className="text-lg font-semibold md:text-xl xl:text-2xl">{name}</p>
      <div className="h-[40px] w-[40px]">{children}</div>
    </div>
  );
}
