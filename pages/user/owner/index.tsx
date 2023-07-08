import { useState, useEffect, ReactElement, use } from "react";
import { useUser } from "@supabase/auth-helpers-react";
import { format, subMonths } from "date-fns";
import type { NextPage } from "next";
import Link from "next/link";
import { HomeModernIcon, ChevronRightIcon, Cog6ToothIcon } from "@heroicons/react/24/outline";

import { AuthGuard } from "@/layouts/AuthGuard";
import {
  getOwnerMonthlyProfitByDatetime,
  GetOwnerMonthlyProfitByDatetime,
  getOwnerAnnualProfitByDatetime,
} from "@/services/PaymentsService";
import { getUserCurrentApplicationCount } from "@/services/ApplicationService";
import { getUserCurrentInterventionCount } from "@/services/InterventionService";
import { Profiles } from "@/services/ProfileService";
import router from "next/router";
import { NextPageWithLayout } from "@/pages/_app";
import AuthForm from "@/components/User/AuthForm";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import { Logement, Virement, Incident, Parrainage, Compte } from "@/components/UI/LiensRapides";
import OwnerBaseLayout from "@/components/UI/OwnerBaseLayout";

const OwnerPage: NextPageWithLayout = () => {
  const user = useUser();
  const [fetchUserProperties, userProperties] = usePropertiesStore((state) => [state.fetchUserProperties, state.userProperties]);

  const [applicationCount, setApplicationCount] = useState(null);
  const [interventionCount, setInterventionCount] = useState(null);
  const [ownerMonthlyProfitByMonth, setOwnerMonthlyProfitByMonth] = useState<GetOwnerMonthlyProfitByDatetime>([]);
  const [currentYearProfit, setCurrentYearProfit] = useState(0);
  const [currentMonthlyProfit, setCurrentMonthlyProfit] = useState(0);

  useEffect(() => {
    if (!user?.id) {
      return;
    }

    fetchUserProperties({ userId: user.id });

    fetchUserPropertyApplicationCount(user.id);
    fetchUserPropertyInterventionCount(user.id);
    fetchOwnerMonthlyProfit(user.id);
    fetchOwnerAnnualProfit(user.id);
  }, [user]);

  if (!user) {
    return <AuthForm />;
  }

  async function fetchUserPropertyApplicationCount(userId: Profiles["Row"]["profile_id"]) {
    const applicationCount = await getUserCurrentApplicationCount({ userId });
    setApplicationCount(applicationCount);
  }

  async function fetchUserPropertyInterventionCount(userId: Profiles["Row"]["profile_id"]) {
    const interventionCount = await getUserCurrentInterventionCount({ userId });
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

  return (
    <>
      <div className="m-5 space-y-10">
        <h1 className="text-4xl sm:text-5xl font-semibold">Bonjour Joël !</h1>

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
            <p className="text-grayDK">Pas d'intervention en Avril 2023</p>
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
                    <p className="text-start text-grayDK">Janvier</p>
                    <p className="text-start text-greenDK">100%</p>
                  </div>
                  <div className="w-full h-2 bg-greenDK rounded-full" />
                </div>
                <div className="w-full">
                  <div className="w-full flex items-center justify-between">
                    <p className="text-start text-grayDK">Février</p>
                    <p className="text-start text-greenDK">100%</p>
                  </div>
                  <div className="w-full h-2 bg-greenDK rounded-full" />
                </div>
              </div>
              <div className="flex items-center justify-between space-x-6">
                <div className="w-full">
                  <div className="w-full flex items-center justify-between">
                    <p className="text-start text-grayDK">Mars</p>
                    <p className="text-start text-greenDK">100%</p>
                  </div>
                  <div className="w-full h-2 bg-greenDK rounded-full" />
                </div>
                <div className="w-full">
                  <div className="w-full flex items-center justify-between">
                    <p className="text-start text-grayDK">Avril</p>
                    <p className="text-start text-greenDK">100%</p>
                  </div>
                  <div className="w-full h-2 bg-greenDK rounded-full" />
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
          <h3 className="text-lg font-semibold mb-2">Lot</h3>

          <div className="flex flex-wrap gap-4">
            {userProperties.map((property) => (
              <div
                key={property.property_id}
                className="flex flex-col items-center p-5 w-[280px] text-center rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2"
              >
                <div className="flex flex-col items-center text-grayDK">
                  <Cog6ToothIcon className="h-9 w-9 shrink-0 text-grayDK" aria-hidden="true" />
                  <h3 className="text-xl">Annonce en cours de création par DreamKeys</h3>
                  <p>Revenez dans quelques instants</p>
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
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">Liens rapides</h3>

          <div className="flex flex-wrap gap-3">
            <Logement onLogementIconClick={() => router.push("/user/owner/properties")} />
            <Virement onVirementIconClick={() => router.push("/user/owner/finances")} />
            <Incident onIncidentIconClick={() => router.push("/user/owner/interventions")} />
            <Parrainage onParrainageIconClick={() => {}} />
            <Compte onCompteIconClick={() => router.push("/user/owner/edit")} />
          </div>
        </div>
      </div>
    </>
  );
};

OwnerPage.getLayout = function getLayout(page: ReactElement) {
  return <OwnerBaseLayout>{page}</OwnerBaseLayout>;
};

export default OwnerPage;
