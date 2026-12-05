"use client";

import Link from "next/link";
import { useMemo } from "react";
import { ExternalLink, Home, Maximize2, Wallet } from "lucide-react";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ApplicationStatuses } from "@/types/database/application-statuses";
import { PropertiesWithAllRelations } from "@/services/client/properties-service";
import { Tenants } from "@/services/client/tenant-service";
import { TenantFilesWithAllRelations } from "@/services/client/tenant-files-service";
import {
  formatCurrency,
  formatFurnished,
  formatRoomShort,
  formatSurface,
  getFirstPropertyPhotoUrl,
} from "@/lib/formatters";

export type PropertyCardProps = {
  property: PropertiesWithAllRelations;
};

export function AdminPropertyWithApplicationsCard({ property }: PropertyCardProps) {
  const coverPhotoUrl = useMemo(
    () => getFirstPropertyPhotoUrl(property?.property_photos),
    [property?.property_photos],
  );

  function renderApplicationStatusBadge(status?: string | null) {
    switch (status) {
      case ApplicationStatuses.PENDING:
        return (
          <span className="inline-flex whitespace-nowrap rounded-md bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700">
            En attente
          </span>
        );
      case ApplicationStatuses.VALIDATED:
        return (
          <span className="inline-flex whitespace-nowrap rounded-md bg-sky-50 px-2 py-0.5 text-xs font-medium text-sky-700">
            Validée
          </span>
        );
      case ApplicationStatuses.CONFIRMED:
        return (
          <span className="inline-flex whitespace-nowrap rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
            Bail confirmé
          </span>
        );
      case ApplicationStatuses.REFUSED:
        return (
          <span className="inline-flex whitespace-nowrap rounded-md bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700">
            Refusée
          </span>
        );
      default:
        return (
          <span className="inline-flex whitespace-nowrap rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
            En cours
          </span>
        );
    }
  }

  const applications = property?.applications || [];

  const { pendingCount, refusedCount, validatedCount, confirmedCount } = useMemo(() => {
    return applications.reduce(
      (acc, app) => {
        if (app.status === ApplicationStatuses.PENDING) acc.pendingCount += 1;
        else if (app.status === ApplicationStatuses.REFUSED) acc.refusedCount += 1;
        else if (app.status === ApplicationStatuses.VALIDATED) acc.validatedCount += 1;
        else if (app.status === ApplicationStatuses.CONFIRMED) acc.confirmedCount += 1;
        return acc;
      },
      { pendingCount: 0, refusedCount: 0, validatedCount: 0, confirmedCount: 0 },
    );
  }, [applications]);

  function getGuarantors(tenantFile?: TenantFilesWithAllRelations | null) {
    return (tenantFile?.tenants || []).flatMap((t) => t?.guarantors || []);
  }

  function getTenantsTotalSalaries(tenants?: Tenants["Row"][] | null) {
    return (tenants || []).reduce((cumul, t) => cumul + (Number(t?.salary) || 0), 0);
  }

  function formatGuarantorCoverage(tenantFile?: TenantFilesWithAllRelations | null): string {
    const guarantors = getGuarantors(tenantFile);
    if (guarantors.length === 0) return "—";
    const totalSalary = guarantors.reduce((sum, g) => sum + (Number(g?.salary) || 0), 0);
    if (totalSalary > 0) return formatCurrency(totalSalary);
    const thirdParty = guarantors.find((g) => g?.thirdparty_name)?.thirdparty_name;
    if (thirdParty === "GARANT_ME") return "Garantme";
    if (thirdParty) return thirdParty;
    return "Caution vérifiée";
  }

  const hasApplications = applications.length > 0;

  return (
    <article className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-surface">
      <div className="flex flex-col border-b border-slate-200/80 lg:flex-row">
        <div className="flex flex-1 flex-col gap-4 p-5 sm:flex-row">
          <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-lg bg-slate-100 sm:aspect-auto sm:h-40 sm:w-56">
            {coverPhotoUrl ? (
              <img
                src={coverPhotoUrl}
                className="h-full w-full object-cover"
                alt={property.webpage_title || property.address}
              />
            ) : null}
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-medium tabular-nums text-slate-400">
                Réf. DK-{property.reference} · Propriétaire&nbsp;: {property.profiles?.first_name || ""}{" "}
                {property.profiles?.last_name || "—"}
              </p>
              <h2 className="text-base font-semibold tracking-tight text-darkBlueDK">
                {property.webpage_title || property.address}
              </h2>
              <p className="text-xs text-slate-500">{property.address}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-medium tabular-nums text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Home className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {formatRoomShort(property.number_of_rooms)} · {formatFurnished(property.furnished)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Maximize2 className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {formatSurface(property.surface)}
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-darkBlueDK">
                <Wallet className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {formatCurrency(property.rent)} / mois HC
                {property.charges ? ` (+ ${formatCurrency(property.charges)} ch.)` : ""}
              </span>
            </div>

            <div>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="h-8 rounded-lg border-slate-200 bg-white px-3 text-xs font-medium text-darkBlueDK hover:bg-slate-50"
              >
                <a
                  href={`/appartements/${property?.webpage_slug}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5"
                >
                  <span>Voir l&apos;annonce publique</span>
                  <ExternalLink className="h-3 w-3 text-slate-400" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-slate-200/80 bg-slate-50/50 p-5 lg:w-72 lg:border-l lg:border-t-0">
          <div className="space-y-2">
            <p className="text-xs font-medium text-slate-500">Statut des candidatures</p>
            {confirmedCount > 0 ? (
              <span className="inline-flex whitespace-nowrap rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                Bail actif
              </span>
            ) : validatedCount > 0 ? (
              <span className="inline-flex whitespace-nowrap rounded-md bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-700">
                Candidature retenue · signature
              </span>
            ) : pendingCount > 0 ? (
              <span className="inline-flex whitespace-nowrap rounded-md bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">
                {pendingCount} candidature{pendingCount > 1 ? "s" : ""} en attente
              </span>
            ) : (
              <span className="inline-flex whitespace-nowrap rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                Aucune candidature active
              </span>
            )}

            {(confirmedCount > 0 || validatedCount > 0) && pendingCount > 0 ? (
              <p className="text-xs text-slate-500">
                {pendingCount} autre{pendingCount > 1 ? "s" : ""} candidature{pendingCount > 1 ? "s" : ""} en attente
              </p>
            ) : null}
            {refusedCount > 0 ? (
              <p className="text-xs text-slate-500">
                {refusedCount} candidature{refusedCount > 1 ? "s" : ""} refusée{refusedCount > 1 ? "s" : ""}
              </p>
            ) : null}
          </div>

          {hasApplications ? (
            <Button
              asChild
              size="sm"
              className="h-9 w-full rounded-lg bg-darkBlueDK text-xs font-medium text-white hover:bg-darkBlueDK/90"
            >
              <Link href={`/admin/dashboard/applications/${property?.webpage_slug}`}>
                Voir les candidatures ({applications.length})
              </Link>
            </Button>
          ) : null}
        </div>
      </div>

      <div className="p-5">
        {hasApplications ? (
          <div className="overflow-x-auto rounded-lg border border-slate-200/80">
            <Table>
              <TableHeader className="bg-slate-50/70">
                <TableRow className="hover:bg-slate-50/70">
                  <TableHead className="px-4 text-xs font-medium text-slate-500">Dossier</TableHead>
                  <TableHead className="px-4 text-xs font-medium text-slate-500">Locataires</TableHead>
                  <TableHead className="px-4 text-xs font-medium text-slate-500">Revenus locataires</TableHead>
                  <TableHead className="px-4 text-xs font-medium text-slate-500">Garants</TableHead>
                  <TableHead className="px-4 text-xs font-medium text-slate-500">Garantie</TableHead>
                  <TableHead className="px-4 text-xs font-medium text-slate-500">Statut</TableHead>
                  <TableHead className="px-4 text-right text-xs font-medium text-slate-500">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {applications.map((application, i) => (
                  <TableRow key={`application_summary-${application?.application_id || i}`} className="border-slate-100">
                    <TableCell className="whitespace-nowrap px-4 py-3 text-sm font-medium text-darkBlueDK">
                      {application?.name || "Candidat"}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-sm tabular-nums text-slate-600">
                      {application?.tenant_files?.tenants?.length ?? 0}
                    </TableCell>
                    <TableCell className="whitespace-nowrap px-4 py-3 text-sm font-medium tabular-nums text-darkBlueDK">
                      {formatCurrency(getTenantsTotalSalaries(application?.tenant_files?.tenants))}
                    </TableCell>
                    <TableCell className="px-4 py-3 text-sm tabular-nums text-slate-600">
                      {getGuarantors(application?.tenant_files).length}
                    </TableCell>
                    <TableCell className="whitespace-nowrap px-4 py-3 text-sm font-medium tabular-nums text-slate-700">
                      {formatGuarantorCoverage(application?.tenant_files)}
                    </TableCell>
                    <TableCell className="px-4 py-3">{renderApplicationStatusBadge(application?.status)}</TableCell>
                    <TableCell className="px-4 py-3 text-right">
                      <Link
                        href={`/admin/dashboard/applications/${property?.webpage_slug}/application/${application?.application_id}`}
                        className="text-xs font-medium text-darkBlueDK underline decoration-slate-300 underline-offset-4 hover:text-pinkDK"
                      >
                        Consulter
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <p className="text-sm text-slate-500">Aucune candidature déposée pour ce logement pour le moment.</p>
        )}
      </div>
    </article>
  );
}
