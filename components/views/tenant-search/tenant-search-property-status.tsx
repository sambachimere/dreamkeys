"use client";

import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { PropertiesWithAllRelations } from "@/services/client/properties-service";
import { ApplicationStatuses } from "@/types/database/application-statuses";
import { differenceInMonths, format } from "date-fns";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getApplicationsStatusesCountMap } from "@/lib/applications/applications-utils";

export type TenantSearchPropertyStatusProps = {
  property: PropertiesWithAllRelations;
};
export function TenantSearchPropertyStatus({ property }: TenantSearchPropertyStatusProps) {
  const pathname = usePathname();

  const propertyAvailableApplication = useMemo(() => {
    return property.applications.filter((application) => application.show_to_owner);
  }, [property.applications]);

  const propertyApplicationCountMap = useMemo(() => {
    return getApplicationsStatusesCountMap(propertyAvailableApplication);
  }, [propertyAvailableApplication]);

  const currentConfirmedApplication = useMemo(() => {
    return propertyAvailableApplication.find((application) => {
      const isCurrentPeriod =
        new Date(application.rental_start_date) <= new Date() &&
        (application.rental_end_date === null || new Date() <= new Date(application.rental_end_date));

      return application.status === ApplicationStatuses.CONFIRMED && isCurrentPeriod;
    });
  }, [propertyAvailableApplication]);

  if (!propertyAvailableApplication || !propertyAvailableApplication.length) {
    return (
      <div className="flex h-full w-full items-center justify-center gap-2">
        <p className="text-center text-sm font-semibold">Aucune candidature pour le moment</p>
      </div>
    );
  }

  if (Boolean(currentConfirmedApplication)) {
    const rentElaspedMonths = differenceInMonths(new Date(), new Date(currentConfirmedApplication.rental_start_date));
    const generatedIncome = property.rent * rentElaspedMonths;

    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-6">
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded-full bg-[#21B86E]" />
          <p className="text-sm font-semibold">
            Loué depuis {format(new Date(currentConfirmedApplication.rental_start_date), "dd/MM/yyyy")}
          </p>
        </div>

        <div className="mx-auto w-full space-y-2 rounded-md bg-white px-6 py-4 text-center font-semibold text-blackDK sm:w-fit">
          <p className="text-lg">Revenus générés</p>
          <p className="text-3xl lg:text-4xl">{generatedIncome.toLocaleString("fr")} €</p>
        </div>
      </div>
    );
  }

  if (
    propertyApplicationCountMap[ApplicationStatuses.PENDING] > 0 ||
    propertyApplicationCountMap[ApplicationStatuses.VALIDATED] > 0
  ) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-5">
        <div className="flex items-center gap-2">
          <div className="h-3 w-3 rounded-full bg-yellowDK" />
          <p className="text-sm">
            En attente de validation{" "}
            {propertyApplicationCountMap[ApplicationStatuses.PENDING] > 0 ? "de votre part" : ""}
          </p>
        </div>

        <Link className="w-full sm:w-fit" href={`${pathname}/${property.property_id}`}>
          <Button className="w-full bg-pinkDK text-sm font-semibold text-white hover:bg-pinkDK/90 sm:w-fit">
            Voir les candidatures
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center gap-2">
      <p className="text-sm">Aucune candidature pour le moment</p>
    </div>
  );
}
