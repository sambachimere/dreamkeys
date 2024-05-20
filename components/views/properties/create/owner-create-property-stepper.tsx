"use client";

import { PropertyManagerTypes } from "@/lib/property-management-transfer-utils";
import { computedStepIndex } from "@/lib/properties/create-properties/create-properties-utils";
import { cn } from "@/lib/utils";
import { useOwnerCreatePropertyStore } from "@/stores/properties/create-properties-store";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

const STEPPER_OFFSET = 10;

export type OwnerCreatePropertyStepperProps = {};
export function OwnerCreatePropertyStepper({}: OwnerCreatePropertyStepperProps) {
  const pathname = usePathname();
  const [
    currentProperty,
    ownerCreatePropertySteps,
    ownerCreatePropertyFlattenSteps,
    setCurrentProperty,
    setCurrentStep,
    setOwnerCreatePropertyStepsWithTransfer,
  ] = useOwnerCreatePropertyStore((state) => [
    state.currentProperty,
    state.ownerCreatePropertySteps,
    state.ownerCreatePropertyFlattenSteps,
    state.setCurrentProperty,
    state.setCurrentStep,
    state.setOwnerCreatePropertyStepsWithTransfer,
  ]);

  const [currentRelativeStepIndex, setCurrentRelativeStepIndex] = useState(0);
  const stepperFraction = useMemo(
    () => (100 - STEPPER_OFFSET * 2) / (ownerCreatePropertySteps.length - 1),
    [ownerCreatePropertyFlattenSteps],
  );

  useEffect(() => {
    console.log("pathname", { pathname, ownerCreatePropertySteps });

    const currentFlatStep = ownerCreatePropertyFlattenSteps.find((step) => step.path === pathname);

    if (!currentFlatStep && currentProperty.property_manager_type !== PropertyManagerTypes.AGENCY) {
      // if not found, set the steps with transfer and re-iterate (useEffect will trigger again due to dependency changes (ownerCreatePropertyFlattenSteps))
      setCurrentProperty({
        ...currentProperty,
        property_manager_type: PropertyManagerTypes.AGENCY,
      });
      setOwnerCreatePropertyStepsWithTransfer();
      return;
    }

    if (!currentFlatStep && currentProperty.property_manager_type === PropertyManagerTypes.AGENCY) {
      return;
    }

    const currentRelativeStepIndex = computedStepIndex(ownerCreatePropertySteps, currentFlatStep) || 0;

    console.log("CHECK", { currentFlatStep, currentRelativeStepIndex });

    setCurrentStep(currentFlatStep || ownerCreatePropertyFlattenSteps[0]);
    setCurrentRelativeStepIndex(currentRelativeStepIndex);
  }, [pathname, ownerCreatePropertyFlattenSteps, ownerCreatePropertySteps]);

  return (
    <div className="onboarding-stepper mb-4 flex h-fit w-full flex-col pt-4 sm:h-20 sm:pt-8">
      <div className="absolute left-0 top-0 flex w-full items-center justify-center pt-1 sm:hidden">
        <p className="text-base font-bold text-black sm:text-lg">
          {ownerCreatePropertySteps[Math.floor(currentRelativeStepIndex)].title}
        </p>
      </div>

      <div className="stepper-line-container relative flex w-full flex-col justify-center ">
        {ownerCreatePropertySteps.map((step, index) => {
          return (
            <div
              key={`step-${index}-${step.title}`}
              className={cn(
                "stepper-item absolute flex h-3 w-3 -translate-x-1/2 flex-col items-center justify-center rounded-full",
                index <= currentRelativeStepIndex ? "bg-slate-800" : "bg-gray-300",
              )}
              style={{ left: `${STEPPER_OFFSET + index * stepperFraction}%` }}
            >
              <p
                className={cn(
                  "hidden w-fit min-w-20 -translate-y-[100%] text-wrap text-center font-bold sm:block",
                  index <= currentRelativeStepIndex ? "text-black" : "text-gray-300",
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
            initial={{ width: "0%" }}
            animate={{ width: `${STEPPER_OFFSET + currentRelativeStepIndex * stepperFraction}%` }}
          ></motion.div>
        </div>
      </div>
    </div>
  );
}
