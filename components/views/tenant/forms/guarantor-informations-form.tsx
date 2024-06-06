"use client";

import { UserIcon, BuildingOfficeIcon, KeyIcon, NoSymbolIcon } from "@heroicons/react/24/solid";
import { Separator } from "@/components/ui/custom/separator";
import { PhysicalPersonGuarantorForm } from "@/components/views/tenant/forms/physical-person-guarantor-form";
import { CompanyGuarantorForm } from "./company-guarantor-form";
import { GuarantorTypes } from "@/types/database/guarantor/guarantor-types";
import { cn } from "@/lib/utils";
import { INITIAL_GUARANTOR, useOnboardingTenantStore } from "@/stores/onboarding/onboarding-tenant-store";
import { useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { SelectableCard } from "@/components/ui/custom/selectable-card";
import { ThirdPartyGuarantorForm } from "./third-party-guarantor-form";

const guarantors = [
  { name: GuarantorTypes.PERSON, SVG: UserIcon },
  { name: GuarantorTypes.COMPANY, SVG: BuildingOfficeIcon },
  { name: GuarantorTypes.PRIVATE, SVG: KeyIcon },
  { name: GuarantorTypes.NO_GUARANTOR, SVG: NoSymbolIcon },
];

export function GuarantorInformationsForm({ className }: { className?: string }) {
  const { t } = useTranslation();
  const { currentGuarantors, selectedGuarantorIndex, setSelectedGuarantor, setIsValidForNextStep } =
    useOnboardingTenantStore();

  const currentSelectedGuarantor = useMemo(() => {
    return currentGuarantors[selectedGuarantorIndex];
  }, [currentGuarantors, selectedGuarantorIndex, currentGuarantors[selectedGuarantorIndex]]);

  useEffect(() => {
    const noGuarantor = currentSelectedGuarantor.guarantor_type === GuarantorTypes.NO_GUARANTOR;
    if (noGuarantor) {
      setIsValidForNextStep(true);
    }
  }, [currentSelectedGuarantor]);

  function handleGuarantorTypeChange(guarantorType: GuarantorTypes) {
    setSelectedGuarantor({
      ...currentSelectedGuarantor,
      guarantor_type: guarantorType,
    });
  }

  function guarantorFormToDisplay() {
    switch (currentSelectedGuarantor.guarantor_type) {
      case GuarantorTypes.PERSON:
        return <PhysicalPersonGuarantorForm />;
      case GuarantorTypes.COMPANY:
        return <CompanyGuarantorForm />;
      case GuarantorTypes.PRIVATE:
        return <ThirdPartyGuarantorForm />;
      case GuarantorTypes.NO_GUARANTOR:
        return (
          <div className="text-center text-lg">
            <p>Les profils avec garants sont très souvent étudiés en priorité.</p>
            <p className="font-semibold">Êtes-vous sûr de ne pas vouloir ajouter un garant ?</p>
          </div>
        );
      default:
        <PhysicalPersonGuarantorForm />;
    }
  }

  return (
    <>
      <div className="my-5 grid w-full gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:gap-10">
        {guarantors.map(({ name, SVG }) => (
          <SelectableCard
            key={name}
            onClick={() => handleGuarantorTypeChange(name)}
            name={t(`_GuarantorTypes_${name}`)}
            isSelected={currentSelectedGuarantor.guarantor_type === name}
          >
            <SVG
              color={currentSelectedGuarantor.guarantor_type === name ? "#222222" : "#636373"}
              width="75%"
              height="75%"
            />
          </SelectableCard>
        ))}
      </div>
      <div
        className={cn(
          "w-full rounded-[24px] bg-[#F7F7F7] p-6 sm:p-10",
          currentSelectedGuarantor.guarantor_type === GuarantorTypes.NO_GUARANTOR && "bg-[#FFF0F5]",
        )}
      >
        <div className="mx-auto max-w-3xl">
          <div className={cn("grid gap-6", className)}>{guarantorFormToDisplay()}</div>
        </div>
      </div>
    </>
  );
}
