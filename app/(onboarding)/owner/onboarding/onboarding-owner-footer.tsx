'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { StyledLink } from '@/components/ui/custom/styled-link';
import { useOwnerOnboardingStore } from '@/stores/owner-onboarding-store';
import { HomesManagers } from '@/types/database/owner-onboarding/home-managers';
import { cn } from '@/lib/utils';

const steps = [
  {
    path: '/owner/onboarding', //
    label: 'Commencer',
    message: null,
  },
  {
    path: '/owner/onboarding/your-property', //
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/your-property/step-1',
    label: 'Suivant',
    message: '<p><span>Bonne nouvelle:</span> Sur 11 biens loués dans cette zone, nous avons reçu 297 candidatures</p>',
  },
  {
    path: '/owner/onboarding/your-property/step-2',
    label: 'Suivant',
    message: '<p><span>Bonne nouvelle:</span> Louez meublé et percevez un loyer plus élevé</p>',
  },
  {
    path: '/owner/onboarding/your-property/step-3',
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/your-property/step-4',
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/your-property/step-5',
    label: 'Suivant',
    message: '<p><span>Bonne nouvelle:</span> Nous avons loué 102 biens dans votre zone, en moins de 10 jours.</p>',
  },
  {
    path: '/owner/onboarding/project', //
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/project/step-1', //
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/project/step-2',
    label: 'Suivant',
    message: '<p><span>Bonne nouvelle:</span> Tous nos frais sont déductibles des impôts.</p>',
  },
  {
    path: '/owner/onboarding/project/step-3', //
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/project/step-4', //
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/project/step-5', //
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/mandate', //
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/mandate/step-1', //
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/mandate/step-2', //
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/congratulations',
    label: 'Commencer',
    message: null,
  },
];

const stepsWithTransfer = [
  {
    path: '/owner/onboarding', //
    label: 'Commencer',
    message: null,
  },
  {
    path: '/owner/onboarding/your-property', //
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/your-property/step-1',
    label: 'Suivant',
    message: '<p><span>Bonne nouvelle:</span> Sur 11 biens loués dans cette zone, nous avons reçu 297 candidatures</p>',
  },
  {
    path: '/owner/onboarding/your-property/step-2',
    label: 'Suivant',
    message: '<p><span>Bonne nouvelle:</span> Louez meublé et percevez un loyer plus élevé</p>',
  },
  {
    path: '/owner/onboarding/your-property/step-3',
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/your-property/transfer/step-1',
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/your-property/transfer/step-2',
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/your-property/transfer/step-3',
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/your-property/transfer/step-4',
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/your-property/step-4',
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/your-property/step-5',
    label: 'Suivant',
    message: '<p><span>Bonne nouvelle:</span> Nous avons loué 102 biens dans votre zone, en moins de 10 jours.</p>',
  },
  {
    path: '/owner/onboarding/project', //
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/project/step-1', //
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/project/step-2',
    label: 'Suivant',
    message: '<p><span>Bonne nouvelle:</span> Tous nos frais sont déductibles des impôts.</p>',
  },
  {
    path: '/owner/onboarding/project/step-3', //
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/project/step-4', //
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/project/step-5', //
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/mandate', //
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/mandate/step-1', //
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/mandate/step-2', //
    label: 'Suivant',
    message: null,
  },
  {
    path: '/owner/onboarding/congratulations',
    label: 'Suivant',
    message: null,
  },
];

export function OnboardingOwnerFooter({ display = true }) {
  const pathname = usePathname();
  const [ownerOnboardingPropertyInfos] = useOwnerOnboardingStore((state) => [state.ownerOnboardingPropertyInfos]);

  const _steps =
    ownerOnboardingPropertyInfos.housings_managers === HomesManagers.AGENCY || pathname.includes('transfer')
      ? stepsWithTransfer
      : steps;

  const currentStepIndex = _steps.findIndex((step) => step.path === pathname);
  const currentStep = _steps[currentStepIndex];
  const previousStep = _steps[currentStepIndex - 1];
  const nextStep = _steps[currentStepIndex + 1];

  function nextButtonToDisplay() {
    switch (pathname) {
      case '/owner/onboarding':
        return (
          nextStep && (
            <StyledLink
              href={nextStep.path}
              name="Commencer"
              className="rounded-full bg-pinkDK px-12 py-3 text-lg font-semibold text-white sm:text-xl md:text-2xl"
            />
          )
        );
      case '/owner/onboarding/mandate/step-2':
        return (
          <div className="flex items-center gap-4">
            <StyledLink
              href="#"
              name="Contacter un conseiller"
              className="hidden rounded-full bg-blackDK px-6 py-3 text-lg font-semibold text-white md:block md:text-xl lg:text-2xl"
            />{' '}
            <StyledLink
              href={nextStep.path}
              name="Consulter le mandat"
              className="rounded-full bg-pinkDK px-6 py-3 text-lg font-semibold text-white md:text-xl lg:text-2xl"
            />
          </div>
        );
      default:
        return (
          nextStep && (
            <StyledLink
              href={nextStep.path}
              name={nextStep.label}
              className="rounded-full bg-pinkDK px-12 py-3 text-lg font-semibold text-white sm:text-xl md:text-2xl"
            />
          )
        );
    }
  }

  return (
    <footer
      className={cn(
        'fixed bottom-0 left-1/2 z-50 mx-auto w-full max-w-[1500px] -translate-x-1/2 bg-white px-5 py-2 text-blackDK drop-shadow-sm lg:py-7 2xl:px-0',
        !display && 'hidden',
      )}
    >
      <div className="flex w-full items-center justify-between gap-5">
        {previousStep ? (
          <Link href={previousStep.path} className="text-lg font-semibold underline sm:text-xl md:text-2xl">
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
