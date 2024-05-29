"use client";

import Image from "next/image";
import { UserCircleIcon } from "@heroicons/react/24/outline";
import { HomeIcon } from "@heroicons/react/24/solid";
import { MapPinIcon } from "@heroicons/react/24/solid";

import Summary from "@/public/images/standing-woman.webp";
import { useTranslation } from "react-i18next";
import { PropertyStates } from "@/types/database/owner-onboarding/property-states";
import { cn } from "@/lib/utils";
import { useEffect } from "react";
import { PropertyManagerTypes } from "@/lib/property-management-transfer-utils";
import { getPropertyTAnnotation } from "@/lib/properties/properties-utils";
import { Mandates } from "@/services/client/mandate-service";
import { useOwnerCreatePropertyStore } from "@/stores/properties/create-properties-store";

export function OwnerOnboardingMandateStepTwo() {
  const { t } = useTranslation();
  const { currentMandate, currentProfile, currentProperty, setIsValidForNextStep } = useOwnerCreatePropertyStore();

  useEffect(() => {
    setIsValidForNextStep(true);
  }, []);

  return (
    <div className="mx-auto flex h-full max-w-6xl flex-col items-center justify-start space-y-10 px-5 text-blackDK sm:justify-center sm:py-20 lg:items-start 2xl:px-0">
      <h1 className="text-center text-3xl font-semibold md:text-4xl lg:text-5xl">Assurez-vous que tout est correct.</h1>

      <div className="flex w-full flex-col items-center justify-between gap-5 lg:flex-row lg:gap-10">
        <div className="space-y-6 sm:space-y-10">
          <div className="flex items-center gap-4">
            <UserCircleIcon className="w-12 text-blackDK lg:w-14" />
            <div className="">
              {currentProperty.property_manager_type === PropertyManagerTypes.AGENCY ? (
                <>
                  <p className="text-lg font-semibold lg:text-xl">Nom de l'agence</p>
                  <p className="text-xl lg:text-2xl">{`${currentProperty.agency_name}`}</p>
                </>
              ) : (
                <>
                  <p className="text-lg font-semibold lg:text-xl">Nom et prénom</p>
                  <p className="text-xl lg:text-2xl">{`${currentProfile.first_name} ${currentProfile.last_name}`}</p>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-col space-y-1">
            <div className="flex items-center gap-4">
              <HomeIcon className="w-12 text-blackDK lg:w-14" />

              <div className="space-y-1">
                <p className="text-lg font-semibold lg:text-xl">Désignation des biens</p>
                <p className="text-xl lg:text-2xl">{currentProperty.address}</p>
                <div className="hidden items-center gap-2 text-center text-base font-semibold sm:flex lg:text-xl">
                  <p className="w-fit rounded-md bg-[#FFCF00] px-2 py-1">{currentProperty.surface || "N/A"} M2</p>
                  <p className="w-fit rounded-md bg-[#FA8388] px-2 py-1">
                    {getPropertyTAnnotation(currentProperty.room_count)}
                  </p>
                  <p className="w-fit rounded-md bg-[#83DDA4] px-2 py-1">
                    {currentProperty.furnished === PropertyStates.UNKNOWN
                      ? t(PropertyStates.NOT_FURNISHED)
                      : t(currentProperty.furnished)}
                  </p>
                  <p className="w-fit rounded-md bg-blackDK px-2 py-1 text-white">{currentProperty.rent}€ cc</p>
                </div>
              </div>
            </div>

            <div className="flex h-full items-center gap-2 text-center text-sm font-semibold sm:hidden sm:text-lg lg:text-xl">
              <p className="h-full w-fit rounded-md bg-[#FFCF00] px-2 py-1">{currentProperty.surface || "N/A"} M2</p>
              <p className="h-full w-fit rounded-md bg-[#FA8388] px-2 py-1">
                {getPropertyTAnnotation(currentProperty.room_count)}
              </p>
              <p className="h-full w-fit rounded-md bg-[#83DDA4] px-2 py-1">
                {currentProperty.furnished === PropertyStates.UNKNOWN
                  ? t(PropertyStates.NOT_FURNISHED)
                  : t(currentProperty.furnished)}
              </p>
              <p className="w-fit rounded-md bg-blackDK px-2 py-1 text-white">{currentProperty.rent}€ cc</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <MapPinIcon className="w-12 text-blackDK lg:w-14" />

            <div className="space-y-1">
              <p className="text-lg font-semibold lg:text-xl">Votre adresse résidentielle</p>
              <p className="text-xl lg:text-2xl">{currentProfile.postal_address}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="m-1.5 rounded-full border-[12px] border-blackDK bg-white p-2 lg:h-8 lg:w-8 lg:border-[14px]" />
            <div className="space-y-1">
              <p className="text-lg font-semibold lg:text-xl">Offre choisie</p>
              <MandatesChosenServices mandate={currentMandate} />
            </div>
          </div>
        </div>

        <Image
          src={Summary}
          alt="Home illustration - Onboarding owner - step 1"
          className="hidden w-72 sm:block lg:w-96"
        />
      </div>
    </div>
  );
}

export type MandatesChosenServicesProps = {
  mandate: Mandates["Insert"];
};
export function MandatesChosenServices({ mandate }: MandatesChosenServicesProps) {
  function _RenderChosenRentalOffer() {
    switch (mandate.rental_offer) {
      case "STANDARD":
        return <Service text="Recherche locataire" />;
      case "PREMIUM":
        return <Service text="Recherche locataire" premium />;
      default:
        return null;
    }
  }

  function _RenderChosenManagementOffer() {
    switch (mandate.management_offer) {
      case "STANDARD":
        return <Service text="Gestion locative" />;
      case "PREMIUM":
        return <Service text="Gestion locative" premium />;
      default:
        return null;
    }
  }

  return (
    <div className="mandates-chosen-services flex flex-col gap-2">
      <_RenderChosenRentalOffer />
      <_RenderChosenManagementOffer />
    </div>
  );
}

function Service({ premium = false, classNames, text }: { premium?: boolean; classNames?: string; text }) {
  return (
    <div className={cn("flex items-center gap-2", classNames)}>
      {premium ? (
        <p className="w-[75px] min-w-[75px] rounded-lg bg-[#04A357] px-2 py-1 text-center text-sm font-normal text-white md:text-sm">
          Premium
        </p>
      ) : (
        <p className="w-[75px] min-w-[75px] rounded-lg bg-black px-2 py-1 text-center text-sm font-normal text-white md:text-sm">
          Standard
        </p>
      )}
      <p className="text-lg lg:text-2xl">{text}</p>
    </div>
  );
}
