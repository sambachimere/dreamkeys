"use client";

import { UserIcon, BuildingOfficeIcon } from "@heroicons/react/24/solid";
import { Separator } from "@/components/ui/custom/separator";
import { PhysicalPersonGuarantorForm } from "@/components/views/tenant/forms/physical-person-guarantor-form";
import { CompanyGuarantorForm } from "./company-guarantor-form";
import { GuarantorTypes } from "@/types/database/guarantor/guarantor-types";
import { cn } from "@/lib/utils";
import { INITIAL_GUARANTOR, useOnboardingTenantStore } from "@/stores/onboarding/onboarding-tenant-store";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export function GuarantorInformationsForm({ className }: { className?: string }) {
  const { t } = useTranslation();
  const { currentGuarantors, selectedGuarantorIndex, setSelectedGuarantor } = useOnboardingTenantStore();

  const currentSelectedGuarantor = useMemo(() => {
    return currentGuarantors[selectedGuarantorIndex];
  }, [currentGuarantors, selectedGuarantorIndex, currentGuarantors[selectedGuarantorIndex]]);

  function handleGuarantorTypeChange(guarantorType: GuarantorTypes) {
    setSelectedGuarantor({
      ...INITIAL_GUARANTOR,
      guarantor_type: guarantorType,
    });
  }

  return (
    <div className={cn("grid gap-6", className)}>
      <div className="flex flex-col space-y-2 text-center">
        <h1 className="text-2xl font-semibold tracking-tight ">Je suis une</h1>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div
          onClick={() => handleGuarantorTypeChange(GuarantorTypes.PERSON)}
          className={cn(
            "flex cursor-pointer items-center justify-center gap-4 rounded-[11px] border-[2px] bg-white p-[10px]",
            currentSelectedGuarantor.guarantor_type === GuarantorTypes.PERSON
              ? "border-blackDK font-semibold text-blackDK"
              : "border-[#A8A8A8] text-[#A8A8A8]",
          )}
        >
          <UserIcon
            className={cn(
              "w-7 rounded-full border p-[3px]",
              currentSelectedGuarantor.guarantor_type === GuarantorTypes.PERSON
                ? "border-blackDK"
                : "border-[#A8A8A8]",
            )}
          />
          {t(`_GuarantorTypes_${GuarantorTypes.PERSON}`)}
        </div>
        <div
          onClick={() => handleGuarantorTypeChange(GuarantorTypes.COMPANY)}
          className={cn(
            "flex cursor-pointer items-center justify-center gap-4 rounded-[11px] border-[2px] bg-white p-[10px]",
            currentSelectedGuarantor.guarantor_type === GuarantorTypes.COMPANY
              ? "border-blackDK font-semibold text-blackDK"
              : "border-[#A8A8A8] text-[#A8A8A8]",
          )}
        >
          <BuildingOfficeIcon
            className={cn(
              "w-7 rounded-full border p-[3px]",
              currentSelectedGuarantor.guarantor_type === GuarantorTypes.COMPANY
                ? "border-blackDK"
                : "border-[#A8A8A8]",
            )}
          />
          {t(`_GuarantorTypes_${GuarantorTypes.COMPANY}`)}
        </div>
      </div>

      <div className="py-2">
        <Separator />
      </div>

      {currentSelectedGuarantor.guarantor_type === GuarantorTypes.PERSON ? (
        <PhysicalPersonGuarantorForm />
      ) : (
        <CompanyGuarantorForm />
      )}
    </div>
  );
}
