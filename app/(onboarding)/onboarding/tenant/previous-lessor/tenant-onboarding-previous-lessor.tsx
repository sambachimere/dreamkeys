"use client";

import { useRouter } from "next/navigation";
import { User, Building2 } from "lucide-react";

import { PreviousLessor } from "@/types/database/tenant-file/previous-lessor";
import { SelectableCard } from "@/components/ui/custom/selectable-card";
import { LucideIconHandshakeFullSize } from "@/components/ui/custom/svgs/svg-icons";
import { PreviousLessorInformationsForm } from "@/components/ui/custom/forms/previous-lessor-informations-form";
import { useTranslation } from "react-i18next";
import { useOnboardingTenantStore } from "@/stores/onboarding/onboarding-tenant-store";
import { useEffect } from "react";

export function TenantOnboardingPreviousLessor() {
  const { t } = useTranslation();
  const router = useRouter();
  const { currentTenantFile, setCurrentTenantFile, nextStep, setIsValidForNextStep } = useOnboardingTenantStore();

  const previousLessor = [
    { id: PreviousLessor.RELATIVE, SVG: User },
    { id: PreviousLessor.AGENCY, SVG: Building2 },
    { id: PreviousLessor.PRIVATE_OWNER, SVG: LucideIconHandshakeFullSize },
  ];

  useEffect(() => {
    function validateStep() {
      if (
        currentTenantFile.previous_lessor_type && //
        currentTenantFile.previous_lessor_fullname &&
        currentTenantFile.previous_lessor_email &&
        currentTenantFile.previous_lessor_phone_number
      ) {
        setIsValidForNextStep(true);
      } else {
        setIsValidForNextStep(false);
      }
    }
    validateStep();
  }, [
    currentTenantFile.previous_lessor_type, //
    currentTenantFile.previous_lessor_fullname,
    currentTenantFile.previous_lessor_email,
    currentTenantFile.previous_lessor_phone_number,
    setIsValidForNextStep,
  ]);

  return (
    <div className="mx-auto flex h-full max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 pb-20 text-blackDK sm:pb-0 lg:gap-10 lg:py-10 lg:pt-20 2xl:px-0">
      <div className="space-y-5 text-center md:space-y-10">
        <h1 className="text-4xl font-semibold lg:text-5xl">Qui était votre précédent bailleur ?</h1>
        <p className="mx-auto max-w-3xl space-y-4 text-lg md:text-xl lg:text-2xl">
          Si vous avez eu un propriétaire précédent, fournir ses coordonnées peut renforcer votre candidature. Nous
          pourrions le contacter pour vérifier votre profil.
        </p>
      </div>

      <div className="flex flex-col space-y-5 lg:space-y-10">
        <button
          onClick={() => {
            setCurrentTenantFile({
              ...currentTenantFile,
              previous_lessor_type: null,
            });
            router.push(nextStep.path);
          }}
          className="mx-auto inline-block text-lg text-pinkDK underline md:text-xl"
        >
          Je n'ai pas eu de bailleurs précédent. Passer cette étape.
        </button>

        <div className="grid w-full max-w-[1000px] gap-5 sm:grid-cols-3 sm:gap-10">
          {previousLessor.map(({ id, SVG }) => (
            <SelectableCard
              key={id}
              onClick={() =>
                setCurrentTenantFile({
                  ...currentTenantFile,
                  previous_lessor_type: id,
                })
              }
              name={t(`_PreviousLessor_${id}`)}
              isSelected={currentTenantFile.previous_lessor_type === id}
            >
              <SVG
                color={currentTenantFile.previous_lessor_type === id ? "#222222" : "#636373"}
                width="100%"
                height="100%"
              />
            </SelectableCard>
          ))}
        </div>

        <PreviousLessorInformationsForm />
      </div>
    </div>
  );
}
