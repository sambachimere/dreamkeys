"use client";

import { useState, useEffect, SetStateAction } from "react";
import { useRouter } from "next/navigation";
import { format, subMonths } from "date-fns";
import Link from "next/link";
import { HomeModernIcon, ChevronRightIcon, Cog6ToothIcon } from "@heroicons/react/24/outline";

import {
  getOwnerMonthlyProfitByDatetime,
  GetOwnerMonthlyProfitByDatetime,
  getOwnerAnnualProfitByDatetime,
} from "@/services/PaymentsService";
import { getUserCurrentApplicationCount } from "@/services/ApplicationService";
import { getUserCurrentInterventionCount } from "@/services/InterventionService";
import { Profiles } from "@/services/ProfileService";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import { Compte, Incident, Logement, Parrainage, Virement } from "@/components/UI/LiensRapides";
import { useProfilesStore } from "@/stores/ProfilesStore";
import { displayCurrentOrPreviousMonth } from "@/lib/utils";

export function OwnerHomePage({ session }) {
  const router = useRouter();
  const [fetchUserProperties, userProperties] = usePropertiesStore((state) => [state.fetchUserProperties, state.userProperties]);
  const [userProfile, fetchUserProfile] = useProfilesStore((state) => [state.userProfile, state.fetchUserProfile]);

  const [applicationCount, setApplicationCount] = useState(0);
  const [interventionCount, setInterventionCount] = useState(0);
  const [ownerMonthlyProfitByMonth, setOwnerMonthlyProfitByMonth] = useState<GetOwnerMonthlyProfitByDatetime>([]);
  const [currentYearProfit, setCurrentYearProfit] = useState(0);
  const [currentMonthlyProfit, setCurrentMonthlyProfit] = useState(0);

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }

    initialLoad();
  }, [session]);

  async function initialLoad() {
    await fetchUserProfile({ userId: session.user.id });

    fetchUserProperties({ userId: session?.user.id });
    fetchUserPropertyApplicationCount(session?.user.id);
    fetchUserPropertyInterventionCount(session?.user.id);
    fetchOwnerMonthlyProfit(session?.user.id);
    fetchOwnerAnnualProfit(session?.user.id);
  }

  async function fetchUserPropertyApplicationCount(userId: Profiles["Row"]["profile_id"]) {
    const applicationCount = (await getUserCurrentApplicationCount({ userId })) || 0;
    setApplicationCount(applicationCount);
  }

  async function fetchUserPropertyInterventionCount(userId: Profiles["Row"]["profile_id"]) {
    const interventionCount = (await getUserCurrentInterventionCount({ userId })) || 0;
    setInterventionCount(interventionCount);
  }

  async function fetchOwnerAnnualProfit(ownerId: Profiles["Row"]["profile_id"]) {
    const startDate = new Date().toISOString();
    const ownerAnnualProfit = await getOwnerAnnualProfitByDatetime({ startDate, endDate: startDate, ownerId });

    if (!ownerAnnualProfit) {
      return;
    }

    setCurrentYearProfit(ownerAnnualProfit[ownerAnnualProfit.length - 1].total_profit);
  }

  async function fetchOwnerMonthlyProfit(ownerId: Profiles["Row"]["profile_id"]) {
    const startDate = subMonths(new Date(), 6).toISOString();
    const endDate = new Date().toISOString();

    const ownerMonthlyProfit = await getOwnerMonthlyProfitByDatetime({ startDate, endDate, ownerId });

    if (!ownerMonthlyProfit) {
      return;
    }

    setOwnerMonthlyProfitByMonth(ownerMonthlyProfit);
    setCurrentMonthlyProfit(ownerMonthlyProfit[ownerMonthlyProfit.length - 1].total_profit);
  }

  const getCurrentYear = new Date().getFullYear();

  return (
    <>
      <div className="m-5 space-y-10">
        <h1 className="text-4xl sm:text-5xl font-semibold">Bonjour {userProfile?.first_name}</h1>

        <div className="sm:flex items-center space-y-6 sm:space-y-0 sm:space-x-6">
          <div className="space-y-5 p-5 rounded-[8px] shadow-[0_10px_20px_#0066511a] w-full sm:w-[343px]">
            <p>Montant viré sur votre compte ce mois-ci</p>
            <div className="text-greenDK flex items-center justify-between">
              <HomeModernIcon className="h-9 w-9 shrink-0 text-greenDK" aria-hidden="true" />
              <p className="text-4xl font-bold">{currentMonthlyProfit}€</p>
              <Link href="owner/finances" className="border border-greenDK px-4 py-2 rounded-full">
                Détail
              </Link>
            </div>
            <p className="text-grayDK">
              Pas d'intervention en {displayCurrentOrPreviousMonth(0)} {getCurrentYear}
            </p>
          </div>
          <div className="space-y-5 p-5 rounded-[8px] shadow-[0_10px_20px_#0066511a] w-full sm:w-[343px]">
            <p>Total depuis le début de {format(new Date(), "yyyy")}</p>
            <div className="text-greenDK flex items-center justify-between">
              <HomeModernIcon className="h-9 w-9 shrink-0 text-greenDK" aria-hidden="true" />
              <p className="text-4xl font-bold">{currentYearProfit}€</p>
              <div className="w-4" />
            </div>
            <p className="text-grayDK">0 jour de vacance locative</p>
          </div>
          <div className="space-y-5 p-5 rounded-[8px] shadow-[0_10px_20px_#0066511a] w-full sm:w-[343px]">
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
                    {/* <p className="text-start text-grayDK">Avril</p> */}
                    <p className="text-start text-grayDK">{displayCurrentOrPreviousMonth(0)}</p>
                    <p className="text-start text-greenDK">0%</p>
                  </div>
                  <div className="w-full h-2 bg-grayDK/[0.3] rounded-full" />
                </div>
              </div>
            </div>
          </div>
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

        <div>
          {userProperties.length ? <h3 className="text-lg font-semibold mb-2">Lot</h3> : null}
          <div className="flex items-center gap-5 overflow-scroll">
            {userProperties.map((property) => (
              <div className="px-1 py-5" key={property.address}>
                <div className="flex flex-wrap gap-4">
                  <div
                    key={property.property_id}
                    className="flex flex-col items-center p-5 h-52 w-[280px] text-center rounded-[8px] shadow-shadowDK space-y-2"
                  >
                    <div className="flex flex-col items-center text-grayDK">
                      <Cog6ToothIcon className="h-9 w-9 shrink-0 text-grayDK" aria-hidden="true" />
                      <h3 className="text-xl">Annonce en cours de création par DreamKeys</h3>
                      {/* <p>Revenez dans quelques instants</p> */}
                    </div>
                    <div>
                      <p>{property.address}</p>
                      <p>
                        {property.surface} m² - N/C - {property.price} €
                      </p>
                      {/* <p>66 Avenue des Champs-Élysées, 75008 Paris</p>
                  <p>87 m² - N/C - 1 300 € - #37011</p> */}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">Liens rapides</h3>

          <div className="flex flex-wrap gap-3">
            <Logement onLogementIconClick={() => router.push("/user/owner/properties")} />
            <Virement onVirementIconClick={() => router.push("/user/owner/finances")} />
            <Incident onIncidentIconClick={() => router.push("/user/owner/interventions")} />
            <Parrainage onParrainageIconClick={() => router.push("/user/owner/parrainage")} />
            <Compte onCompteIconClick={() => router.push("/user/owner/edit")} />
          </div>
        </div>
      </div>
    </>
  );
}
