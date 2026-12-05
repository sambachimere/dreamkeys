"use client";

import Link from "next/link";
import Image from "next/image";
import { Building2, FolderCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  formatCurrency,
  formatFurnished,
  formatRoomShort,
  formatSurface,
  getFirstPropertyPhotoUrl,
} from "@/lib/formatters";
import { getInterventionStatusInfo, getToneBadgeClasses } from "@/lib/intervention-status";
import { cn } from "@/lib/utils";

type AdminHomePageProps = {
  properties?: any[];
  applications?: any[];
  interventions?: any[];
  tenantFilesCount?: number;
  completedTenantFilesCount?: number;
};

const APPLICATION_STATUS_META: Record<string, { label: string; className: string }> = {
  CONFIRMED: { label: "Bail confirmé", className: "bg-emerald-50 text-emerald-700" },
  VALIDATED: { label: "Dossier validé", className: "bg-sky-50 text-sky-700" },
  PENDING: { label: "À étudier", className: "bg-amber-50 text-amber-700" },
  REFUSED: { label: "Refusée", className: "bg-red-50 text-red-700" },
  REJECTED: { label: "Refusée", className: "bg-red-50 text-red-700" },
};

const INTERVENTION_LABELS: Record<string, string> = {
  plumbing_damage: "Plomberie",
  electricity_damage: "Électricité",
  electrical_damage: "Électricité",
  heating_damage: "Chauffage",
  locksmith_damage: "Serrurerie",
  water_damage: "Dégât des eaux",
  other: "Maintenance",
};

