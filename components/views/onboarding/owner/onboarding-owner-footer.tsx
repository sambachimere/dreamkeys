"use client";

import { Button } from "@/components/ui/button";
import { ContactModal } from "@/components/ui/custom/modals/contact-modal";
import { OnboardingMandateModal } from "@/components/views/onboarding/owner/mandate/onboarding-mandate-modal";
import { OnboardingOwnerStepper } from "@/components/views/onboarding/owner/onboarding-owner-stepper";
import { cn } from "@/lib/utils";
import { useOnboardingOwnerStore } from "@/stores/onboarding/onboarding-owner-store";
import { DreamKeysOffers } from "@/types/database/dreamkeys-services-types";
import { PropertyStates } from "@/types/database/owner-onboarding/property-states";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export type OnboardingOwnerFooterProps = {};
export function OnboardingOwnerFooter({}: OnboardingOwnerFooterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const {
    currentStep, //
    nextStep, //
    previousStep, //
    onboardingOwnerFlattenSteps,
    isValidForNextStep,
    currentProperty,
    currentDreamkeysOfferTab,
    saveOnboardingData,
    setNextStep,
    setPreviousStep,
    setCurrentDreamkeysOfferTab,
  } = useOnboardingOwnerStore();

  const [showMandateModal, setShowMandateModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);

  useEffect(() => {
    const _currentFlatStepIndex = onboardingOwnerFlattenSteps.findIndex((step) => step.path === currentStep.path);

    setNextStep(onboardingOwnerFlattenSteps[_currentFlatStepIndex + 1]);
    setPreviousStep(onboardingOwnerFlattenSteps[_currentFlatStepIndex - 1]);
  }, [currentStep, onboardingOwnerFlattenSteps]);

  function handleBack() {
    if (previousStep) {
      router.push(previousStep.path);
    }
  }

  function handleContinue() {
    saveOnboardingData();

    if (nextStep) {
      router.push(nextStep.path);
    }
  }

  function _RenderMessage() {
    if (!currentStep) {
      return null;
    }

    switch (currentStep.path) {
      case "/onboarding/owner":
        return (
          <p className="text-center text-lg font-bold">Bienvenue sur Dreamkeys, votre nouvel espace propriétaire.</p>
        );
      // /your-property
      case "/onboarding/owner/your-property/step-1":
        // TODO Add actual number of properties rented in currentProperty area
        return (
          <p className="text-center text-lg">
            <span className="font-bold">Bonne nouvelle:</span> Sur 11 biens loués dans cette zone, nous avons reçu 297
            candidatures
          </p>
        );
      case "/onboarding/owner/your-property/step-2":
        return (
          <p className="text-center text-lg">
            <span className="font-bold">
              {currentProperty.furnished === PropertyStates.FURNISHED ? "Bonne nouvelle : " : "Conseil : "}
            </span>
            Louez meublé et percevez un loyer plus élevé.
          </p>
        );

      // /project
      case "/onboarding/owner/project/step-2":
        return (
          <p className="text-center text-lg">
            <span className="font-bold">Bonne nouvelle:</span> Tous nos frais sont déductibles des impôts.
          </p>
        );

      default:
        null;
    }
  }

  function _RenderBackButton() {
    switch (pathname) {
      // /project
      case "/onboarding/owner/project/step-2":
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
            className="rounded-full bg-pinkDK px-6 text-sm font-bold hover:bg-pinkDK sm:text-lg"
            onClick={handleContinue}
          >
            Commencer
          </Button>
        </div>
      );
    }

    switch (pathname) {
      case "/onboarding/owner/mandate/step-2":
        return (
          <div className="right flex min-w-fit flex-col items-center justify-end gap-2 text-white sm:flex-row">
            <Button
              className="min-w-52 text-nowrap rounded-full bg-black px-6 text-sm font-bold hover:bg-black sm:min-w-fit sm:text-lg"
              disabled={!isValidForNextStep}
              onClick={() => setShowContactModal(true)}
            >
              Contacter un conseiller
            </Button>
            <Button
              className="min-w-52 text-nowrap rounded-full bg-pinkDK px-6 text-sm font-bold hover:bg-pinkDK sm:min-w-fit sm:text-lg"
              disabled={!isValidForNextStep}
              onClick={() => setShowMandateModal(true)}
            >
              Consulter le mandat
            </Button>
          </div>
        );

      // /project
      case "/onboarding/owner/project/step-2":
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
              className="w-fit rounded-full bg-pinkDK px-6 text-sm font-bold hover:bg-pinkDK sm:text-lg"
              disabled={!isValidForNextStep}
              onClick={handleContinue}
            >
              Continuer
            </Button>
          </div>
        );
    }
  }

  return (
    pathname !== onboardingOwnerFlattenSteps[onboardingOwnerFlattenSteps.length - 1].path && (
      <>
        <OnboardingMandateModal show={showMandateModal} setShow={setShowMandateModal} />

        <footer
          className={cn(
            "onboarding-footer center relative z-30 flex h-fit min-h-fit w-full flex-col items-center justify-between bg-white pb-3 pt-6 sm:pb-5 sm:pt-4",
            "sm:h-onboarding-footer sm:min-h-onboarding-footer",
          )}
        >
          <OnboardingOwnerStepper />

          <div className="flex h-fit min-h-fit w-full items-center justify-between px-3 sm:min-h-16 sm:px-8">
            {previousStep && <_RenderBackButton />}
            <div className="middle hidden w-full text-black md:block">
              <_RenderMessage />
            </div>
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
