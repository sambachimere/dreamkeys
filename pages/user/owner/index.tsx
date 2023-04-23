import { useState, useEffect } from "react";
import { useSession } from "@supabase/auth-helpers-react";
import type { NextPage } from "next";
import Link from "next/link";

import { AuthGuard } from "@/layouts/AuthGuard";
import {
  getOwnerMonthlyProfitByDatetime,
  GetOwnerMonthlyProfitByDatetime,
  getOwnerAnnualProfitByDatetime,
} from "@/services/PaymentsService";
import { getUserCurrentApplicationCount } from "@/services/ApplicationService";
import { getUserCurrentInterventionCount } from "@/services/InterventionService";
import { Profiles } from "@/services/ProfileService";
import { format, subMonths } from "date-fns";

const OwnerPage: NextPage = () => {
  const session = useSession();
  const [applicationCount, setApplicationCount] = useState(null);
  const [interventionCount, setInterventionCount] = useState(null);
  const [ownerMonthlyProfitByMonth, setOwnerMonthlyProfitByMonth] = useState<GetOwnerMonthlyProfitByDatetime>([]);
  const [currentYearProfit, setCurrentYearProfit] = useState(0);
  const [currentMonthlyProfit, setCurrentMonthlyProfit] = useState(0);

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }

    fetchUserPropertyApplicationCount(session.user.id);
    fetchUserPropertyInterventionCount(session.user.id);
    fetchOwnerMonthlyProfit(session.user.id);
    fetchOwnerAnnualProfit(session.user.id);
  }, [session]);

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
    <AuthGuard>
      <div className="w-full h-full flex flex-col items-center">
        <header className="flex flex-col justify-center m-4 text-center">
          <h2>Owner home</h2>
          <div className="w-full flex justify-center space-x-4 mt-2">
            <Link href="owner/properties">Properties</Link>
            <Link href="owner/interventions">
              Intervention
              <span className="m-2 px-2 py-1 rounded-lg bg-orange-400">{interventionCount}</span>
            </Link>
            <Link href="owner/tenant-search">
              Recherche de locataires
              <span className="m-2 px-2 py-1 rounded-lg bg-orange-400">{applicationCount}</span>
            </Link>
            <Link href="owner/paiements">Soldes et paiements</Link>
          </div>
        </header>
      </div>

      <div className="m-10 space-y-10">
        <h1 className="text-5xl">Bonjour Joël !</h1>

        <div className="space-y-5">
          <div className="flex items-center space-x-4 text-3xl">
            <div className="w-5 h-5 bg-white" />
            <h1>Recherche de locataire</h1>
          </div>
        </div>

        <div className="space-y-5">
          <div className="flex items-center space-x-4 text-3xl">
            <div className="w-5 h-5 bg-white" />
            <h1>Revenus</h1>
          </div>

          <div className="flex justify-between space-x-5">
            <div className="border p-5 space-y-10 w-full">
              <div className="space-y-2">
                <h3 className="text-xl">Bénéfices sur l'année {format(new Date(), "yyyy")}</h3>
                <p className="text-5xl text-[#24b47e]">{currentYearProfit}€</p>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl">Bénéfices sur le mois en cours</h3>
                <p className="text-5xl text-[#24b47e]">{currentMonthlyProfit}€</p>
              </div>

              <div>
                <Link className="text-xl text-[#24b47e] underline" href="owner/paiements">
                  Voir le détails des revenus
                </Link>
              </div>
            </div>

            <div className="border p-5 w-full flex flex-col justify-between">
              <div className="space-y-2">
                <h3 className="text-xl text-center text-[#24b47e]">
                  Vos bénéfices sur les {ownerMonthlyProfitByMonth.length} derniers mois
                </h3>
              </div>

              <div className="flex justify-around space-x-4 text-center">
                {ownerMonthlyProfitByMonth.map((profit, index) => (
                  <div key={`owner-${session?.user?.id}-${profit.month}`} className="">
                    <p>{format(new Date(profit.month), "MMMM yyyy")}</p>
                    <p className="font-bold text-[#24b47e] text-xl">{profit.total_profit}€</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
};

export default OwnerPage;
