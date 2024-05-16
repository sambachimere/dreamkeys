'use client';

import React, { useState } from 'react';
import * as SwitchPrimitives from '@radix-ui/react-switch';

import { Home } from 'lucide-react';
import { UserCircleIcon } from '@heroicons/react/24/outline';

import { Label } from '@/components/ui/label';

import { TenantSearch } from '@/types/database/owner-onboarding/TenantSearch';
import { cn } from '@/lib/utils';

export function OwnerOnboardingYourPropertyStepFour() {
  const [selectedState, setSelectedState] = useState(TenantSearch.RESEARCHED);

  const tenantSearch = [
    { id: TenantSearch.RESEARCHED, SVG: Home },
    { id: TenantSearch.NOT_RESEARCHED, SVG: UserCircleIcon },
  ];

  return (
    <div className="text-blackDK mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 pb-10 sm:pb-0 lg:min-h-[calc(100vh-5rem)] lg:gap-10 lg:py-10 2xl:px-0">
      <h1 className="text-center text-4xl font-semibold lg:text-5xl">
        Recherchez-vous un nouveau locataire ?
      </h1>

      <div className="mt-5 grid w-full max-w-[750px] grid-rows-2 gap-5 sm:gap-10">
        {tenantSearch.map(({ id, SVG }) => (
          <SelectableCard
            key={id}
            onClick={() => setSelectedState(id)}
            name={id}
            isSelected={selectedState === id}
          >
            <SVG
              color={selectedState === id ? '#222222' : '#636373'}
              width="100%"
              height="100%"
            />
          </SelectableCard>
        ))}
      </div>
      <div className="flex w-full max-w-[750px] items-center justify-between space-x-2">
        <Label
          htmlFor="pinel"
          className="text-lg font-semibold md:text-xl xl:text-2xl"
        >
          Est-ce un logement Pinel ?
        </Label>
        <Switch id="pinel" className="h-[34px] w-[74px]" />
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
      <div className="h-[40px] w-[40px] lg:h-[50px] lg:w-[50px]">
        {children}
      </div>
    </div>
  );
}

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(
      'focus-visible:ring-ring focus-visible:ring-offset-background data-[state=unchecked]:bg-input peer inline-flex h-[24px] w-[44px] shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-[#00D54F]',
      className,
    )}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        'bg-background pointer-events-none block h-7 w-7 rounded-full shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-[2.6rem] data-[state=unchecked]:translate-x-0',
      )}
    />
  </SwitchPrimitives.Root>
));
