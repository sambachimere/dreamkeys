"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { OnboardingTenantStepper } from "@/components/views/onboarding/tenant/onboarding-tenant-stepper";
import { cn } from "@/lib/utils";
import { useOnboardingTenantStore } from "@/stores/onboarding/onboarding-tenant-store";
import toast from "react-hot-toast";

export type OnboardingTenantFooterProps = {};
export function OnboardingTenantFooter({}: OnboardingTenantFooterProps) {
  const router = useRouter();
  const pathname = usePathname();
  const {
    currentStep, //
    nextStep,
    previousStep,
    onboardingTenantFlattenSteps,
    isValidForNextStep,
    showTenantList,
    showGuarantorList,
    setShowTenantList,
    setShowGuarantorList,
    setNextStep,
    setPreviousStep,
    saveOnboardingData,
    createTenantFileFromOnboardingData,
  } = useOnboardingTenantStore();

  useEffect(() => {
    const _currentFlatStepIndex = onboardingTenantFlattenSteps.findIndex((step) => step.path === currentStep.path);

    setNextStep(onboardingTenantFlattenSteps[_currentFlatStepIndex + 1]);
    setPreviousStep(onboardingTenantFlattenSteps[_currentFlatStepIndex - 1]);

    console.log("onboardingTenantFlattenSteps", {
      onboardingTenantFlattenSteps,
      currentStep,
      nextStep,
      previousStep,
    });
  }, [currentStep, onboardingTenantFlattenSteps]);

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

  async function handleFinish() {
    console.log("finish");
    try {
      await createTenantFileFromOnboardingData();
      toast.success("Le dossier locataire a bien été créé.");

      setTimeout(() => {
        window.location.href = "/user";
      }, 500);
    } catch (error) {
      console.error(error);
      toast.error("Une erreur est survenue lors de la création du dossier locataire.\nVeuillez réessayer plus tard.");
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

      default:
        null;
    }
  }

  function _RenderBackButton() {
    switch (pathname) {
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
            disabled={!isValidForNextStep}
            onClick={handleContinue}
          >
            Commencer
          </Button>
        </div>
      );
    }

    console.log("showTenantList", showTenantList, pathname);

    switch (pathname) {
      case "/onboarding/tenant/tenants-informations":
        if (!showTenantList) {
          return (
            <div className="right flex w-fit items-center justify-end gap-2 sm:max-w-[30%]">
              <Button
                className="w-fit rounded-full bg-pinkDK px-6 text-sm font-bold text-white hover:bg-pinkDK sm:text-lg"
                disabled={!isValidForNextStep}
                onClick={() => setShowTenantList(true)}
              >
                Suivant
              </Button>
            </div>
          );
        }

        return (
          <div className="right flex w-fit items-center justify-end gap-2 sm:max-w-[30%]">
            <Button
              className="w-fit rounded-full bg-pinkDK px-6 text-sm font-bold text-white hover:bg-pinkDK sm:text-lg"
              disabled={!isValidForNextStep}
              onClick={handleContinue}
            >
              Suivant
            </Button>
          </div>
        );

      case "/onboarding/tenant/guarantors-informations":
        if (!showGuarantorList) {
          return (
            <div className="right flex w-fit items-center justify-end gap-2 sm:max-w-[30%]">
              <Button
                className="w-fit rounded-full bg-pinkDK px-6 text-sm font-bold text-white hover:bg-pinkDK sm:text-lg"
                disabled={!isValidForNextStep}
                onClick={() => setShowGuarantorList(true)}
              >
                Suivant
              </Button>
            </div>
          );
        }

        return (
          <div className="right flex w-fit items-center justify-end gap-2 sm:max-w-[30%]">
            <Button
              className="rounded-xl bg-gradient-to-r from-pinkDK to-[#BB4274] px-12 py-6 text-lg font-semibold text-white	sm:text-xl md:text-2xl"
              disabled={!isValidForNextStep}
              onClick={handleFinish}
            >
              Terminer
            </Button>
          </div>
        );

      default:
        return (
          <div className="right flex w-fit items-center justify-end gap-2 sm:max-w-[30%]">
            <Button
              className="w-fit rounded-full bg-pinkDK px-6 text-sm font-bold text-white hover:bg-pinkDK sm:text-lg"
              disabled={!isValidForNextStep}
              onClick={handleContinue}
            >
              Suivant
            </Button>
          </div>
        );
    }
  }

  return (
    <>
      <footer
        className={cn(
          "onboarding-footer center relative z-30 flex h-fit min-h-fit w-full flex-col items-center justify-between bg-white pb-3 pt-6 sm:pb-5 sm:pt-4",
          "sm:h-onboarding-footer sm:min-h-onboarding-footer",
        )}
      >
        <OnboardingTenantStepper />

        <div className="flex h-fit min-h-fit w-full items-center justify-between px-3 sm:min-h-16 sm:px-8">
          {previousStep && <_RenderBackButton />}
          <div className="middle hidden w-full text-black md:block">
            <_RenderMessage />
          </div>
          <_RenderContinueButton />
        </div>
      </footer>
    </>
  );
}
