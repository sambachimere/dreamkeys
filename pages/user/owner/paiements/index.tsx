import { useEffect, useState } from "react";
import { useSession } from "@supabase/auth-helpers-react";

import {
  getOwnerMonthlyGainsByProperty,
  getOwnerMonthlySpendingsByProperty,
  getUserPropertiesPaymentsByMonth,
  getOwnerMonthlyProfitByProperty,
} from "@/services/PaymentsService";
import { Properties, getUserProperties } from "@/services/PropertiesService";
import { AuthGuard } from "@/layouts/AuthGuard";
import Link from "next/link";
import { SUPABASE_PUBLIC_STORAGE_URL } from "@/utils/supabase";
import { PropertyMedia } from "@/types/database/PropertyMedia";

// TODO:
// export enum PaymentTypes {
//   VERSEMENT_MENSUEL = "versement_mensuel",
//   INTERVENTION = "intervention",
//   FRAIS_DE_GESTION_DE_LA_COPROPRIETE = "frais_de_gestion_de_la_copropriete",
//   TAXE_FONCIERE = "taxe_fonciere",
// }

type Props = {};

function PaymentsPage({}: Props) {
  const session = useSession();
  const [properties, setProperties] = useState([]);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }

    retrieveCurrentMonthPaiementsStatusByProperty(new Date().getFullYear(), new Date().getMonth(), 11, session.user.id);
    retrieveOwnerProperties();
    retrieveOwnerGainsByPropertyByPeriod(2022, 12, 2023, 4, 11, session.user.id);
    retrieveOwnerSpendingsByPropertyByPeriod(2023, 1, 2023, 4, 11, session.user.id);
    retrieveOwnerProfitsByPropertyByPeriod(2023, 1, 2023, 4, 11, session.user.id);
  }, [session]);

  useEffect(() => {
    console.log("Properties:", properties);
  }, [properties]);

  async function retrieveOwnerProperties() {
    const _properties = await getUserProperties({ userId: session.user.id });

    if (!_properties) {
      return console.warn("No property retrieved");
    }

    setProperties(_properties);
  }

  async function retrieveCurrentMonthPaiementsStatusByProperty(currentYear, currentMonth, propertyId, ownerId) {
    let relevantCurrentMonthGain;
    let currentMonthPaiementsStatus = { status: "", note: "" };

    const _monthlyGains = await getOwnerMonthlyGainsByProperty({
      year: currentYear,
      month: currentMonth,
      propertyId: propertyId,
      ownerId: ownerId,
    });
    // console.log("retrieveCurrentMonthPaiementsStatusByProperty: ", _monthlyGains);

    if (!_monthlyGains) {
      return console.warn("No monthly gains retrieved");
    }

    relevantCurrentMonthGain = _monthlyGains.find((_monthlyGain) => _monthlyGain.status === "1e Relance");

    if (_monthlyGains.find((_monthlyGain) => _monthlyGain.status === "1e Relance")) {
      relevantCurrentMonthGain = _monthlyGains.find((_monthlyGain) => _monthlyGain.status === "1e Relance");
    } else if (_monthlyGains.find((_monthlyGain) => _monthlyGain.status === "Rappel")) {
      relevantCurrentMonthGain = _monthlyGains.find((_monthlyGain) => _monthlyGain.status === "Rappel");
    } else {
      relevantCurrentMonthGain = _monthlyGains.find((_monthlyGain) => _monthlyGain.status === "Valide");
    }

    currentMonthPaiementsStatus = {
      status: relevantCurrentMonthGain?.status,
      note: relevantCurrentMonthGain?.note,
    };

    // console.log("relevantCurrentMonthGain: ", relevantCurrentMonthGain);
    // console.log("currentMonthPaiementsStatus: ", currentMonthPaiementsStatus);

    return currentMonthPaiementsStatus;
  }

  // OWNER GAINS FUNCTIONS
  async function retrieveOwnerGainsByPropertyByPeriod(startYear, startMonth, endYear, endMonth, propertyId, ownerId) {
    let _gainsByPropertyByPeriod = [];
    let _typeOfGains = [];
    let yearLeft = endYear - startYear;
    let _startMonth = startMonth;

    for (let i = startYear; i <= endYear; i++) {
      let _endMonth = yearLeft !== 0 ? 12 : endMonth;
      for (let y = _startMonth; y <= _endMonth; y++) {
        const _monthlyGainsByProperty = await retrieveOwnerMonthlyGainsByProperty(i, y, propertyId, ownerId);

        if (_monthlyGainsByProperty.length > 0) {
          for (let z = 0; z < _monthlyGainsByProperty.length; z++) {
            const options = { month: "long" };
            const month = Intl.DateTimeFormat("fr-FR", options).format(new Date(_monthlyGainsByProperty[z].date));
            const year = new Date(_monthlyGainsByProperty[z].date).getFullYear();
            const formattedDate = `${month.charAt(0).toUpperCase() + month.substring(1)} ${year}`;

            _monthlyGainsByProperty[z].formattedDate = formattedDate;

            _typeOfGains.push(_monthlyGainsByProperty[z].type);
          }
          _gainsByPropertyByPeriod.push(_monthlyGainsByProperty);
        }
      }
      yearLeft--;
      _startMonth = 1;
    }

    let uniqueTypeOfGains = [...new Set(_typeOfGains)];

    const currentMonthPaymentsStatus = await retrieveCurrentMonthPaiementsStatusByProperty(
      endYear,
      endMonth,
      propertyId,
      ownerId
    );

    setProperties((prevState) => {
      const newState = prevState.map((property) => {
        if (property.property_id === propertyId) {
          return {
            ...property,
            gainsByPropertyByPeriod: _gainsByPropertyByPeriod,
            typeOfGains: uniqueTypeOfGains,
            currentMonthPaymentsStatus: currentMonthPaymentsStatus,
          };
        }

        return property;
      });

      return newState;
    });
  }

  async function retrieveOwnerMonthlyGainsByProperty(year, month, propertyId, ownerId) {
    const _monthlyGains = await getOwnerMonthlyGainsByProperty({
      year: year,
      month: month,
      propertyId: propertyId,
      ownerId: ownerId,
    });

    if (!_monthlyGains) {
      return console.warn("No monthly gains retrieved");
    }

    return _monthlyGains;
  }

  // OWNER SPENDING FUNCTIONS
  async function retrieveOwnerSpendingsByPropertyByPeriod(startYear, startMonth, endYear, endMonth, propertyId, ownerId) {
    let _spendingsByPropertyByPeriod = [];
    let _typeOfSpendings = [];
    let yearLeft = endYear - startYear;
    let _startMonth = startMonth;

    for (let i = startYear; i <= endYear; i++) {
      let _endMonth = yearLeft !== 0 ? 12 : endMonth;
      for (let y = _startMonth; y <= _endMonth; y++) {
        const _monthlySpendingsByProperty = await retrieveOwnerMonthlySpendingsByProperty(i, y, propertyId, ownerId);
        // console.log("Monthly spendings by property:", _monthlySpendingsByProperty);
        if (_monthlySpendingsByProperty.length > 0) {
          for (let z = 0; z < _monthlySpendingsByProperty.length; z++) {
            const options = { month: "long" };
            const month = Intl.DateTimeFormat("fr-FR", options).format(new Date(_monthlySpendingsByProperty[z].date));
            const year = new Date(_monthlySpendingsByProperty[z].date).getFullYear();
            const formattedDate = `${month.charAt(0).toUpperCase() + month.substring(1)} ${year}`;

            _monthlySpendingsByProperty[z].formattedDate = formattedDate;

            _typeOfSpendings.push(_monthlySpendingsByProperty[z].type);
          }
          _spendingsByPropertyByPeriod.push(_monthlySpendingsByProperty);
        }
      }
      yearLeft--;
      _startMonth = 1;
    }

    let uniqueTypeOfSpendings = [...new Set(_typeOfSpendings)];

    setProperties((prevState) => {
      const newState = prevState.map((property) => {
        if (property.property_id === propertyId) {
          return {
            ...property,
            spendingsByPropertyByPeriod: _spendingsByPropertyByPeriod,
            typeOfSpendings: uniqueTypeOfSpendings,
          };
        }

        return property;
      });

      return newState;
    });
  }

  async function retrieveOwnerMonthlySpendingsByProperty(year, month, propertyId, ownerId) {
    const _monthlySpendings = await getOwnerMonthlySpendingsByProperty({
      year: year,
      month: month,
      propertyId: propertyId,
      ownerId: ownerId,
    });

    if (!_monthlySpendings) {
      return console.warn("No monthly spendings retrieved");
    }

    return _monthlySpendings;
  }

  // OWNER PROFIT FUNCTIONS
  async function retrieveOwnerProfitsByPropertyByPeriod(startYear, startMonth, endYear, endMonth, propertyId, ownerId) {
    let _profitsByPropertyByPeriod = [];
    let yearLeft = endYear - startYear;
    let _startMonth = startMonth;

    for (let i = startYear; i <= endYear; i++) {
      let _endMonth = yearLeft !== 0 ? 12 : endMonth;
      for (let y = _startMonth; y <= _endMonth; y++) {
        const _monthlyProfitByProperty = await retrieveOwnerMonthlyProfitByProperty(i, y, propertyId, ownerId);
        // console.log("Monthly profit by property:", _monthlyProfitByProperty.date);
        const options = { month: "long" };
        const month = Intl.DateTimeFormat("fr-FR", options).format(new Date(_monthlyProfitByProperty.date));
        const year = new Date(_monthlyProfitByProperty.date).getFullYear();
        const formattedDate = `${month.charAt(0).toUpperCase() + month.substring(1)} ${year}`;

        _monthlyProfitByProperty.formattedDate = formattedDate;
        _profitsByPropertyByPeriod.push(_monthlyProfitByProperty);
      }
      yearLeft--;
      _startMonth = 1;
    }

    console.log("Profits by property by period:", _profitsByPropertyByPeriod);

    setProperties((prevState) => {
      const newState = prevState.map((property) => {
        if (property.property_id === propertyId) {
          return {
            ...property,
            profitsByPropertyByPeriod: _profitsByPropertyByPeriod,
          };
        }

        return property;
      });

      return newState;
    });
  }

  async function retrieveOwnerMonthlyProfitByProperty(year, month, propertyId, ownerId) {
    const _monthlyProfit = await getOwnerMonthlyProfitByProperty({
      year: year,
      month: month,
      propertyId: propertyId,
      ownerId: ownerId,
    });

    if (!_monthlyProfit) {
      return console.warn("No monthly profit retrieved");
    }

    // console.log("Monthly profit by property:", _monthlyProfit);

    return _monthlyProfit;
  }

  return (
    <AuthGuard>
      <div className="m-4">
        <div className="text-3xl mb-4">Soldes et paiements</div>
        {/* <button
          className="bg-[#24b47e] mb-4"
          onClick={() => retrieveOwnerGainsByPropertyByPeriod(2023, 1, 2023, 4, 11, session.user.id)}
        >
          Afficher les gains par propriété
        </button> */}
        <div className="space-y-10">
          {properties.map((property) => (
            <div key={property.property_id} className="border">
              <div>
                <div className="flex justify-between border-b">
                  <Link
                    href={{
                      pathname: `/user/owner/properties/${property.property_id}`,
                    }}
                    className="w-full border-r"
                  >
                    <div className="flex space-x-2">
                      <div className="border">
                        <div className="w-[15rem] aspect-video">
                          <img
                            src={`${SUPABASE_PUBLIC_STORAGE_URL}/properties/${property.property_medias[0].image_filepath}`}
                            alt={property.property_medias[0].description}
                          />
                        </div>
                      </div>
                      <div className="m-2">
                        <p>{property.address}</p>
                      </div>
                    </div>
                  </Link>
                  <div className="w-1/2 m-2 flex flex-col justify-between">
                    <div>
                      <p>Statut des paiements: </p>
                      <p>{property?.currentMonthPaymentsStatus?.status}</p>
                    </div>

                    <p>{property?.currentMonthPaymentsStatus?.note}</p>
                  </div>
                </div>
                <h3 className="text-2xl m-4">
                  Location <span className="underline cursor-pointer">du 01/01/2023 au 30/04/2023 ↓</span>
                </h3>
                <hr />
                <div className="m-4 space-y-4">
                  <h2 className="text-2xl text-[#24b47e]">Vos Bénéfices</h2>

                  <div className="flex">
                    {property?.profitsByPropertyByPeriod?.map((profitByPropertyByMonth, i) => (
                      <div key={i} className="">
                        <div className="w-52 ">
                          <div className="border border-[#24b47e] m-2 text-center">
                            <p className="text-[#24b47e]">{profitByPropertyByMonth.total_profit}</p>
                          </div>
                        </div>
                        <div className="w-52 text-center m-2">
                          <p>{profitByPropertyByMonth.formattedDate}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="m-4 space-y-4">
                  <hr />
                  <h2 className="text-2xl text-[#24b47e]">Paiements & Prélèvements</h2>
                  <hr />
                  <p className="text-2xl">
                    Paiements effectués par <span className="underline cursor-pointer">Tenant Name ↓</span>
                  </p>
                  <div className="flex items-center space-x-4">
                    {property?.typeOfGains?.map((typeOfGain) => (
                      <div key={typeOfGain} className="flex items-center space-x-2">
                        <div className="w-4 h-4 bg-white" />
                        <p>{typeOfGain}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex">
                    {property?.gainsByPropertyByPeriod?.map((gainsByPropertyByMonth, i) => (
                      <div key={i} className="">
                        {gainsByPropertyByMonth?.map((gainByPropertyByMonth) => (
                          <div key={gainByPropertyByMonth.amount} className="w-52">
                            <div key={gainByPropertyByMonth.amount} className="border m-2 text-center">
                              <p>{gainByPropertyByMonth.amount}€</p>
                            </div>
                          </div>
                        ))}
                        <div className="w-52 text-center m-2">
                          <p>{gainsByPropertyByMonth[0].formattedDate}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="m-4 space-y-4">
                  <hr />
                  <p className="text-2xl">Vos prélèvements</p>
                  <div className="flex items-center space-x-4">
                    {property?.typeOfSpendings?.map((typeOfSpending) => (
                      <div key={typeOfSpending} className="flex items-center space-x-2">
                        <div className="w-4 h-4 bg-white" />
                        <p>{typeOfSpending}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex">
                    {property?.spendingsByPropertyByPeriod?.map((spendingsByPropertyByMonth, i) => (
                      <div key={i} className="">
                        {spendingsByPropertyByMonth?.map((gainByPropertyByMonth) => (
                          <div key={gainByPropertyByMonth.amount} className="w-52">
                            <div key={gainByPropertyByMonth.amount} className="border m-2 text-center">
                              <p>{gainByPropertyByMonth.amount}€</p>
                            </div>
                          </div>
                        ))}
                        <div className="w-52 text-center m-2">
                          <p>{spendingsByPropertyByMonth[0].formattedDate}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AuthGuard>
  );
}

export default PaymentsPage;
