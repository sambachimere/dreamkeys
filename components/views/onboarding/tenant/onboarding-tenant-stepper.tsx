'use client';

import { computedStepIndex } from '@/lib/onboarding/onboarding-utils';
import { cn } from '@/lib/utils';
import { useOnboardingTenantStore } from '@/stores/onboarding/onboarding-tenant-store';
import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';

const STEPPER_OFFSET = 10;

export type OnboardingTenantStepperProps = {};
export function OnboardingTenantStepper({}: OnboardingTenantStepperProps) {
  const pathname = usePathname();
  const [onboardingOwnerSteps, onboardingOwnerFlattenSteps, setCurrentStep] = useOnboardingTenantStore((state) => [
    state.onboardingTenantSteps,
    state.onboardingTenantFlattenSteps,
    state.setCurrentStep,
  ]);

  const [currentRelativeStepIndex, setCurrentRelativeStepIndex] = useState(0);
  const stepperFraction = useMemo(
    () => (100 - STEPPER_OFFSET * 2) / (onboardingOwnerSteps.length - 1),
    [onboardingOwnerFlattenSteps],
  );

  useEffect(() => {
    console.log('pathname', { pathname, onboardingOwnerSteps });

    const currentFlatStep = onboardingOwnerFlattenSteps.find((step) => step.path === pathname);

    // if (!currentFlatStep && currentProperty.property_manager_type !== PropertyManagerTypes.AGENCY) {
    //   // if not found, set the steps with transfer and re-iterate (useEffect will trigger again due to dependency changes (onboardingOwnerFlattenSteps))
    //   setCurrentProperty({
    //     ...currentProperty,
    //     property_manager_type: PropertyManagerTypes.AGENCY,
    //   });
    //   setOnboardingOwnerStepsWithTransfer();
    //   return;
    // }

    // if (!currentFlatStep && currentProperty.property_manager_type === PropertyManagerTypes.AGENCY) {
    //   return;
    // }

    const currentRelativeStepIndex = computedStepIndex(onboardingOwnerSteps, currentFlatStep) || 0;

    // console.log('CHECK', { currentFlatStep, currentRelativeStepIndex });

    setCurrentStep(currentFlatStep || onboardingOwnerFlattenSteps[0]);
    setCurrentRelativeStepIndex(currentRelativeStepIndex);
  }, [pathname, onboardingOwnerFlattenSteps, onboardingOwnerSteps]);

  return (
    <div className="onboarding-stepper mb-4 flex h-fit w-full flex-col pt-4 sm:h-20 sm:pt-8">
      <div className="absolute left-0 top-0 flex w-full items-center justify-center pt-1 sm:hidden">
        <p className="text-base font-bold text-black sm:text-lg">
          {onboardingOwnerSteps[Math.floor(currentRelativeStepIndex)]?.title}
        </p>
      </div>

      <div className="stepper-line-container relative flex w-full flex-col justify-center ">
        {onboardingOwnerSteps.map((step, index) => {
          return (
            <div
              key={`step-${index}-${step.title}`}
              className={cn(
                'stepper-item absolute flex h-3 w-3 -translate-x-1/2 flex-col items-center justify-center rounded-full',
                index <= currentRelativeStepIndex ? 'bg-slate-800' : 'bg-gray-300',
              )}
              style={{ left: `${STEPPER_OFFSET + index * stepperFraction}%` }}
            >
              <p
                className={cn(
                  'hidden w-fit sm:min-w-48 -translate-y-[100%] text-nowrap text-center font-bold sm:block',
                  index <= currentRelativeStepIndex ? 'text-black' : 'text-gray-300',
                )}
              >
                {step.title}
              </p>
            </div>
          );
        })}

        <div className="stepper-line-wrapper h-1 w-full bg-gray-300">
          <motion.div
            className="stepper-line h-full bg-slate-800"
            initial={{ width: '0%' }}
            animate={{ width: `${STEPPER_OFFSET + currentRelativeStepIndex * stepperFraction}%` }}
          ></motion.div>
        </div>
      </div>
    </div>
  );
}
