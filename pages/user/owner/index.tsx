import { useState, useEffect } from "react";
import { useSession } from "@supabase/auth-helpers-react";
import type { NextPage } from "next";
import Link from "next/link";

import { AuthGuard } from "@/layouts/AuthGuard";
import { getOwnerMonthlyProfit, getOwnerAnnuallyProfit } from "@/services/PaymentsService";

const OwnerPage: NextPage = () => {
  const session = useSession();
  const [currentDate, setCurrentDate] = useState({ year: 0, month: 0 });
  const [currentYearProfit, setCurrentYearProfit] = useState(0);
  const [lastSixMonthsProfits, setLastSixMonthsProfits] = useState([]);
  const [currentMonthlyProfit, setCurrentMonthlyProfit] = useState(0);

  useEffect(() => {
    setCurrentDate({ year: new Date().getFullYear(), month: new Date().getMonth() + 1 });
  }, [session]);

  useEffect(() => {
    async function fetchOwnerCurrentMonthlyProfit() {
      const ownerCurrentMonthlyProfit = await retrieveOwnerCurrentMonthlyProfit(
        currentDate.year,
        currentDate.month,
        session?.user?.id
      );
      setCurrentMonthlyProfit(ownerCurrentMonthlyProfit?.profit);
    }
    fetchOwnerCurrentMonthlyProfit();

    let startYear = currentDate.month >= 6 ? currentDate.year : currentDate.year - 1;
    let startMonth = currentDate.month >= 6 ? currentDate.month - 5 : 12 - (6 - (currentDate.month + 1));
    retrieveOwnerLastSixMonthsProfits(startYear, startMonth, currentDate.year, currentDate.month, session?.user?.id);

    retrieveOwnerCurrentYearProfit(currentDate.year, 1, session?.user?.id);
  }, [currentDate]);

  async function retrieveOwnerCurrentYearProfit(year, month, ownerId) {
    let currentYearProfit = await getOwnerAnnuallyProfit({ year: year, month: month, ownerId: ownerId });
    setCurrentYearProfit(currentYearProfit);
  }

  async function retrieveOwnerLastSixMonthsProfits(startYear, startMonth, endYear, endMonth, ownerId) {
    let _ownerLastSixMonthsProfits = [];
    let yearLeft = endYear - startYear;
    let _startMonth = startMonth;

    for (let i = startYear; i <= endYear; i++) {
      let _endMonth = yearLeft !== 0 ? 12 : endMonth;
      for (let y = _startMonth; y <= _endMonth; y++) {
        const _monthlyProfit = await retrieveOwnerCurrentMonthlyProfit(i, y, ownerId);

        // console.log("Monthly profit:", _monthlyProfit);
        if (_monthlyProfit?.profit !== undefined && _monthlyProfit?.date !== undefined) {
          const options = { month: "long" };
          const month = Intl.DateTimeFormat("fr-FR", options).format(new Date(_monthlyProfit.date));
          const year = new Date(_monthlyProfit.date).getFullYear();
          const formattedDate = `${month.charAt(0).toUpperCase() + month.substring(1)} ${year}`;

          _monthlyProfit.formattedDate = formattedDate;
          _ownerLastSixMonthsProfits.push(_monthlyProfit);
        }
      }
      yearLeft--;
      _startMonth = 1;
    }

    // console.log("Profits by month:", _ownerLastSixMonthsProfits);

    setLastSixMonthsProfits(_ownerLastSixMonthsProfits);
  }

  async function retrieveOwnerCurrentMonthlyProfit(currentYear, currentMonth, ownerId) {
    const monthlyProfit = await getOwnerMonthlyProfit({
      year: currentYear,
      month: currentMonth,
      ownerId: ownerId,
    });

    if (!monthlyProfit) {
      return console.warn("No monthly profit retrieved");
    }

    return monthlyProfit;
  }

  return (
    <AuthGuard>
      <div className="w-full h-full flex flex-col items-center">
        <header className="flex flex-col justify-center m-4 text-center">
          <h2>Owner home</h2>
          <div className="w-full flex justify-center space-x-4 mt-2">
            <Link href="owner/properties">Properties</Link>
            <Link href="owner/interventions">Intervention</Link>
            <Link href="owner/tenant-search">Recherche de locataires</Link>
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
                <h3 className="text-xl">Bénéfices sur l'année {currentDate.year}</h3>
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
                  Vos bénéfices sur les {lastSixMonthsProfits.length} derniers mois
                </h3>
              </div>

              <div className="flex justify-around space-x-4 text-center">
                {lastSixMonthsProfits.map((profit, index) => (
                  <div key={index} className="">
                    <p>{profit?.formattedDate}</p>
                    <p className="font-bold text-[#24b47e] text-xl">{profit?.profit}€</p>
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
