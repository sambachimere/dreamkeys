"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { DateRange } from "react-day-picker";
import { startOfYear, addDays, format } from "date-fns";

import {
  ChevronDownIcon,
  ChevronUpIcon,
  Cog6ToothIcon,
  MagnifyingGlassIcon,
  HomeIcon,
  CreditCardIcon,
  ArrowsPointingOutIcon,
} from "@heroicons/react/24/outline";

import { getOwnerMonthlyGainsByProperty, getOwnerMonthlySpendingsByProperty } from "@/services/client/payments-service";
import { usePaymentsStore } from "@/stores/payments-store";
import { getUserProperties, Properties } from "@/services/client/properties-service";
import { SUPABASE_PUBLIC_STORAGE_URL } from "@/lib/supabase";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Linechart } from "@/components/ui/custom/line-chart";
import { PaymentStatus, PaymentTypes } from "@/types/database/payment";
import {
  getValidatedApplicationForProperty,
  getPaymentsByApplicationIdByPeriod,
} from "@/services/client/application-service";

import { DatePickerWithRange } from "@/components/ui/custom/date-picker-with-range";
import { cn, formatDate, formatYearMonth } from "@/lib/utils";
import {
  formatCurrency,
  formatFurnished,
  formatRoomShort,
  formatSurface,
  getFirstPropertyPhotoUrl,
} from "@/lib/formatters";

type Props = {
  user: any;
};

