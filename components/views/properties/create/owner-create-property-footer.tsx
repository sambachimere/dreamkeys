"use client";

import { Button } from "@/components/ui/button";
import { ContactModal } from "@/components/ui/custom/modals/contact-modal";
// TODO?: rename and move in a more general folder
import { OwnerCreatePropertyMandateModal } from "@/components/views/properties/create/mandate/owner-create-property-mandate-modal";
import { cn } from "@/lib/utils";
import { useOwnerCreatePropertyStore } from "@/stores/properties/create-properties-store";
import { PropertyStates } from "@/types/database/owner-onboarding/property-states";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { OwnerCreatePropertyStepper } from "./owner-create-property-stepper";
import { DreamKeysOffers } from "@/types/database/dreamkeys-services-types";

export type OwnerCreatePropertyFooterProps = {};
export function OwnerCreatePropertyFooter({}: OwnerCreatePropertyFooterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const {
    currentStep, //
    nextStep, //
    previousStep, //
    ownerCreatePropertyFlattenSteps,
    currentDreamkeysOfferTab,
    setCurrentDreamkeysOfferTab,
    setNextStep,
    setPreviousStep,
  } = useOwnerCreatePropertyStore();

  const [showMandateModal, setShowMandateModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);

  useEffect(() => {
    const _currentFlatStepIndex = ownerCreatePropertyFlattenSteps.findIndex((step) => step.path === currentStep.path);

    console.log("[OwnerCreatePropertyFooter] ownerCreatePropertyFlattenSteps: ", ownerCreatePropertyFlattenSteps);

    setNextStep(ownerCreatePropertyFlattenSteps[_currentFlatStepIndex + 1]);
    setPreviousStep(ownerCreatePropertyFlattenSteps[_currentFlatStepIndex - 1]);
  }, [currentStep, ownerCreatePropertyFlattenSteps]);

  function handleBack() {
    if (previousStep) {
      router.push(previousStep.path);
    }
  }

  function handleContinue() {
    // saveOwnerCreatePropertyData();

    if (nextStep) {
      router.push(nextStep.path);
    }
  }

  function _RenderBackButton() {
    switch (pathname) {
      // /project
      case "/user/owner/properties/create/project/step-2":
        if (currentDreamkeysOfferTab === DreamKeysOffers.RENTAL_MANAGEMENT) {
          return (
            <div className="left max-w-[30%]">
              <button
                className="text-base font-bold text-black underline underline-offset-2 hover:text-pinkDK sm:text-xl"
                onClick={() => setCurrentDreamkeysOfferTab(DreamKeysOffers.RENTAL_ONLY)}
              >
                Retour
              </button>
            </div>
          );
        }

      default:
        return (
          <div className="left max-w-[30%]">
            <button
              className="text-base font-bold text-black underline underline-offset-2 hover:text-pinkDK sm:text-xl"
              onClick={handleBack}
            >
              Retour
            </button>
          </div>
        );
    }
  }

  function _RenderContinueButton() {
    if (!previousStep) {
      return (
        <div className="left max-w-[30%]">
          <Button
            className="rounded-full bg-pinkDK px-6 text-sm font-bold text-white hover:bg-pinkDK sm:text-lg"
            onClick={handleContinue}
          >
            Commencer
          </Button>
        </div>
      );
    }

    switch (pathname) {
      case "/user/owner/properties/create/mandate/step-2":
        return (
          <div className="right flex min-w-fit flex-col items-center justify-end gap-2 text-white sm:flex-row">
            <Button
              className="min-w-52 text-nowrap rounded-full bg-black px-6 text-sm font-bold hover:bg-black sm:min-w-fit sm:text-lg"
              // disabled={!isValidForNextStep}
              onClick={() => setShowContactModal(true)}
            >
              Contacter un conseiller
            </Button>
            <Button
              className="min-w-52 text-nowrap rounded-full bg-pinkDK px-6 text-sm font-bold hover:bg-pinkDK sm:min-w-fit sm:text-lg"
              // disabled={!isValidForNextStep}
              onClick={() => setShowMandateModal(true)}
            >
              Consulter le mandat
            </Button>
          </div>
        );

      // /project
      case "/user/owner/properties/create/project/step-2":
        if (currentDreamkeysOfferTab === DreamKeysOffers.RENTAL_ONLY) {
          return (
            <div className="right flex w-fit items-center justify-end gap-2 sm:max-w-[30%]">
              <Button
                className="w-fit rounded-full bg-pinkDK px-6 text-sm font-bold hover:bg-pinkDK sm:text-lg"
                onClick={() => setCurrentDreamkeysOfferTab(DreamKeysOffers.RENTAL_MANAGEMENT)}
              >
                Continuer
              </Button>
            </div>
          );
        }

      default:
        return (
          <div className="right flex w-fit items-center justify-end gap-2 sm:max-w-[30%]">
            <Button
              className="w-fit rounded-full bg-pinkDK px-6 text-sm font-bold text-white hover:bg-pinkDK sm:text-lg"
              // disabled={!isValidForNextStep}
              onClick={handleContinue}
            >
              Suivant
            </Button>
          </div>
        );
    }
  }

  return (
    pathname !== ownerCreatePropertyFlattenSteps[ownerCreatePropertyFlattenSteps.length - 1].path && (
      <>
        <OwnerCreatePropertyMandateModal show={showMandateModal} setShow={setShowMandateModal} />

        <footer
          className={cn(
            "onboarding-footer center relative z-30 flex h-fit min-h-fit w-full flex-col items-center justify-between bg-white pb-3 pt-6 sm:pb-5 sm:pt-4",
            "sm:h-onboarding-footer sm:min-h-onboarding-footer",
          )}
        >
          <OwnerCreatePropertyStepper />
          <div className="flex h-fit min-h-fit w-full items-center justify-between px-3 sm:min-h-16 sm:px-8">
            {previousStep && <_RenderBackButton />}
            <div className="middle hidden w-full text-black md:block" />
            {nextStep && <_RenderContinueButton />}
          </div>
          <ContactModal
            openContactModal={showContactModal}
            setOpenContactModal={() => setShowContactModal(!showContactModal)}
          />
        </footer>
      </>
    )
  );
}
