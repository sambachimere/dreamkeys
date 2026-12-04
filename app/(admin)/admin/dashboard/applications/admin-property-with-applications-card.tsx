"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { CheckCircle2, Clock, Home, Euro, Maximize2, ExternalLink } from "lucide-react";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ApplicationStatuses } from "@/types/database/application-statuses";
import {
  PropertiesWithAllRelations,
  getPublicPropertyPhotosFromStorage,
} from "@/services/client/properties-service";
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
  const fallbackPhoto = useMemo(
    () => getFirstPropertyPhotoUrl(property?.property_photos),
    [property?.property_photos],
  );
  const [propertyPhotoUrl, setPropertyPhotosUrl] = useState(fallbackPhoto);

  useEffect(() => {
    let active = true;
    getPublicPropertyPhotosFromStorage(property.property_id)
      .then((urls) => {
        if (active && urls?.[0]?.url) {
          setPropertyPhotosUrl(urls[0].url);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [property.property_id]);

  function renderApplicationStatusBadge(status?: string | null) {
    switch (status) {
      case ApplicationStatuses.PENDING:
        return (
          <Badge className="rounded-full bg-amber-50 text-amber-800 hover:bg-amber-50">En attente</Badge>
        );
      case ApplicationStatuses.VALIDATED:
        return (
          <Badge className="rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-50">Validée</Badge>
        );
      case ApplicationStatuses.CONFIRMED:
        return (
          <Badge className="rounded-full bg-darkBlueDK text-white hover:bg-darkBlueDK">Bail confirmé</Badge>
        );
      case ApplicationStatuses.REFUSED:
        return (
          <Badge className="rounded-full bg-red-50 text-red-700 hover:bg-red-50">Refusée</Badge>
        );
      default:
        return (
          <Badge variant="outline" className="rounded-full text-slate-500">
            En cours
          </Badge>
        );
    }
  }

  const applications = property?.applications || [];

  const [pendingCount, refusedCount, validatedOrConfirmedCount] = useMemo(() => {
    return applications.reduce(
      (acc, app) => {
        if (app.status === ApplicationStatuses.PENDING) acc[0] += 1;
        else if (app.status === ApplicationStatuses.REFUSED) acc[1] += 1;
        else if (app.status === ApplicationStatuses.VALIDATED || app.status === ApplicationStatuses.CONFIRMED) {
          acc[2] += 1;
        }
        return acc;
      },
      [0, 0, 0],
    );
  }, [applications]);

  const _RenderCountsStatus = useCallback(() => {
    if (validatedOrConfirmedCount > 0) {
      return (
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1.5 text-sm font-semibold text-emerald-700">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Candidature retenue / bail actif</span>
          </div>
          {pendingCount > 0 ? (
            <p className="text-xs text-slate-500">{pendingCount} autre(s) candidature(s) en attente</p>
          ) : null}
          {refusedCount > 0 ? (
            <p className="text-xs text-slate-500">
              {refusedCount} {refusedCount > 1 ? "candidatures refusées" : "candidature refusée"}
            </p>
          ) : null}
        </div>
      );
    }

    if (pendingCount > 0) {
      return (
        <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3.5 py-1.5 text-sm font-semibold text-amber-800">
          <Clock className="h-4 w-4" aria-hidden="true" />
          <span>
            {pendingCount} candidature{pendingCount > 1 ? "s" : ""} en attente
          </span>
        </div>
      );
    }

    return (
      <div className="inline-flex items-center rounded-full bg-[#F7F5F2] px-3.5 py-1.5 text-sm font-medium text-slate-600">
        Aucune candidature active
      </div>
    );
  }, [pendingCount, refusedCount, validatedOrConfirmedCount]);

  function getTenantFileGuarantorCount(tenantFile?: TenantFilesWithAllRelations | null) {
    return (tenantFile?.tenants || []).reduce((cumul, t) => cumul + (t?.guarantors?.length || 0), 0);
  }

  function getTenantsTotalSalaries(tenants?: Tenants["Row"][] | null) {
    return (tenants || []).reduce((cumul, t) => cumul + (Number(t?.salary) || 0), 0);
  }

  function getTenantFilesTotalGuarantorsSalaries(tenantFile?: TenantFilesWithAllRelations | null) {
    return (tenantFile?.tenants || []).reduce((cumul, t) => {
      return cumul + (t?.guarantors || []).reduce((sum, g) => sum + (Number(g?.salary) || 0), 0);
    }, 0);
  }

  const hasApplications = applications.length > 0;

  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-surface">
      <div className="flex flex-col border-b border-stone-200/80 sm:flex-row">
        <div className="flex flex-1 flex-col gap-4 p-5 sm:flex-row">
          <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-stone-100 sm:w-56">
            {propertyPhotoUrl ? (
              <img
                src={propertyPhotoUrl}
                className="h-full w-full object-cover"
                alt={property.webpage_title || property.address}
              />
            ) : null}
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <p className="text-xs font-medium tabular-nums text-slate-400">
                Réf. DK-{property.reference} · Propriétaire : {property.profiles?.first_name || ""}{" "}
                {property.profiles?.last_name || "—"}
              </p>
              <h3 className="font-serif text-lg font-medium tracking-tight text-darkBlueDK">
                {property.webpage_title || property.address}
              </h3>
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
                <Euro className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {formatCurrency(property.rent)} / mois HC
                {property.charges ? ` (+ ${formatCurrency(property.charges)} ch.)` : ""}
              </span>
            </div>

            <div>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="h-8 rounded-full border-stone-200 px-3.5 text-xs font-semibold text-darkBlueDK hover:border-darkBlueDK"
              >
                <a
                  href={`/appartements/${property?.webpage_slug}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5"
                >
                  <span>Voir l&apos;annonce publique</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-stone-200/80 bg-[#F7F5F2]/50 p-5 sm:w-72 sm:border-l sm:border-t-0">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Statut des candidatures</p>
            <_RenderCountsStatus />
          </div>

          {hasApplications ? (
            <Button
              asChild
              className="w-full rounded-full bg-darkBlueDK text-xs font-semibold text-white hover:bg-pinkDK"
            >
              <Link href={`/admin/dashboard/applications/${property?.webpage_slug}`}>
                Voir toutes les candidatures ({applications.length})
              </Link>
            </Button>
          ) : null}
        </div>
      </div>

      <div className="p-5">
        {hasApplications ? (
          <div className="overflow-x-auto rounded-xl border border-stone-200/80">
            <Table>
              <TableHeader className="bg-[#F7F5F2]">
                <TableRow className="hover:bg-[#F7F5F2]">
                  <TableHead className="font-semibold text-darkBlueDK">Nom du dossier</TableHead>
                  <TableHead className="font-semibold text-darkBlueDK">Locataires</TableHead>
                  <TableHead className="font-semibold text-darkBlueDK">Revenus locataires</TableHead>
                  <TableHead className="font-semibold text-darkBlueDK">Garants</TableHead>
                  <TableHead className="font-semibold text-darkBlueDK">Revenus garants</TableHead>
                  <TableHead className="font-semibold text-darkBlueDK">Statut</TableHead>
                  <TableHead className="text-right font-semibold text-darkBlueDK">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {applications.map((application, i) => (
                  <TableRow key={`application_summary-${application?.application_id || i}`}>
                    <TableCell className="font-semibold text-darkBlueDK">{application?.name || "Candidat"}</TableCell>
                    <TableCell className="tabular-nums">{application?.tenant_files?.tenants?.length ?? 0}</TableCell>
                    <TableCell className="tabular-nums font-medium">
                      {formatCurrency(getTenantsTotalSalaries(application?.tenant_files?.tenants))}
                    </TableCell>
                    <TableCell className="tabular-nums">{getTenantFileGuarantorCount(application?.tenant_files)}</TableCell>
                    <TableCell className="tabular-nums font-medium">
                      {formatCurrency(getTenantFilesTotalGuarantorsSalaries(application?.tenant_files))}
                    </TableCell>
                    <TableCell>{renderApplicationStatusBadge(application?.status)}</TableCell>
                    <TableCell className="text-right">
                      <Link
                        href={`/admin/dashboard/applications/${property?.webpage_slug}/application/${application?.application_id}`}
                        className="text-xs font-semibold text-darkBlueDK underline underline-offset-4 hover:text-pinkDK"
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
    </div>
  );
}
