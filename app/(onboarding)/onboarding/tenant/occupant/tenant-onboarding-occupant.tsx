"use client";

import Image from "next/image";
import { User } from "lucide-react";
import { UsersIcon } from "@heroicons/react/24/outline";
import { RentalCompositions } from "@/types/database/tenant-file/rental-compositions";
import FamilyIcon from "@/public/icons/family.webp";
import { SelectableCard } from "@/components/ui/custom/selectable-card";
import { useTranslation } from "react-i18next";
import { useOnboardingTenantStore } from "@/stores/onboarding/onboarding-tenant-store";
import { useEffect } from "react";

export function TenantOnboardingOccupant() {
  const { t } = useTranslation();
  const { currentTenantFile, setCurrentTenantFile, setIsValidForNextStep } = useOnboardingTenantStore();

  const occupant = [
    { id: RentalCompositions.SINGLE_TENANT, SVG: User },
    { id: RentalCompositions.CHILDLESS_COUPLE, SVG: UsersIcon },
    {
      id: RentalCompositions.FAMILY,
      SVG: <Image src={FamilyIcon} alt="family" />,
    },
    { id: RentalCompositions.APARTMENT_SHARING, SVG: User },
  ];

  useEffect(() => {
    function validateStep() {
      if (currentTenantFile.rental_composition) {
        setIsValidForNextStep(true);
      } else {
        setIsValidForNextStep(false);
      }
    }
    validateStep();
  }, [currentTenantFile.rental_composition, setIsValidForNextStep]);

  return (
    <div className="mx-auto flex h-full max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 pb-20 text-blackDK sm:pb-0 lg:gap-10 lg:py-10 2xl:px-0">
      <div className="space-y-5 text-center md:space-y-10">
        <h1 className="text-4xl font-semibold lg:text-5xl">Qui occupera le logement ?</h1>
      </div>

      <div className="mt-5 grid w-full max-w-[1200px] gap-5 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4">
        {occupant.map(({ id, SVG }: { id: string; SVG: any }) => (
          <SelectableCard
            key={id}
            onClick={() =>
              setCurrentTenantFile({
                ...currentTenantFile,
                rental_composition: id,
              })
            }
            name={t(`_RentalCompositions_${id}`)}
            isSelected={currentTenantFile.rental_composition === id}
          >
            {id === RentalCompositions.FAMILY ? (
              <Image src={FamilyIcon} alt="family" className="w-full" />
            ) : (
              <SVG
                color={currentTenantFile.rental_composition === id ? "#222222" : "#636373"}
                width="100%"
                height="100%"
              />
            )}
          </SelectableCard>
        ))}
      </div>
    </div>
  );
}
