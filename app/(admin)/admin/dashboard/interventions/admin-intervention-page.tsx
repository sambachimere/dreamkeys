"use client";

import { useMemo } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { ChevronRight, Wrench } from "lucide-react";

import { InterventionWithAllRelations } from "@/services/client/intervention-service";
import { getInterventionStatusInfo, getToneBadgeClasses } from "@/lib/intervention-status";
import { formatCurrency, formatSurface } from "@/lib/formatters";
import { cn, fromIncidentTypeToText } from "@/lib/utils";
import { IncidentTypes } from "@/types/database/incident-types";

export const AdminInterventionPage = ({
  allInterventions = [],
}: {
  session?: any;
  allInterventions?: any[];
}) => {
  const sortedInterventions = useMemo(() => {
    return [...(allInterventions || [])].sort(
      (a: any, b: any) =>
        new Date(b.intervention_created_at || b.created_at || 0).getTime() -
        new Date(a.intervention_created_at || a.created_at || 0).getTime(),
    );
  }, [allInterventions]);

  const openCount = sortedInterventions.filter((i) => !getInterventionStatusInfo(i).isClosed).length;
  const closedCount = sortedInterventions.length - openCount;

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 text-darkBlueDK sm:px-6 lg:px-8 lg:py-8">
      <header className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">Interventions</h1>
          <p className="text-sm text-slate-500">
            Suivez les incidents déclarés, la validation des devis et le règlement des factures artisans.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium tabular-nums">
          <span className="inline-flex items-center rounded-md bg-amber-50 px-2.5 py-1 text-amber-700">
            {openCount} en cours
          </span>
          <span className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-1 text-emerald-700">
            {closedCount} clôturée{closedCount > 1 ? "s" : ""}
          </span>
        </div>
      </header>

      {sortedInterventions.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-white px-6 py-14 text-center shadow-surface">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-darkBlueDK">
            <Wrench className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-4 text-base font-semibold text-darkBlueDK">Aucune intervention enregistrée</p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-surface">
          <div className="hidden grid-cols-[minmax(220px,2fr)_1.2fr_1.6fr_110px_90px] items-center gap-4 border-b border-slate-200/80 bg-slate-50/70 px-5 py-3 text-xs font-medium text-slate-500 md:grid">
            <span>Logement</span>
            <span>Incident</span>
            <span>Statut</span>
            <span>Déclaré le</span>
            <span className="text-right">Action</span>
          </div>

          <div className="divide-y divide-slate-100">
            {sortedInterventions.map((item: any) => {
              const statusInfo = getInterventionStatusInfo(item);
              const address = item.address || item.properties?.address || "Logement DreamKeys";
              const surface = item.surface ?? item.properties?.surface;
              const rent = item.rent ?? item.properties?.rent;
              const floorNb = item.floor_nb ?? item.properties?.floor_nb;
              const floorLabel =
                floorNb === 0 ? "RDC" : typeof floorNb === "number" && floorNb > 0 ? `${floorNb}e étage` : null;
              const createdAt = item.intervention_created_at || item.created_at;

              return (
                <Link
                  key={item.intervention_id}
                  href={`/admin/dashboard/interventions/${item.intervention_id}`}
                  className="group grid grid-cols-1 items-center gap-4 px-5 py-4 transition-colors hover:bg-slate-50/80 md:grid-cols-[minmax(220px,2fr)_1.2fr_1.6fr_110px_90px]"
                >
                  <div className="min-w-0 space-y-0.5">
                    <p className="truncate text-sm font-medium text-darkBlueDK group-hover:text-pinkDK">{address}</p>
                    <p className="truncate text-xs tabular-nums text-slate-500">
                      {[
                        surface ? formatSurface(surface) : null,
                        rent ? `${formatCurrency(rent)} / mois` : null,
                        floorLabel,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-darkBlueDK">
                      {fromIncidentTypeToText(item.intervention_type as IncidentTypes) || "Maintenance"}
                    </p>
                    {item.cause ? <p className="truncate text-xs text-slate-500">{item.cause}</p> : null}
                  </div>

                  <div>
                    <span
                      className={cn(
                        "inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium",
                        getToneBadgeClasses(statusInfo.tone),
                      )}
                    >
                      {statusInfo.label}
                    </span>
                  </div>

                  <div className="text-sm tabular-nums text-slate-500">
                    {createdAt ? format(new Date(createdAt), "dd/MM/yyyy") : "—"}
                  </div>

                  <div className="flex items-center text-xs font-medium text-darkBlueDK md:justify-end">
                    <span className="inline-flex items-center gap-1 underline decoration-slate-300 underline-offset-4 group-hover:text-pinkDK">
                      <span>Détail</span>
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
