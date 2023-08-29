import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { DateRange } from "react-day-picker";
import { startOfYear, addDays, format } from "date-fns";

import { ChevronDownIcon, ChevronUpIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";

import {
  getOwnerMonthlyGainsByProperty,
  getOwnerMonthlySpendingsByProperty,
  getOwnerMonthlyProfitByProperty,
  getOwnerMonthlyProfit,
} from "@/services/PaymentsService";
import { usePaymentsStore } from "@/stores/PaymentsStore";
import { getUserProperties, Properties } from "@/services/PropertiesService";
import { SUPABASE_PUBLIC_STORAGE_URL } from "@/utils/supabase";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/UI/table";
import { Linechart } from "@/components/UI/line-chart";

import { DatePickerWithRange } from "@/components/UI/DatePickerWithRange";
import { Comboboxes } from "./comboboxes";

type Props = {
  user: any;
};

const locationsPeriod = [
  { id: 1, name: "01/01/2023 au 30/05/2023" },
  { id: 2, name: "01/06/2023 au 31/12/2023" },
  { id: 3, name: "01/01/2024 au 30/05/2024" },
  { id: 4, name: "01/06/2024 au 31/12/2024" },
  { id: 5, name: "01/01/2025 au 30/05/2025" },
];
const tenantsNames = [
  { id: 1, name: "Charles Dupont" },
  { id: 2, name: "Marie Dupont" },
  { id: 3, name: "Jean Dupont" },
  { id: 4, name: "Pierre Dupont" },
  { id: 5, name: "Paul Dupont" },
];

export function UserSummaryFinances({ user }: Props) {
  const [properties, setProperties] = useState<Properties["Row"][]>([]);
  // const [monthlyProfitsByPeriod, setMonthlyProfitsByPeriod] = useState([]);
  // const [chartData, setChartData] = useState([]);

  const [userMonthlyProfitsByPeriod, fetchUserMonthlyProfitsByPeriod] = usePaymentsStore((state) => [
    state.userMonthlyProfitsByPeriod,
    state.fetchUserMonthlyProfitsByPeriod,
  ]);

  const [date, setDate] = useState<DateRange | undefined>({
    // from: new Date(2023, 0, 20),
    from: startOfYear(new Date()),
    // to: addDays(new Date(2023, 0, 20), 20),
    to: addDays(new Date(), 0),
  });

  useEffect(() => {
    if (!user) {
      return;
    }

    initalLoad();
    retrieveOwnerProperties();
    // retrieveOwnerProfitsByPeriod(2023, 1, 2023, 5, user.id);
  }, [user]);

  // useEffect(() => {
  //   console.log("properties:", properties);
  // }, [properties]);

  // useEffect(() => {
  //   console.log("monthlyProfitsByPeriod:", monthlyProfitsByPeriod);
  // }, [monthlyProfitsByPeriod]);

  // useEffect(() => {
  //   console.log("userMonthlyProfitsByPeriod:", userMonthlyProfitsByPeriod);
  // }, [userMonthlyProfitsByPeriod]);

  useEffect(() => {
    // console.log("date:", date);
    const startDate = date?.from?.toISOString().split("T")[0];
    const endDate = date?.to?.toISOString().split("T")[0];

    const fetchData = async () => {
      const data = await fetchUserMonthlyProfitsByPeriod({ userId: user.id, startDate: startDate, endDate: endDate });
    };
    fetchData().catch(console.error);
  }, [date]);

  async function initalLoad() {
    const startDate = date?.from?.toISOString().split("T")[0];
    const endDate = date?.to?.toISOString().split("T")[0];
    await fetchUserMonthlyProfitsByPeriod({ userId: user.id, startDate: startDate, endDate: endDate });
  }

  async function retrieveOwnerProperties() {
    const _properties = await getUserProperties({ userId: user.id });
    if (!_properties) {
      return console.warn("No property retrieved");
    }
    setProperties(_properties);

    for (let i = 0; i < _properties.length; i++) {
      const currentMonthPaymentsStatus = await retrieveCurrentMonthPaiementsStatusByProperty(
        new Date().getFullYear(),
        new Date().getMonth(),
        _properties[i].property_id,
        user.id
      );
      const { gainsByPropertyByPeriod, typeOfGains } = await retrieveOwnerGainsByPropertyByPeriod(
        new Date().getFullYear(),
        1,
        new Date().getFullYear(),
        new Date().getMonth(),
        _properties[i].property_id,
        user.id
      );
      // const { profitsByPropertyByPeriod } = await retrieveOwnerProfitsByPropertyByPeriod(
      //   2023,
      //   1,
      //   2023,
      //   5,
      //   _properties[i].property_id,
      //   user.id
      // );
      const { spendingsByPropertyByPeriod, typeOfSpendings } = await retrieveOwnerSpendingsByPropertyByPeriod(
        new Date().getFullYear(),
        1,
        new Date().getFullYear(),
        new Date().getMonth(),
        _properties[i].property_id,
        user.id
      );

      console.log("currentMonthPaymentsStatus: ", currentMonthPaymentsStatus);

      setProperties((prevState) => {
        const newState = prevState.map((property) => {
          if (property.property_id === _properties[i].property_id) {
            return {
              ...property,
              gainsByPropertyByPeriod: gainsByPropertyByPeriod,
              typeOfGains: typeOfGains,
              currentMonthPaymentsStatus: currentMonthPaymentsStatus,
              displayPaymentsDetails: false,
              // profitsByPropertyByPeriod: profitsByPropertyByPeriod,
              spendingsByPropertyByPeriod: spendingsByPropertyByPeriod,
              typeOfSpendings: typeOfSpendings,
            };
          }

          return property;
        });

        return newState;
      });
    }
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

    return currentMonthPaiementsStatus;
  }

  // OWNER GAINS FUNCTIONS
  async function retrieveOwnerGainsByPropertyByPeriod(startYear, startMonth, endYear, endMonth, propertyId, ownerId) {
    let _gainsByPropertyByPeriod: any = [];
    let _typeOfGains: any = [];
    let yearLeft = endYear - startYear;
    let _startMonth = startMonth;

    for (let i = startYear; i <= endYear; i++) {
      let _endMonth = yearLeft !== 0 ? 12 : endMonth;
      for (let y = _startMonth; y <= _endMonth; y++) {
        let _monthlyGainsByProperty = await retrieveOwnerMonthlyGainsByProperty(i, y, propertyId, ownerId);

        if (_monthlyGainsByProperty) {
          const sumMonthlyGains = _monthlyGainsByProperty.reduce((acc, cur) => acc + cur.amount, 0);

          _monthlyGainsByProperty = _monthlyGainsByProperty.map((monthlyGainsOfProperty) => {
            let _monthlyGainsOfProperty = monthlyGainsOfProperty;

            switch (monthlyGainsOfProperty.type) {
              case "Versement mensuel":
                _monthlyGainsOfProperty.type = {
                  name: monthlyGainsOfProperty.type,
                  color: "bg-[#00b28e]/[.2]",
                  height: {
                    height: `${Math.round((monthlyGainsOfProperty.amount / sumMonthlyGains) * 100)}%`,
                  },
                };
                break;
              case "Intervention":
                _monthlyGainsOfProperty.type = {
                  name: _monthlyGainsOfProperty.type,
                  color: "bg-[#3D3D3D]",
                  textColor: "text-white",
                  height: {
                    height: `${Math.round((monthlyGainsOfProperty.amount / sumMonthlyGains) * 100)}%`,
                  },
                };
                break;
              case "Etat des lieux":
                let height = Math.round((monthlyGainsOfProperty.amount / sumMonthlyGains) * 100);
                _monthlyGainsOfProperty.type = {
                  name: _monthlyGainsOfProperty.type,
                  color: "bg-[#3D3D3D]/[.7]",
                  textColor: "text-white",
                  height: {
                    height: `${Math.round((monthlyGainsOfProperty.amount / sumMonthlyGains) * 100)}%`,
                  },
                };
                break;
              case "Diagnostics":
                _monthlyGainsOfProperty.type = {
                  name: _monthlyGainsOfProperty.type,
                  color: "bg-[#3D3D3D]/[.4]",
                  textColor: "text-white",
                  height: {
                    height: `${Math.round((monthlyGainsOfProperty.amount / sumMonthlyGains) * 100)}%`,
                  },
                };
                break;
              case "Honoraires de gestion":
                _monthlyGainsOfProperty.type = {
                  name: _monthlyGainsOfProperty.type,
                  color: "bg-[#3D3D3D]/[.1]",
                  height: {
                    height: `${Math.round((monthlyGainsOfProperty.amount / sumMonthlyGains) * 100)}%`,
                  },
                };
                break;
            }

            return _monthlyGainsOfProperty;
          });

          for (let z = 0; z < _monthlyGainsByProperty.length; z++) {
            const month = Intl.DateTimeFormat("fr-FR", { month: "long" }).format(new Date(_monthlyGainsByProperty[z].date));
            const year = new Date(_monthlyGainsByProperty[z].date).getFullYear();
            const formattedDate = `${month.charAt(0).toUpperCase() + month.substring(1)} ${year}`;

            _monthlyGainsByProperty[z].formattedDate = formattedDate;

            _typeOfGains.push(_monthlyGainsByProperty[z].type);
          }

          if (_monthlyGainsByProperty.length > 0) {
            _gainsByPropertyByPeriod.push(_monthlyGainsByProperty);
          }
        }
      }
      yearLeft--;
      _startMonth = 1;
    }

    let uniqueTypeOfGains = _typeOfGains.filter((value, index, self) => index === self.findIndex((t) => t.name === value.name));

    return { gainsByPropertyByPeriod: _gainsByPropertyByPeriod, typeOfGains: uniqueTypeOfGains };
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
    let _spendingsByPropertyByPeriod: any = [];
    let _typeOfSpendings: any = [];
    let yearLeft = endYear - startYear;
    let _startMonth = startMonth;

    for (let i = startYear; i <= endYear; i++) {
      let _endMonth = yearLeft !== 0 ? 12 : endMonth;
      for (let y = _startMonth; y <= _endMonth; y++) {
        const _monthlySpendingsByProperty = await retrieveOwnerMonthlySpendingsByProperty(i, y, propertyId, ownerId);
        if (_monthlySpendingsByProperty) {
          for (let z = 0; z < _monthlySpendingsByProperty.length; z++) {
            const month = Intl.DateTimeFormat("fr-FR", { month: "long" }).format(new Date(_monthlySpendingsByProperty[z].date));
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

    // let uniqueTypeOfSpendings = [...new Set(_typeOfSpendings)];
    let uniqueTypeOfSpendings = Array.from(new Set(_typeOfSpendings));

    return { spendingsByPropertyByPeriod: _spendingsByPropertyByPeriod, typeOfSpendings: uniqueTypeOfSpendings };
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
  // async function retrieveOwnerProfitsByPropertyByPeriod(startYear, startMonth, endYear, endMonth, propertyId, ownerId) {
  //   let _profitsByPropertyByPeriod: any = [];
  //   let yearLeft = endYear - startYear;
  //   let _startMonth = startMonth;

  //   for (let i = startYear; i <= endYear; i++) {
  //     let _endMonth = yearLeft !== 0 ? 12 : endMonth;
  //     for (let y = _startMonth; y <= _endMonth; y++) {
  //       const _monthlyProfitByProperty = await retrieveOwnerMonthlyProfitByProperty(i, y, propertyId, ownerId);

  //       if (_monthlyProfitByProperty) {
  //         if (!_monthlyProfitByProperty.total_profit) continue;
  //         const month = Intl.DateTimeFormat("fr-FR", { month: "long" }).format(new Date(_monthlyProfitByProperty?.date));
  //         const year = new Date(_monthlyProfitByProperty.date).getFullYear();
  //         const formattedDate = `${month.charAt(0).toUpperCase() + month.substring(1)} ${year}`;

  //         _monthlyProfitByProperty.formattedDate = formattedDate;
  //         _profitsByPropertyByPeriod.push(_monthlyProfitByProperty);
  //       }
  //     }
  //     yearLeft--;
  //     _startMonth = 1;
  //   }

  //   return { profitsByPropertyByPeriod: _profitsByPropertyByPeriod };
  // }

  // async function retrieveOwnerProfitsByPeriod(startYear, startMonth, endYear, endMonth, ownerId) {
  //   let _profitsByPeriod: any = [];
  //   let _chartData: any = [];
  //   let yearLeft = endYear - startYear;
  //   let _startMonth = startMonth;

  //   for (let i = startYear; i <= endYear; i++) {
  //     let _endMonth = yearLeft !== 0 ? 12 : endMonth;
  //     for (let y = _startMonth; y <= _endMonth; y++) {
  //       const _monthlyProfit = await retrieveOwnerMonthlyProfit(i, y, ownerId);
  //       if (_monthlyProfit) {
  //         const month = Intl.DateTimeFormat("fr-FR", { month: "long" }).format(new Date(_monthlyProfit.date));
  //         const year = new Date(_monthlyProfit.date).getFullYear();
  //         const formattedDate = `${month.charAt(0).toUpperCase() + month.substring(1)} ${year}`;

  //         _monthlyProfit.formattedDate = formattedDate;

  //         // // console.log("retrieveOwnerProfitsByPeriod: ", _monthlyProfit);
  //         _profitsByPeriod.push(_monthlyProfit);

  //         const chartMonth = month.charAt(0).toUpperCase() + month.substring(1);
  //         _chartData.push({ name: chartMonth, uv: _monthlyProfit.profit, amt: _monthlyProfit.profit });
  //       }
  //     }
  //     yearLeft--;
  //     _startMonth = 1;
  //   }

  //   setMonthlyProfitsByPeriod(_profitsByPeriod);
  //   setChartData(_chartData);
  // }

  // async function retrieveOwnerMonthlyProfitByProperty(year, month, propertyId, ownerId) {
  //   const _monthlyProfit = await getOwnerMonthlyProfitByProperty({
  //     year: year,
  //     month: month,
  //     propertyId: propertyId,
  //     ownerId: ownerId,
  //   });

  //   if (!_monthlyProfit) {
  //     return console.warn("No monthly profit retrieved");
  //   }

  //   return _monthlyProfit;
  // }

  // async function retrieveOwnerMonthlyProfit(year, month, ownerId) {
  //   const _monthlyProfit = await getOwnerMonthlyProfit({
  //     year: year,
  //     month: month,
  //     ownerId: ownerId,
  //   });

  //   if (!_monthlyProfit) {
  //     return console.warn("No monthly profit retrieved");
  //   }

  //   // // console.log("retrieveOwnerMonthlyProfit: ", _monthlyProfit);

  //   return _monthlyProfit;
  // }

  // OTHERS
  function handleDisplayPaymentsDetailsByProperty(propertyId) {
    setProperties((prevState) => {
      const newState = prevState.map((property) => {
        if (property.property_id === propertyId) {
          return {
            ...property,
            displayPaymentsDetails: !(property as any).displayPaymentsDetails, // ! typing null present, is the property really absent or is it a dev error ?
          };
        }

        return property;
      });

      return newState;
    });
  }

  // CSV Download
  const downloadFile = ({ data, fileName, fileType }) => {
    const blob = new Blob([data], { type: fileType });

    const a = document.createElement("a");
    a.download = fileName;
    a.href = window.URL.createObjectURL(blob);
    const clickEvt = new MouseEvent("click", {
      view: window,
      bubbles: true,
      cancelable: true,
    });
    a.dispatchEvent(clickEvt);
    a.remove();
  };

  const exportToCsv = (e) => {
    e.preventDefault();
    let headers = ["Mois,Bénéfice"];

    const _userMonthlyProfitsByPeriod = userMonthlyProfitsByPeriod.map((item) => {
      const monthName = new Date(item.date).toLocaleString("fr-FR", { month: "long" });
      return {
        month: monthName.charAt(0).toUpperCase() + monthName.slice(1),
        profit: item.total_profit,
      };
    });

    let userMonthlyProfitsByPeriodCsv = _userMonthlyProfitsByPeriod.reduce((acc, _userMonthlyProfit) => {
      const { month, profit } = _userMonthlyProfit;
      acc.push([month, profit].join(","));
      return acc;
    }, []);

    // console.log("userMonthlyProfitsByPeriodCsv: ", userMonthlyProfitsByPeriodCsv);

    downloadFile({
      data: [...headers, ...userMonthlyProfitsByPeriodCsv].join("\n"),
      fileName: "synthese-des-benefices.csv",
      fileType: "text/csv",
    });
  };

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center space-x-5">
            {/* Calendar Filter */}
            <DatePickerWithRange date={date} setDate={setDate} />
          </div>

          <button onClick={exportToCsv} className="hidden sm:flex bg-greenDK px-4 py-2 rounded-full text-white">
            Télécharger le récapitulatif .csv
          </button>
        </div>
        <Linechart benefitsSummaryData={userMonthlyProfitsByPeriod} />
        {/* <ProfitChart data={chartData} /> */}
      </div>
      <button onClick={exportToCsv} className="sm:hidden bg-greenDK px-4 py-2 rounded-full text-white">
        Télécharger le récapitulatif .csv
      </button>
      <div>
        <div className="w-full grid sm:grid-cols-2 gap-8 items-center mb-5">
          {/* Search filter */}
          {/* <div className="flex items-center border border-gray-500 rounded-full overflow-hidden">
            <input className="w-full border-none outline-none focus:outline-none" type="text" placeholder="Rechercher..." />
            <button className="p-2 h-full">
              <MagnifyingGlassIcon className="w-6" />
            </button>
          </div> */}
        </div>
        <div className="space-y-5">
          {properties.map((property) => (
            <PropertySummaryFinances
              key={property.property_id}
              property={property}
              handleDisplayPaymentsDetailsByProperty={() => handleDisplayPaymentsDetailsByProperty(property.property_id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function PropertySummaryFinances({ property, handleDisplayPaymentsDetailsByProperty }) {
  return (
    <div className={`rounded-[8px] border ${property?.gainsByPropertyByPeriod?.length > 0 ? "pb-7" : ""}`}>
      <div>
        <div
          className={`flex flex-col sm:flex-row justify-between  ${
            property?.gainsByPropertyByPeriod?.length > 0 ? "border-b" : ""
          }`}
        >
          <Link
            href={{
              pathname: `/user/owner/properties/${property.property_id}`,
            }}
            className="w-full border-r"
          >
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-7 p-7">
              {property?.property_medias[0]?.image_filepath ? (
                <Image
                  src={`${SUPABASE_PUBLIC_STORAGE_URL}/properties/${property.property_medias[0].image_filepath}`}
                  alt={property.property_medias[0].description}
                  width={100}
                  height={100}
                  className="w-full sm:w-1/3 sm:h-52"
                />
              ) : null}
              <div className="sm:space-y-1">
                <p className="text-lg sm:text-xl text-greenDK">{property.address}</p>
                <p className="text-lg sm:text-xl">{property.details}</p>
                <p className="text-lg sm:text-xl text-grayDK">{property.floor}</p>
              </div>
            </div>
          </Link>
          {property?.gainsByPropertyByPeriod?.length > 0 ? (
            <div className="sm:w-1/2 mx-7 mb-7 sm:m-7 flex flex-col gap-2 justify-between">
              <div className="flex items-center justify-between text-lg sm:text-xl">
                <p className="">Statut des paiements: </p>
                <p className="text-greenDK">{property?.currentMonthPaymentsStatus?.status}</p>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-1 h-8 sm:h-full bg-greenDK" />
                <p className="text-lg leading-none">{property?.currentMonthPaymentsStatus?.note}</p>
              </div>
            </div>
          ) : (
            <div className="sm:w-1/2 mx-7 mb-7 sm:m-7 flex flex-col gap-2 justify-between">
              <p className="text-lg sm:text-xl">Vous n'avez reçu aucun paiement à ce jour.</p>
            </div>
          )}
        </div>

        {property?.gainsByPropertyByPeriod?.length > 0 ? (
          <div>
            {/* <div className="text-lg sm:text-xl p-7 flex flex-col sm:flex-row items-start sm:items-center gap-2">
              <h3 className="font-semibold">Location du</h3>
              <Comboboxes data={locationsPeriod} width="w-[295px]" />
            </div> */}

            <div className="px-7 mt-7 gap-4 text-center h-full">
              {/* <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 text-lg sm:text-xl  justify-center mb-4">
                <p className="font-semibold">Paiements effectués par</p>
                <Comboboxes data={tenantsNames} width="w-[230px]" />
              </div> */}

              <div className="flex flex-col sm:flex-row justify-center">
                <div className="flex  overflow-x-auto">
                  {property?.gainsByPropertyByPeriod?.map((gainsByPropertyByMonth, i) => (
                    <div key={`gainsByPropertyByMonth-${i}`} className="h-72">
                      {/* <div key={`gainsByPropertyByMonth-${i}`}> */}
                      {gainsByPropertyByMonth?.map((gainByPropertyByMonth) => (
                        <div
                          key={`${gainByPropertyByMonth.payment_id}-${i}}`}
                          className={`${gainByPropertyByMonth.type.color} ${gainByPropertyByMonth.type.textColor} p-2 text-center w-52 flex items-center justify-center`}
                          style={gainByPropertyByMonth.type.height}
                        >
                          <div key={gainByPropertyByMonth.amount}>
                            <p>{gainByPropertyByMonth.amount}€</p>
                          </div>
                        </div>
                      ))}
                      <div className="w-52 text-center m-2 text-grayDK">
                        <p>{gainsByPropertyByMonth[0]?.formattedDate}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-1 mt-5 sm:mt-0">
                  {property?.typeOfGains?.map((typeOfGain) => (
                    <div key={typeOfGain.name} className="flex items-center space-x-2">
                      <div className={`w-7 h-5  ${typeOfGain.color} rounded-[2px]`} />
                      <p>{typeOfGain.name}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div
                onClick={handleDisplayPaymentsDetailsByProperty}
                className="flex items-center space-x-1 cursor-pointer justify-center pt-10"
              >
                <h3 className="underline">Afficher le détail des versements</h3>
                {property.displayPaymentsDetails ? (
                  <ChevronUpIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
                ) : (
                  <ChevronDownIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
                )}
              </div>

              {property.displayPaymentsDetails ? (
                <div className="mt-5">
                  <Table>
                    <TableHeader className="bg-gray-200 text-md">
                      <TableRow className="hover:bg-gray-200">
                        <TableHead className="font-semibold text-[#646464] text-center">Date du prélèvement</TableHead>
                        <TableHead className="font-semibold text-[#646464] text-center">Montant</TableHead>
                        <TableHead className="font-semibold text-[#646464] text-center">Type</TableHead>
                        <TableHead className="font-semibold text-[#646464] text-center">Description</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {property?.gainsByPropertyByPeriod
                        ?.slice(0)
                        .reverse()
                        .map((gainsByPropertyByMonth, i) =>
                          gainsByPropertyByMonth?.map((gainByPropertyByMonth) => (
                            <TableRow className="hover:bg-gray-50" key={`${gainByPropertyByMonth.payment_id}-${i}}`}>
                              <TableCell className="font-semibold">{gainByPropertyByMonth.formattedDate}</TableCell>
                              <TableCell>{gainByPropertyByMonth.amount}€</TableCell>
                              <TableCell>{gainByPropertyByMonth.type.name}</TableCell>
                              <TableCell>{gainByPropertyByMonth.note}</TableCell>
                            </TableRow>
                          ))
                        )}
                    </TableBody>
                  </Table>
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
