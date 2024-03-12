'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { StyledLink } from '@/components/ui/custom/styled-link';
import { cn } from '@/lib/utils';
import {
  initialTenant,
  useTenantOnboardingStore,
} from '@/stores/tenant-onboarding-store';
import { Button } from '@/components/ui/button';

const steps = [
  { path: '/tenant/onboarding/occupant', label: 'Suivant', message: null },
  { path: '/tenant/onboarding/moving-in', label: 'Suivant', message: null },
  { path: '/tenant/onboarding/previous-city', label: 'Suivant', message: null },
  {
    path: '/tenant/onboarding/rental-duration',
    label: 'Suivant',
    message: null,
  },
  {
    path: '/tenant/onboarding/previous-lessor',
    label: 'Suivant',
    message: null,
  },
  {
    path: '/tenant/onboarding/tenants-informations',
    label: 'Suivant',
    message: null,
  },
  {
    path: '/tenant/onboarding/guarantors-informations',
    label: 'Suivant',
    message: null,
  },
  {
    path: '/tenant/onboarding/congratulations',
    label: 'Suivant',
    message: null,
  },
];

export function OnboardingTenantFooter({ display = true }) {
  const pathname = usePathname();

  const currentStepIndex = steps.findIndex((step) => step.path === pathname);
  const currentStep = steps[currentStepIndex];
  const previousStep = steps[currentStepIndex - 1];
  const nextStep = steps[currentStepIndex + 1];

  const [tenantOnboardingInfos, toggleTenantForm] = useTenantOnboardingStore(
    (state) => [state.tenantOnboardingInfos, state.toggleTenantForm],
  );
  const openedTenantForm =
    tenantOnboardingInfos.tenants.find(
      (tenant) => tenant.formIsOpen === true,
    ) || null;

  function nextButtonToDisplay() {
    switch (pathname) {
      case '/tenant/onboarding/tenants-informations':
        return openedTenantForm ? (
          <Button
            onClick={() => {
              toggleTenantForm(openedTenantForm.id);
            }}
            className="bg-pinkDK hover:bg-pinkDK h-fit whitespace-nowrap rounded-full px-12 py-3 text-lg font-semibold text-white hover:text-white sm:text-xl md:text-2xl"
          >
            Suivant
          </Button>
        ) : (
          <StyledLink
            href={nextStep.path}
            name="Suivant"
            className="bg-pinkDK rounded-full px-12 py-3 text-lg font-semibold text-white sm:text-xl md:text-2xl"
          />
        );
      default:
        return (
          nextStep && (
            <StyledLink
              href={nextStep.path}
              name={nextStep.label}
              className="bg-pinkDK rounded-full px-12 py-3 text-lg font-semibold text-white sm:text-xl md:text-2xl"
            />
          )
        );
    }
  }

  return (
    <footer
      className={cn(
        'text-blackDK fixed bottom-0 left-1/2 z-50 mx-auto w-full max-w-[1500px] -translate-x-1/2 bg-white px-5 py-2 drop-shadow-sm lg:py-7 2xl:px-0',
        !display && 'hidden',
      )}
    >
      <div className="flex w-full items-center justify-between gap-5">
        {previousStep ? (
          <Link
            href={previousStep.path}
            className="text-lg font-semibold underline sm:text-xl md:text-2xl"
          >
            Retour
          </Link>
        ) : (
          <div />
        )}
        {currentStep?.message && (
          <p
            className="hidden text-center text-xl lg:block [&>p>span]:font-semibold"
            dangerouslySetInnerHTML={{ __html: currentStep.message }}
          />
        )}
        {nextButtonToDisplay()}
      </div>
      {currentStep?.message && (
        <p
          className="text-md mt-3 text-center sm:text-lg md:text-xl lg:hidden [&>p>span]:font-semibold"
          dangerouslySetInnerHTML={{ __html: currentStep.message }}
        />
      )}
    </footer>
  );
}
