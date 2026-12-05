"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { differenceInMonths, format } from "date-fns";

import { Button } from "@/components/ui/button";
import { PropertiesWithAllRelations } from "@/services/client/properties-service";
import { ApplicationStatuses } from "@/types/database/application-statuses";
import { getApplicationsStatusesCountMap } from "@/lib/applications/applications-utils";
import { formatCurrency } from "@/lib/formatters";

export type TenantSearchPropertyStatusProps = {
  property: PropertiesWithAllRelations;
};

export function TenantSearchPropertyStatus({ property }: TenantSearchPropertyStatusProps) {
  const pathname = usePathname();

  const propertyAvailableApplication = useMemo(() => {
    return (property.applications || []).filter((application) => application.show_to_owner);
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

  if (currentConfirmedApplication) {
    const months = Math.max(1, differenceInMonths(new Date(), new Date(currentConfirmedApplication.rental_start_date)));
    const generatedIncome = (property.rent || 0) * months;

    return (
      <div className="flex h-full flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-500">Statut locatif</span>
            <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
              Loué
            </span>
          </div>
          <p className="text-sm font-medium text-darkBlueDK">
            En location depuis le {format(new Date(currentConfirmedApplication.rental_start_date), "dd/MM/yyyy")}
          </p>
          <p className="text-xs text-slate-500 tabular-nums">
            Revenus générés&nbsp;:{" "}
            <span className="font-semibold text-emerald-700">{formatCurrency(generatedIncome)}</span>
          </p>
        </div>

        <Button
          asChild
          size="sm"
          variant="outline"
          className="h-9 w-full rounded-lg border-slate-200 bg-white text-xs font-medium text-darkBlueDK hover:bg-slate-50"
        >
          <Link href={`/user/owner/properties/${property.property_id}/finances`}>Voir les revenus</Link>
        </Button>
      </div>
    );
  }

  const activeCandidates =
    (propertyApplicationCountMap[ApplicationStatuses.PENDING] || 0) +
    (propertyApplicationCountMap[ApplicationStatuses.VALIDATED] || 0);

  if (activeCandidates > 0) {
    return (
      <div className="flex h-full flex-col justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-500">Candidatures</span>
            <span className="inline-flex items-center rounded-md bg-amber-50 px-2 py-0.5 text-xs font-medium tabular-nums text-amber-700">
              {activeCandidates} dossier{activeCandidates > 1 ? "s" : ""}
            </span>
          </div>
          <p className="text-sm text-slate-600">
            {propertyApplicationCountMap[ApplicationStatuses.PENDING] > 0
              ? "En attente de votre validation sur les dossiers vérifiés."
              : "Candidature validée — signature du bail en cours."}
          </p>
        </div>

        <Button
          asChild
          size="sm"
          className="h-9 w-full rounded-lg bg-darkBlueDK text-xs font-medium text-white hover:bg-darkBlueDK/90"
        >
          <Link href={`${pathname}/${property.property_id}`}>Consulter les candidatures</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-center">
      <p className="text-sm text-slate-500">Aucune candidature pour le moment.</p>
    </div>
  );
}
