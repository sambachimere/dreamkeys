"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import { HomeModernIcon, ChevronRightIcon, Cog6ToothIcon } from "@heroicons/react/24/outline";
import { PlusCircleIcon } from "@heroicons/react/24/solid";

import { getUserCurrentApplicationCount } from "@/services/client/application-service";
import { getUserCurrentInterventionCount } from "@/services/client/intervention-service";
import { Profiles } from "@/services/client/profile-service";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import { Compte, Incident, Logement, Parrainage, Virement } from "@/components/UI/LiensRapides";
import { useProfilesStore } from "@/stores/ProfilesStore";
import { displayCurrentOrPreviousMonth, truncateSentence } from "@/lib/utils";
import { getPropertyMediaSrc } from "@/services/client/properties-service";
import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";

import GreenCoins from "@/public/icons/green-coins.png";
import ProprietyCreationInProgress from "@/public/propriety-creation-in-progress.png";
import { PropertyWithManagerCard } from "@/components/UI/properties/property-with-manager-card";
import { OwnerFooterNavigation } from "./owner-footer-navigation";

export function OwnerHomePage({ session, userProfile, currentMonthlyBenefit, currentYearBenefit }) {
  const router = useRouter();
  const [fetchUserProperties, userProperties] = usePropertiesStore((state) => [state.fetchUserProperties, state.userProperties]);

  const [applicationCount, setApplicationCount] = useState(0);
  const [interventionCount, setInterventionCount] = useState(0);

  useEffect(() => {
    if (!session?.user?.id) {
      console.log("No session found");
      return;
    }

    initialLoad();
  }, [session]);

  async function initialLoad() {
    fetchUserProperties({ userId: session?.user.id });
    fetchUserPropertyApplicationCount(session?.user.id);
    fetchUserPropertyInterventionCount(session?.user.id);
  }

  async function fetchUserPropertyApplicationCount(userId: Profiles["Row"]["profile_id"]) {
    const applicationCount = (await getUserCurrentApplicationCount({ userId })) || 0;
    setApplicationCount(applicationCount);
  }

  async function fetchUserPropertyInterventionCount(userId: Profiles["Row"]["profile_id"]) {
    const interventionCount = (await getUserCurrentInterventionCount({ userId })) || 0;
    setInterventionCount(interventionCount);
  }

  return (
    <>
      <div className="m-5 space-y-10 text-blackDK">
        <h1 className="text-4xl font-semibold sm:text-5xl">
          Bonjour <span className="text-pinkDK">{userProfile?.first_name}</span>
        </h1>

        <div className="items-center space-y-20 sm:flex sm:space-x-6 sm:space-y-0">
          <div className="relative w-full space-y-5 rounded-[24px] border-[3px] border-blackDK p-5 text-center sm:w-[343px]">
            <p>Montant viré sur votre compte</p>
            <div className="flex items-center justify-between text-greenDK">
              <Image src={GreenCoins} alt="Green coins icon" className="w-8" />
              {/* <p className="text-4xl font-bold">{currentMonthlyProfit}€</p> */}
              <p className="text-4xl font-semibold text-[#04A357] lg:text-5xl">
                {currentMonthlyBenefit ? currentMonthlyBenefit : 0} €
              </p>
              <div className="w-4" />
            </div>
            <Link
              href="owner/finances"
              className="absolute -bottom-14 left-1/2 flex -translate-x-1/2 items-center justify-between gap-2 rounded-full bg-[#EFEFF2] px-4 py-2 font-semibold text-blackDK"
            >
              <span>Détails</span>
              <PlusCircleIcon className="w-6 text-[#04A357]" />
            </Link>

            {/* TODO: */}
            {/* <p className="text-grayDK">
              Pas d'intervention en {displayCurrentOrPreviousMonth(0)} {getCurrentYear}
            </p> */}
          </div>
          <div className="w-full space-y-5 rounded-[24px] border-[3px] border-blackDK p-5 text-center sm:w-[343px]">
            <p>Total depuis le début de {format(new Date(), "yyyy")}</p>
            <div className="flex items-center justify-between text-greenDK">
              <Image src={GreenCoins} alt="Green coins icon" className="w-8" />
              {/* <p className="text-4xl font-bold">{currentYearProfit}€</p> */}
              <p className="text-4xl font-semibold text-blackDK lg:text-5xl">
                {currentYearBenefit?.annual_benefit ? currentYearBenefit.annual_benefit : 0}€
              </p>
              <div className="w-4" />
            </div>
            {/* TODO: */}
            {/* <p className="text-grayDK">0 jour de vacance locative</p> */}
          </div>
          {/* TODO: */}
          {/* <div className="space-y-5 p-5 rounded-[8px] shadow-[0_10px_20px_#0066511a] w-full sm:w-[343px]">
            <p>Suivi des versements</p>
            <div className="space-y-5">
              <div className="flex items-center justify-between space-x-6">
                <div className="w-full">
                  <div className="w-full flex items-center justify-between">
                    <p className="text-start text-grayDK">{displayCurrentOrPreviousMonth(3)}</p>
                    <p className="text-start text-greenDK">0%</p>
                  </div>
                  <div className="w-full h-2 bg-grayDK/[0.3] rounded-full" />
                </div>
                <div className="w-full">
                  <div className="w-full flex items-center justify-between">
                    <p className="text-start text-grayDK">{displayCurrentOrPreviousMonth(2)}</p>
                    <p className="text-start text-greenDK">0%</p>
                  </div>
                  <div className="w-full h-2 bg-grayDK/[0.3] rounded-full" />
                </div>
              </div>
              <div className="flex items-center justify-between space-x-6">
                <div className="w-full">
                  <div className="w-full flex items-center justify-between">
                    <p className="text-start text-grayDK">{displayCurrentOrPreviousMonth(1)}</p>
                    <p className="text-start text-greenDK">0%</p>
                  </div>
                  <div className="w-full h-2 bg-grayDK/[0.3] rounded-full" />
                </div>
                <div className="w-full">
                  <div className="w-full flex items-center justify-between">
                    <p className="text-start text-grayDK">{displayCurrentOrPreviousMonth(0)}</p>
                    <p className="text-start text-greenDK">0%</p>
                  </div>
                  <div className="w-full h-2 bg-grayDK/[0.3] rounded-full" />
                </div>
              </div>
            </div>
          </div> */}
        </div>

        {/* TODO: to delete if not needed anymore */}
        {/* <div>
          <h3 className="mb-2 text-lg font-semibold">Notifications</h3>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <div className="space-y-2 rounded-[8px] border-l-[5px] border-greenDK p-5 shadow-[0_10px_20px_#0066511a]">
              <div className="flex items-center space-x-3">
                <p className="text-4xl text-greenDK">0</p>
                <p>nouvelle notifications</p>
              </div>
              <div className="flex items-center space-x-2 text-greenDK">
                <ChevronRightIcon className="h-5 w-5 shrink-0 text-greenDK" aria-hidden="true" />
                <p>Anciennes notifications</p>
              </div>
            </div>
            <div className="space-y-2 rounded-[8px] border-l-[5px] border-orangeDK p-5 shadow-[0_10px_20px_#0066511a]">
              <div className="flex items-center space-x-3">
                <p className="text-4xl text-orangeDK">1</p>
                <p>transfert en cours</p>
              </div>
              <div className="flex items-center space-x-2 text-orangeDK">
                <ChevronRightIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <p>Compléter les informations</p>
              </div>
            </div>
          </div>
        </div> */}

        {userProperties.length ? (
          <div className="space-y-2">
            <div className="flex items-center gap-5 overflow-x-scroll border-t pt-10 sm:mt-20">
              {userProperties.map((property) => (
                <>
                  {property.property_medias?.length === 0 || !property.property_medias ? (
                    <Link
                      href={`/user/owner/properties/${property.property_id}`}
                      className="flex h-[298px] min-w-[300px] max-w-[600px] flex-col items-center rounded-[16px] bg-[#EFEFF2] p-5 px-5 text-blackDK 2xl:min-w-[600px] 2xl:flex-row 2xl:p-0 2xl:px-10"
                      key={property.address}
                    >
                      <div className="flex h-2/3 flex-col justify-around gap-2">
                        <p className="text-md font-semibold 2xl:text-lg">Votre logement est en cours de création</p>
                        <p className="2xl:text-md text-sm">{property.address}</p>
                        <p className="2xl:text-md text-sm font-medium text-[#04A357]">
                          {property.surface} m² - {property.rent} €
                        </p>
                      </div>
                      <Image
                        src={ProprietyCreationInProgress}
                        alt="Image logement en cours de création"
                        className="w-40 2xl:w-96"
                      />
                    </Link>
                  ) : (
                    <Link
                      href={`/user/owner/properties/${property.property_id}`}
                      // className="flex w-[288px] flex-col items-center justify-around gap-2 rounded-[8px] border p-3 text-center md:h-[220px]"
                      className="min-w-[300px] md:h-[298px]"
                      key={property.address}
                    >
                      <PropertyWithManagerCard property={property} />
                      {/* <Image
                        src={getPropertyMediaSrc(property.property_medias?.[0] as PropertyMedia)}
                        className="h-[140px] rounded-[8px] object-cover object-center"
                        alt={`Property ${property.address} - cover image`}
                        width={400}
                        height={200}
                      />
                      <div>
                        <p className="font-semibold">{truncateSentence(property.address, 27)}</p>
                        <p>
                          {property.surface} m² - {property.rent} €
                        </p>
                      </div> */}
                    </Link>
                  )}
                </>
              ))}
            </div>
          </div>
        ) : null}

        <div className="border-t pt-10">
          <OwnerFooterNavigation />
          {/* <div className="flex flex-wrap gap-3">
            <Logement onLogementIconClick={() => router.push("/user/owner/properties")} />
            <Virement onVirementIconClick={() => router.push("/user/owner/finances/received-transfers")} />
            <Incident onIncidentIconClick={() => router.push("/user/owner/interventions")} />
            <Parrainage onParrainageIconClick={() => router.push("/user/owner/parrainage")} />
            <Compte onCompteIconClick={() => router.push("/user/owner/edit/account")} />
          </div> */}
        </div>
      </div>
    </>
  );
}