export function OwnerSummaryFinances({ user }: Props) {
  const [properties, setProperties] = useState<Properties["Row"][]>([]);

  const [userMonthlyProfitsByPeriod, fetchUserMonthlyProfitsByPeriod] = usePaymentsStore((state) => [
    state.userMonthlyProfitsByPeriod,
    state.fetchUserMonthlyProfitsByPeriod,
  ]);

  const [date, setDate] = useState<DateRange | undefined>({
    from: startOfYear(new Date()),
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

  useEffect(() => {
    // console.log("date:", date);
    const startDate = date?.from?.toISOString().split("T")[0];
    const endDate = date?.to?.toISOString().split("T")[0];

    const fetchData = async () => {
      const data = await fetchUserMonthlyProfitsByPeriod({
        userId: user.id,
        startDate: startDate,
        endDate: endDate,
      });
    };
    fetchData().catch(console.error);
  }, [date]);

  useEffect(() => {
    console.log("userMonthlyProfitsByPeriod: ", userMonthlyProfitsByPeriod);
  }, [userMonthlyProfitsByPeriod]);

  async function initalLoad() {
    const startDate = date?.from?.toISOString().split("T")[0];
    const endDate = date?.to?.toISOString().split("T")[0];
    await fetchUserMonthlyProfitsByPeriod({
      userId: user.id,
      startDate: startDate,
      endDate: endDate,
    });
  }

  async function retrieveOwnerProperties() {
    const _properties = await getUserProperties({ userId: user.id });
    if (!_properties) {
      return console.warn("No property retrieved");
    }
    setProperties(_properties);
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
      const monthName = new Date(item.date).toLocaleString("fr-FR", {
        month: "long",
      });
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
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center space-x-5">
            {/* Calendar Filter */}
            <DatePickerWithRange date={date} setDate={setDate} />
          </div>

          <button
            onClick={exportToCsv}
            className="hidden rounded-full border border-black px-4 py-2 text-sm transition-colors duration-300 hover:bg-black/5 sm:flex"
          >
            Télécharger le récapitulatif .csv
          </button>
        </div>
        <Linechart benefitsSummaryData={userMonthlyProfitsByPeriod} />
        {/* <ProfitChart data={chartData} /> */}
      </div>
      <button onClick={exportToCsv} className="rounded-full border border-black px-4 py-2 text-sm sm:hidden">
        Télécharger le récapitulatif .csv
      </button>
      <div>
        <div className="mb-5 grid w-full items-center gap-8 sm:grid-cols-2">
          {/* Search filter */}
          {/* <div className="flex items-center border border-gray-500 rounded-full overflow-hidden">
            <input className="w-full border-none outline-none focus:outline-none" type="text" placeholder="Rechercher..." />
            <button className="p-2 h-full">
              <MagnifyingGlassIcon className="w-6" />
            </button>
          </div> */}
        </div>
        <div className="space-y-5">
          {properties?.map((property) => (
            <PropertySummaryFinances
              key={property.property_id}
              property={property}
              // handleDisplayPaymentsDetailsByProperty={() => handleDisplayPaymentsDetailsByProperty(property.property_id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function PropertySummaryFinances({ property }) {
  const paymentTypeOrder = {
    [PaymentTypes.MANAGEMENT_FEES]: 1,
    [PaymentTypes.DIAGNOSTICS]: 2,
    [PaymentTypes.INVENTORY]: 3,
    [PaymentTypes.INTERVENTION]: 4,
    [PaymentTypes.MONTHLY_PAYMENT]: 5,
  };
  const paymentTypesColors = {
    [PaymentTypes.MANAGEMENT_FEES]: "bg-[#3D3D3D]/[.1]",
    [PaymentTypes.DIAGNOSTICS]: "bg-[#3D3D3D]/[.4]",
    [PaymentTypes.INVENTORY]: "bg-[#3D3D3D]/[.7]",
    [PaymentTypes.INTERVENTION]: "bg-[#3D3D3D]",
    [PaymentTypes.MONTHLY_PAYMENT]: "bg-[#00b28e]/[.2]",
  };
  const [validatedApplication, setValidatedApplication] = useState<any>(null);
  const [groupedPayments, setGroupedPayments] = useState<any>([]);
  const [showPaymentsDetails, setShowPaymentsDetails] = useState(false);

  useEffect(() => {
    initialLoad();
  }, []);

  async function initialLoad() {
    const _validateApplication = (await getValidatedApplicationForProperty({
      propertyId: property.property_id,
      ownerId: property.owner_id,
    })) as any;

    console.log("PropertySummaryFinances -> validated application", _validateApplication);

    if (!_validateApplication) {
      return console.warn("No validated application retrieved");
    }

    const _paymentsByPeriod = await getPaymentsByApplicationIdByPeriod({
      applicationId: _validateApplication?.application_id,
      startDate: _validateApplication?.application_rental_start_date,
      endDate: _validateApplication?.application_rental_end_date || new Date().toISOString(),
    });

    // console.log("PropertySummaryFinances -> payments by period", _paymentsByPeriod);
    const groupedPaymentsWithTotals = groupPaymentsByMonthAndYear(_paymentsByPeriod);
    console.log("groupedPaymentsWithTotals: ", groupedPaymentsWithTotals);

    // console.log(groupedPayments);

    setValidatedApplication(_validateApplication);
    setGroupedPayments(groupedPaymentsWithTotals);
  }

  function groupPaymentsByMonthAndYear(payments) {
    const grouped = payments?.reduce((acc, payment) => {
      const yearMonth = `${payment.payment_year}-${String(payment.payment_month).padStart(2, "0")}`;
      if (!acc[yearMonth]) {
        acc[yearMonth] = [];
      }

      switch (payment.payment_type) {
        case PaymentTypes.MONTHLY_PAYMENT:
          payment.jsxInfos = {
            name: payment.payment_type,
            color: paymentTypesColors[payment.payment_type],
          };
          break;
        case PaymentTypes.INTERVENTION:
          payment.jsxInfos = {
            name: payment.payment_type,
            color: paymentTypesColors[payment.payment_type],
            textColor: "text-white",
          };
          break;
        case PaymentTypes.INVENTORY:
          payment.jsxInfos = {
            name: payment.payment_type,
            color: paymentTypesColors[payment.payment_type],
            textColor: "text-white",
          };
          break;
        case PaymentTypes.DIAGNOSTICS:
          payment.jsxInfos = {
            name: payment.payment_type,
            color: paymentTypesColors[payment.payment_type],
            textColor: "text-white",
          };
          break;
        case PaymentTypes.MANAGEMENT_FEES:
          payment.jsxInfos = {
            name: payment.payment_type,
            color: paymentTypesColors[payment.payment_type],
          };
          break;
      }

      acc[yearMonth].push(payment);
      return acc;
    }, {});

    // Calculate total amount for each group
    const totals =
      grouped &&
      Object.keys(grouped).map((yearMonth) => {
        const totalAmount = grouped[yearMonth].reduce((sum, payment) => sum + payment.payment_amount, 0);
        return {
          yearMonth,
          totalAmount,
          payments: grouped[yearMonth],
        };
      });

    return totals;
  }

  function displayMonthlyPaymentsStatus(monthlyPaymentsStatus) {
    switch (monthlyPaymentsStatus?.status) {
      case PaymentStatus.DONE:
        return (
          <StatusCard
            monthlyPaymentsStatus={monthlyPaymentsStatus}
            statusBadgeStyle={"bg-greenDK text-white"}
            noteDotStyle={"bg-greenDK"}
          />
        );
      case PaymentStatus.CALL:
        return (
          <StatusCard
            monthlyPaymentsStatus={monthlyPaymentsStatus}
            statusBadgeStyle={"bg-blue-500 text-white"}
            noteDotStyle={"bg-blue-500"}
          />
        );
      case PaymentStatus.FIRST_RECOVERY:
        return (
          <StatusCard
            monthlyPaymentsStatus={monthlyPaymentsStatus}
            statusBadgeStyle={"bg-blue-500 text-white"}
            noteDotStyle={"bg-blue-500"}
          />
        );
      default:
        return (
          <StatusCard
            monthlyPaymentsStatus={{ status: "Aucuns", note: "Aucunes transactions effectuées à ce jour." }}
            statusBadgeStyle={"bg-yellowDK"}
            noteDotStyle={"bg-yellowDK"}
          />
        );
    }
  }

  return (
    <div
      className={`h-full rounded-[16px] border bg-cardLightGrayDK ${property?.gainsByPropertyByPeriod?.length > 0 ? "pb-7" : ""}`}
    >
      <div
        className={`flex flex-col items-center justify-between lg:flex-row xl:h-[255px] ${
          property?.gainsByPropertyByPeriod?.length > 0 ? "border-b" : ""
        }`}
      >
        <Link
          href={{
            pathname: `/user/owner/properties/${property.property_id}`,
          }}
          className="w-full"
        >
          <div className="flex h-full flex-col gap-4 p-5 sm:flex-row sm:gap-6 md:p-7">
            {property?.property_medias?.[0]?.image_filepath || (Array.isArray(property?.property_photos) && property.property_photos.length > 0) ? (
              <Image
                src={
                  property?.property_medias?.[0]?.image_filepath
                    ? `${SUPABASE_PUBLIC_STORAGE_URL}/properties/${property.property_medias[0].image_filepath}`
                    : getFirstPropertyPhotoUrl(property.property_photos)
                }
                alt={property?.property_medias?.[0]?.description || property.webpage_title || property.address}
                width={320}
                height={208}
                className="h-44 w-full rounded-2xl object-cover object-center sm:h-48 sm:w-1/2 md:w-1/3 lg:min-w-[220px]"
              />
            ) : (
              <div className="flex h-44 w-full flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center text-slate-600 sm:h-48 sm:w-1/2 md:w-1/3 lg:min-w-[220px]">
                <Cog6ToothIcon className="h-8 w-8 shrink-0 text-slate-400" aria-hidden="true" />
                <h3 className="text-sm font-medium md:text-base">Annonce en cours de création par DreamKeys</h3>
              </div>
            )}
            <div className="flex h-full flex-col justify-center gap-2.5 text-sm">
              <p className="text-base font-semibold text-darkBlueDK md:text-lg">{property.address}</p>
              <div className="flex items-center gap-3 text-slate-600">
                <HomeIcon className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <p>
                  {formatRoomShort(property.number_of_rooms)} · {formatFurnished(property.furnished)}
                </p>
              </div>
              <div className="flex items-start gap-3 tabular-nums">
                <CreditCardIcon className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-darkBlueDK">{formatCurrency(property.rent)} / mois</p>
                  {property.charges ? (
                    <p className="text-xs text-slate-500">Dont {formatCurrency(property.charges)} de charges</p>
                  ) : null}
                </div>
              </div>
              <div className="flex items-center gap-3 tabular-nums text-slate-600">
                <ArrowsPointingOutIcon className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                <p>{formatSurface(property.surface)}</p>
              </div>
            </div>
          </div>
        </Link>
        <div className="h-full w-full px-5 pb-5 md:px-7 md:pb-7 lg:w-1/2 lg:p-7">
          {displayMonthlyPaymentsStatus(property?.monthly_payment_status)}
        </div>
      </div>
      {/* {property?.gainsByPropertyByPeriod?.length > 0 ? ( */}
      {groupedPayments?.length > 0 ? (
        <div>
          <div className="flex flex-col items-start gap-2 p-7 text-lg sm:flex-row sm:items-center sm:text-2xl">
            <h3 className="">Location</h3>
            <p className="text-greenDK underline">
              du {formatDate(validatedApplication?.application_rental_start_date)} au{" "}
              {validatedApplication?.application_rental_end_date
                ? formatDate(validatedApplication?.application_rental_end_date)
                : formatDate(Date.now())}
            </p>

            {/* TODO: */}
            {/* <Comboboxes data={locationsPeriod} width="w-[295px]" /> */}
          </div>

          <div className="h-full gap-4 px-5 text-center">
            {/* <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 text-lg sm:text-xl  justify-center mb-4">
                <p className="font-semibold">Paiements effectués par</p>
                <Comboboxes data={tenantsNames} width="w-[230px]" />
              </div> */}

            <div className="flex flex-col justify-center sm:flex-row sm:gap-3">
              <div className="flex w-full overflow-x-auto">
                {groupedPayments?.map((payments, i) => (
                  <div key={`gainsByPropertyByMonth-${i}`} className="flex flex-col items-center gap-1">
                    {/* <div key={`gainsByPropertyByMonth-${i}`}> */}
                    {payments.payments
                      ?.sort((a, b) => paymentTypeOrder[a.payment_type] - paymentTypeOrder[b.payment_type])
                      .map((payment) => (
                        <div
                          key={`${payment.payment_id}-${i}}`}
                          className={`${payment.jsxInfos.color} ${payment.jsxInfos.textColor} flex w-52 items-center justify-center p-3 text-center`}
                          style={{
                            height: `${Math.round((payment.payment_amount / payments.totalAmount) * 100)}%`,
                          }}
                        >
                          <div key={payment.payment_amount}>
                            <p>{payment.payment_amount}€</p>
                          </div>
                        </div>
                      ))}
                    <div className="mx-2 my-1 w-52 text-center text-grayDK">
                      <p>{formatYearMonth(payments.yearMonth)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex w-fit flex-col gap-1 sm:mt-0">
                {Object.entries(paymentTypeOrder).map(([paymentType, order]) => (
                  <div key={paymentType} className="flex items-center gap-2">
                    <div className={`h-5 w-7 ${paymentTypesColors[paymentType]} rounded-[2px]`} />
                    <p className="sm:whitespace-nowrap">{paymentType}</p>
                  </div>
                ))}
              </div>
            </div>

            <div
              // onClick={handleDisplayPaymentsDetailsByProperty}
              onClick={() => setShowPaymentsDetails(!showPaymentsDetails)}
              className="flex cursor-pointer items-center justify-center space-x-1 py-5"
            >
              <h3 className="underline">Afficher le détail des versements</h3>
              {/* {property.displayPaymentsDetails ? ( */}
              {showPaymentsDetails ? (
                <ChevronUpIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDownIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
              )}
            </div>

            {/* {property.displayPaymentsDetails ? ( */}
            {showPaymentsDetails ? (
              <div className="">
                <Table>
                  <TableHeader className="text-md bg-gray-200">
                    <TableRow className="hover:bg-gray-200">
                      <TableHead className="text-center font-semibold text-[#646464]">Date</TableHead>
                      <TableHead className="text-center font-semibold text-[#646464]">Montant</TableHead>
                      <TableHead className="text-center font-semibold text-[#646464]">Compte bénéficiaire</TableHead>
                      <TableHead className="text-center font-semibold text-[#646464]">Type</TableHead>
                      <TableHead className="text-center font-semibold text-[#646464]">Note</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {groupedPayments
                      ?.flatMap((group) => group.payments)
                      .sort((a, b) => new Date(b.payment_date).getTime() - new Date(a.payment_date).getTime())
                      .map((payment, i) => (
                        <TableRow className="hover:bg-gray-50" key={`${payment.payment_id}-${i}`}>
                          <TableCell className="font-semibold">{formatDate(payment.payment_date)}</TableCell>
                          <TableCell>{payment.payment_amount}€</TableCell>
                          <TableCell>{payment.payment_beneficiary_account?.account_owner}</TableCell>
                          <TableCell>{payment.payment_type}</TableCell>
                          <TableCell>{payment.payment_note}</TableCell>
                        </TableRow>
                      ))}
                  </TableBody>

                  {/* <TableBody>
                      {groupedPayments?.map((payments, i) =>
                        payments.payments.map((payment) => (
                          <TableRow className="hover:bg-gray-50" key={`${payment.payment_id}-${i}}`}>
                            <TableCell className="font-semibold">{formatDate(payment.payment_date)}</TableCell>
                            <TableCell>{payment.payment_amount}€</TableCell>
                            <TableCell>{payment.payment_beneficiary_account?.account_owner}</TableCell>
                            <TableCell>{payment.payment_type}</TableCell>
                            <TableCell>{payment.payment_note}</TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody> */}
                  {/* <TableBody>
                      {property?.gainsByPropertyByPeriod
                        ?.slice(0)
                        .reverse()
                        .map((gainsByPropertyByMonth, i) =>
                          gainsByPropertyByMonth?.map((gainByPropertyByMonth) => (
                            <TableRow className="hover:bg-gray-50" key={`${gainByPropertyByMonth.payment_id}-${i}}`}>
                              <TableCell className="font-semibold">{gainByPropertyByMonth.formattedDate}</TableCell>
                              <TableCell>{gainByPropertyByMonth.amount}€</TableCell>
                              <TableCell>{gainByPropertyByMonth.beneficiary_account?.account_owner}€</TableCell>
                              <TableCell>{gainByPropertyByMonth.type.name}</TableCell>
                              <TableCell>{gainByPropertyByMonth.note}</TableCell>
                            </TableRow>
                          ))
                        )}
                    </TableBody> */}
                </Table>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function StatusCard({ monthlyPaymentsStatus, statusBadgeStyle, noteDotStyle }) {
  return (
    <div className="flex h-full flex-col justify-between gap-5 rounded-[16px] border border-[#C2C2C2] bg-white p-5 sm:p-7">
      <div className="flex flex-col items-center gap-3 text-center text-lg sm:text-xl">
        <p className="font-semibold">Statut des paiements</p>
        <div
          className={cn(
            "h-fit w-fit rounded-full bg-yellowDK px-4 py-2 text-center text-base font-semibold",
            statusBadgeStyle,
          )}
        >
          <p>{monthlyPaymentsStatus?.status}</p>
        </div>
      </div>
      <div className="flex items-center justify-center text-center">
        <div className="flex items-center gap-2 lg:flex-col 2xl:flex-row">
          <div className={cn("h-3 w-3 rounded-full bg-yellowDK", noteDotStyle)} />
          <p className="text-xs leading-none sm:text-base lg:text-sm">{monthlyPaymentsStatus?.note}</p>
        </div>
      </div>
    </div>
  );
}
