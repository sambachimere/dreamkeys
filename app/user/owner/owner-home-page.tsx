"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import { HomeModernIcon, ChevronRightIcon, Cog6ToothIcon } from "@heroicons/react/24/outline";

import { getUserCurrentApplicationCount } from "@/services/client/application-service";
import { getUserCurrentInterventionCount } from "@/services/client/intervention-service";
import { Profiles } from "@/services/client/profile-service";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import { Compte, Incident, Logement, Parrainage, Virement } from "@/components/UI/LiensRapides";
import { useProfilesStore } from "@/stores/ProfilesStore";
import { displayCurrentOrPreviousMonth, truncateSentence } from "@/lib/utils";
import { getPropertyMediaSrc } from "@/services/client/properties-service";
import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";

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
      <div className="m-5 space-y-10">
        <h1 className="text-4xl sm:text-5xl font-semibold">Bonjour {userProfile?.first_name}</h1>

        <div className="sm:flex items-center space-y-6 sm:space-y-0 sm:space-x-6">
          <div className="space-y-5 p-5 rounded-[8px] shadow-[0_10px_20px_#0066511a] w-full sm:w-[343px]">
            <p>Montant viré sur votre compte ce mois-ci</p>
            <div className="text-greenDK flex items-center justify-between">
              <HomeModernIcon className="h-9 w-9 shrink-0 text-greenDK" aria-hidden="true" />
              {/* <p className="text-4xl font-bold">{currentMonthlyProfit}€</p> */}
              <p className="text-4xl font-bold">{currentMonthlyBenefit ? currentMonthlyBenefit : 0}€</p>
              <Link href="owner/finances" className="border border-greenDK px-4 py-2 rounded-full">
                Détail
              </Link>
            </div>
            {/* TODO: */}
            {/* <p className="text-grayDK">
              Pas d'intervention en {displayCurrentOrPreviousMonth(0)} {getCurrentYear}
            </p> */}
          </div>
          <div className="space-y-5 p-5 rounded-[8px] shadow-[0_10px_20px_#0066511a] w-full sm:w-[343px]">
            <p>Total depuis le début de {format(new Date(), "yyyy")}</p>
            <div className="text-greenDK flex items-center justify-between">
              <HomeModernIcon className="h-9 w-9 shrink-0 text-greenDK" aria-hidden="true" />
              {/* <p className="text-4xl font-bold">{currentYearProfit}€</p> */}
              <p className="text-4xl font-bold">{currentYearBenefit?.annual_benefit ? currentYearBenefit.annual_benefit : 0}€</p>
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

        <div>
          <h3 className="text-lg font-semibold mb-2">Notifications</h3>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
            <div className="p-5 border-l-[5px] border-greenDK rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2">
              <div className="flex items-center space-x-3">
                <p className="text-greenDK text-4xl">0</p>
                <p>nouvelle notifications</p>
              </div>
              <div className="flex items-center space-x-2 text-greenDK">
                <ChevronRightIcon className="h-5 w-5 shrink-0 text-greenDK" aria-hidden="true" />
                <p>Anciennes notifications</p>
              </div>
            </div>
            <div className="p-5 border-l-[5px] border-orangeDK rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2">
              <div className="flex items-center space-x-3">
                <p className="text-orangeDK text-4xl">1</p>
                <p>transfert en cours</p>
              </div>
              <div className="flex items-center space-x-2 text-orangeDK">
                <ChevronRightIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <p>Compléter les informations</p>
              </div>
            </div>
          </div>
        </div>

        {userProperties.length ? (
          <div className="space-y-2">
            <h3 className="text-lg font-semibold">Lot</h3>
            <div className="flex items-center gap-5 overflow-x-auto">
              {userProperties.map((property) => (
                <Link
                  href={`/user/owner/properties/${property.property_id}`}
                  className="p-3 md:h-[220px] w-[288px] rounded-[8px] border flex flex-col gap-2 items-center justify-around text-center"
                  key={property.address}
                >
                  {property.property_medias?.length === 0 || !property.property_medias ? (
                    <div className="flex flex-col items-center justify-center text-grayDK text-center">
                      <Cog6ToothIcon className="h-9 w-9 shrink-0 text-grayDK" aria-hidden="true" />
                      <div>
                        <h3 className="text-xl whitespace-nowrap">Annonce en cours de</h3>
                        <h3 className="text-xl whitespace-nowrap">création par DreamKeys</h3>
                      </div>
                    </div>
                  ) : (
                    <Image
                      src={getPropertyMediaSrc(property.property_medias?.[0] as PropertyMedia)}
                      className="h-[140px] object-cover object-center rounded-[8px]"
                      alt={`Property ${property.address} - cover image`}
                      width={400}
                      height={200}
                    />
                  )}
                  <div>
                    <p className="font-semibold">{truncateSentence(property.address, 27)}</p>
                    <p>
                      {property.surface} m² - {property.rent} €
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ) : null}

        <div>
          <h3 className="text-lg font-semibold mb-2">Liens rapides</h3>

          <div className="flex flex-wrap gap-3">
            <Logement onLogementIconClick={() => router.push("/user/owner/properties")} />
            <Virement onVirementIconClick={() => router.push("/user/owner/finances/received-transfers")} />
            <Incident onIncidentIconClick={() => router.push("/user/owner/interventions")} />
            <Parrainage onParrainageIconClick={() => router.push("/user/owner/parrainage")} />
            <Compte onCompteIconClick={() => router.push("/user/owner/edit/account")} />
          </div>
        </div>
      </div>
    </>
  );
}
