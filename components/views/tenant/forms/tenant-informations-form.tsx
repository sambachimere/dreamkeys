"use client";

import { UserIcon, BuildingOfficeIcon } from "@heroicons/react/24/solid";
import { Separator } from "@/components/ui/custom/separator";
import { PhysicalPersonTenantForm } from "@/components/views/tenant/forms/physical-person-tenant-form";
import { CompanyTenantForm } from "./company-tenant-form";
import { TenantTypes } from "@/types/database/tenant/tenant-types";
import { cn } from "@/lib/utils";
import { INITIAL_TENANT, useOnboardingTenantStore } from "@/stores/onboarding/onboarding-tenant-store";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export function TenantInformationsForm({ className }: { className?: string }) {
  const { t } = useTranslation();
  const { currentTenants, selectedTenantIndex, setSelectedTenant } = useOnboardingTenantStore();

  const currentSelectedTenant = useMemo(() => {
    return currentTenants[selectedTenantIndex];
  }, [currentTenants, selectedTenantIndex, currentTenants[selectedTenantIndex]]);

  function handleTenantTypeChange(tenantType: TenantTypes) {
    setSelectedTenant({
      ...INITIAL_TENANT,
      tenant_type: tenantType,
    });
  }

  return (
    <div className={cn("grid gap-6", className)}>
      <div className="flex flex-col space-y-2 text-center">
        <h1 className="text-2xl font-semibold tracking-tight ">Je suis une</h1>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div
          onClick={() => handleTenantTypeChange(TenantTypes.PERSON)}
          className={cn(
            "flex cursor-pointer items-center justify-center gap-4 rounded-[11px] border-[2px] bg-white p-[10px]",
            currentSelectedTenant.tenant_type === TenantTypes.PERSON
              ? "border-blackDK font-semibold text-blackDK"
              : "border-[#A8A8A8] text-[#A8A8A8]",
          )}
        >
          <UserIcon
            className={cn(
              "w-7 rounded-full border p-[3px]",
              currentSelectedTenant.tenant_type === TenantTypes.PERSON ? "border-blackDK" : "border-[#A8A8A8]",
            )}
          />
          {t(`_TenantTypes_${TenantTypes.PERSON}`)}
        </div>
        <div
          onClick={() => handleTenantTypeChange(TenantTypes.COMPANY)}
          className={cn(
            "flex cursor-pointer items-center justify-center gap-4 rounded-[11px] border-[2px] bg-white p-[10px]",
            currentSelectedTenant.tenant_type === TenantTypes.COMPANY
              ? "border-blackDK font-semibold text-blackDK"
              : "border-[#A8A8A8] text-[#A8A8A8]",
          )}
        >
          <BuildingOfficeIcon
            className={cn(
              "w-7 rounded-full border p-[3px]",
              currentSelectedTenant.tenant_type === TenantTypes.COMPANY ? "border-blackDK" : "border-[#A8A8A8]",
            )}
          />
          {t(`_TenantTypes_${TenantTypes.COMPANY}`)}
        </div>
      </div>

      <div className="py-2">
        <Separator />
      </div>

      {currentSelectedTenant.tenant_type === TenantTypes.PERSON ? <PhysicalPersonTenantForm /> : <CompanyTenantForm />}
    </div>
  );
}