export function AdminHomePage({
  properties = [],
  applications = [],
  interventions = [],
  tenantFilesCount = 0,
  completedTenantFilesCount = 0,
}: AdminHomePageProps) {
  const totalProperties = properties.length;
  const rentedCount = properties.filter((p) => p.is_rented).length;
  const totalMonthlyRent = properties.reduce((acc, p) => acc + (Number(p.rent) || 0) + (Number(p.charges) || 0), 0);
  const openInterventions = interventions.filter((i) => !getInterventionStatusInfo(i).isClosed).length;
  const propertyById = new Map(properties.map((p) => [p.property_id, p]));

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 text-darkBlueDK sm:px-6 lg:px-8 lg:py-8">
      {/* Header */}
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">
            Pilotage du parc &amp; des opérations
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Vue consolidée de vos mandats sous gestion, candidatures locataires et interventions techniques.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <Button
            asChild
            variant="outline"
            className="h-9 whitespace-nowrap rounded-lg border-slate-200 bg-white px-3.5 text-sm font-medium text-darkBlueDK hover:bg-slate-50"
          >
            <Link href="/appartements">Catalogue public</Link>
          </Button>
          <Button
            asChild
            className="h-9 whitespace-nowrap rounded-lg bg-darkBlueDK px-4 text-sm font-medium text-white hover:bg-darkBlueDK/90"
          >
            <Link href="/admin/dashboard/properties">Gérer les logements</Link>
          </Button>
        </div>
      </header>

      {/* Architectural 4-column metric bar (mirrors Owner & Tenant — zero squircles) */}
      <section
        aria-label="Indicateurs du parc"
        className="grid grid-cols-1 divide-y divide-slate-200/80 rounded-xl border border-slate-200/80 bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
      >
        <div className="p-5 sm:border-b sm:border-slate-200/80 lg:border-b-0">
          <p className="text-xs font-medium text-slate-500">Parc sous gestion</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums text-darkBlueDK sm:text-3xl">
            {totalProperties} biens
          </p>
          <p className="mt-1 text-xs tabular-nums text-emerald-700">
            {rentedCount} loué{rentedCount > 1 ? "s" : ""} · {totalProperties - rentedCount} disponible
            {totalProperties - rentedCount > 1 ? "s" : ""}
          </p>
        </div>

        <div className="p-5 sm:border-b sm:border-l sm:border-slate-200/80 lg:border-b-0 lg:border-l-0">
          <p className="text-xs font-medium text-slate-500">Loyers gérés / mois</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums text-emerald-700 sm:text-3xl">
            {formatCurrency(totalMonthlyRent)}
          </p>
          <p className="mt-1 text-xs text-slate-500">Charges comprises (parc actif)</p>
        </div>

        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Candidatures &amp; dossiers</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums text-darkBlueDK sm:text-3xl">
            {applications.length}
          </p>
          <p className="mt-1 text-xs tabular-nums text-slate-500">
            {completedTenantFilesCount} / {tenantFilesCount} dossiers complets
          </p>
        </div>

        <div className="p-5 sm:border-l sm:border-slate-200/80 lg:border-l-0">
          <p className="text-xs font-medium text-slate-500">Interventions techniques</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums text-darkBlueDK sm:text-3xl">
            {interventions.length}
          </p>
          <p className="mt-1 text-xs tabular-nums text-amber-700">{openInterventions} en cours de suivi</p>
        </div>
      </section>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Managed Properties */}
        <section className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-surface lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-5 py-3.5">
            <div>
              <h2 className="text-sm font-semibold text-darkBlueDK">Portefeuille immobilier</h2>
              <p className="text-xs text-slate-500">Logements actifs sous mandat DreamKeys</p>
            </div>
            <Link
              href="/admin/dashboard/properties"
              className="text-xs font-medium text-slate-600 underline decoration-slate-300 underline-offset-4 hover:text-darkBlueDK"
            >
              Tout voir
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {properties.map((property) => {
              const photoUrl = getFirstPropertyPhotoUrl(property.property_photos);
              return (
                <div
                  key={property.property_id}
                  className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-slate-50/70"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="relative h-11 w-16 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                      <Image
                        src={photoUrl}
                        alt={property.webpage_title || property.address}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <Link
                        href={`/admin/dashboard/properties/${property.property_id}`}
                        className="block truncate text-sm font-medium text-darkBlueDK transition-colors hover:text-pinkDK"
                        title={property.webpage_title || property.address}
                      >
                        {property.webpage_title || property.address}
                      </Link>
                      <p className="mt-0.5 truncate text-xs text-slate-500 tabular-nums">
                        {formatRoomShort(property.number_of_rooms)} · {formatSurface(property.surface)} ·{" "}
                        {formatFurnished(property.furnished)}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3 text-right">
                    <div>
                      <p className="text-sm font-semibold tabular-nums text-darkBlueDK">
                        {formatCurrency(property.rent)}
                      </p>
                      <p className="text-[11px] tabular-nums text-slate-400">Réf. {property.reference}</p>
                    </div>
                    <span
                      className={cn(
                        "inline-flex min-w-[68px] justify-center rounded-md px-2 py-0.5 text-xs font-medium",
                        property.is_rented ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-700",
                      )}
                    >
                      {property.is_rented ? "Loué" : "En ligne"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Right Operational Queues */}
        <div className="space-y-6 lg:col-span-5">
          {/* Applications Queue */}
          <section className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-surface">
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-5 py-3.5">
              <h2 className="text-sm font-semibold text-darkBlueDK">Candidatures récentes</h2>
              <Link
                href="/admin/dashboard/applications"
                className="text-xs font-medium text-slate-600 underline decoration-slate-300 underline-offset-4 hover:text-darkBlueDK"
              >
                Gérer
              </Link>
            </div>
            <div className="divide-y divide-slate-100">
              {applications.length === 0 ? (
                <p className="p-5 text-sm text-slate-500">Aucune candidature récente.</p>
              ) : (
                applications.slice(0, 4).map((app) => {
                  const statusMeta = APPLICATION_STATUS_META[app.status] || {
                    label: app.status || "En cours",
                    className: "bg-slate-100 text-slate-700",
                  };
                  const prop = propertyById.get(app.property_id);
                  return (
                    <div key={app.application_id} className="flex items-center justify-between gap-3 px-5 py-3.5">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-darkBlueDK">{app.name || "Candidat"}</p>
                        <p className="truncate text-xs text-slate-500">
                          {prop?.address || prop?.webpage_title || `Logement #${app.property_id}`}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "inline-flex shrink-0 rounded-md px-2 py-0.5 text-xs font-medium",
                          statusMeta.className,
                        )}
                      >
                        {statusMeta.label}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </section>

          {/* Interventions Queue (uses single shared status state machine) */}
          <section className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-surface">
            <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-5 py-3.5">
              <h2 className="text-sm font-semibold text-darkBlueDK">Suivi des interventions</h2>
              <Link
                href="/admin/dashboard/interventions"
                className="text-xs font-medium text-slate-600 underline decoration-slate-300 underline-offset-4 hover:text-darkBlueDK"
              >
                Ouvrir
              </Link>
            </div>
            <div className="divide-y divide-slate-100">
              {interventions.length === 0 ? (
                <p className="p-5 text-sm text-slate-500">Aucune intervention en cours.</p>
              ) : (
                interventions.slice(0, 4).map((item) => {
                  const prop = propertyById.get(item.property_id);
                  const statusInfo = getInterventionStatusInfo(item);
                  const typeLabel = INTERVENTION_LABELS[item.intervention_type] || "Maintenance";
                  return (
                    <Link
                      key={item.intervention_id}
                      href={`/admin/dashboard/interventions/${item.intervention_id}`}
                      className="flex items-center justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-slate-50/70"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-darkBlueDK">
                          {typeLabel} · {item.cause || "Intervention technique"}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                          {prop?.address || prop?.webpage_title || `Logement #${item.property_id}`}
                        </p>
                      </div>
                      <span
                        className={cn(
                          "inline-flex shrink-0 rounded-md px-2 py-0.5 text-xs font-medium",
                          getToneBadgeClasses(statusInfo.tone),
                        )}
                      >
                        {statusInfo.shortLabel}
                      </span>
                    </Link>
                  );
                })
              )}
            </div>
          </section>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/admin/dashboard/rental-files"
              className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white px-4 py-3.5 text-sm font-medium text-darkBlueDK shadow-surface transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              <FolderCheck className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <span>Dossiers locatifs</span>
            </Link>
            <Link
              href="/admin/dashboard/sponsorships"
              className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white px-4 py-3.5 text-sm font-medium text-darkBlueDK shadow-surface transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              <Building2 className="h-4 w-4 text-slate-500" aria-hidden="true" />
              <span>Parrainages</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
