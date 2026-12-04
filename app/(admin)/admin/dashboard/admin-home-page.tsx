"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardList,
  Clock,
  Euro,
  FolderCheck,
  MapPin,
  Wrench,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  formatCurrency,
  formatFurnished,
  formatRoomShort,
  formatSurface,
  getFirstPropertyPhotoUrl,
} from "@/lib/formatters";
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
  PENDING: { label: "À étudier", className: "bg-amber-50 text-amber-800" },
  REJECTED: { label: "Refusée", className: "bg-rose-50 text-rose-700" },
};

const INTERVENTION_LABELS: Record<string, string> = {
  plumbing_damage: "Plomberie",
  electricity_damage: "Électricité",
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
  const openInterventions = interventions.filter((i) => !i.intervention_status).length;
  const propertyById = new Map(properties.map((p) => [p.property_id, p]));

  return (
    <div className="mx-auto max-w-7xl space-y-8 p-5 sm:p-8">
      {/* Header */}
      <header className="flex flex-col justify-between gap-4 border-b border-stone-200/80 pb-6 lg:flex-row lg:items-end">
        <div className="min-w-0 space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">Back-office agence</p>
          <h1 className="font-serif text-3xl font-medium tracking-tight text-darkBlueDK sm:text-4xl">
            Pilotage du parc &amp; des opérations
          </h1>
          <p className="text-sm text-slate-600">
            Vue consolidée de vos mandats sous gestion, candidatures locataires et interventions techniques.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5 sm:flex-nowrap">
          <Button
            asChild
            variant="outline"
            className="whitespace-nowrap rounded-full border-stone-200 bg-white text-sm font-semibold text-darkBlueDK shadow-surface hover:bg-[#F7F5F2]"
          >
            <Link href="/appartements">Catalogue public</Link>
          </Button>
          <Button
            asChild
            className="whitespace-nowrap rounded-full bg-darkBlueDK text-sm font-semibold text-white hover:bg-pinkDK"
          >
            <Link href="/admin/dashboard/properties" className="inline-flex items-center gap-2">
              <span>Gérer les logements</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </header>

      {/* Executive KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="rounded-2xl border-stone-200/80 bg-white shadow-surface">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-xs font-medium text-slate-500">Parc sous gestion</p>
              <p className="mt-1 text-2xl font-bold tracking-tight tabular-nums text-darkBlueDK">
                {totalProperties} biens
              </p>
              <p className="mt-0.5 text-xs tabular-nums text-emerald-700">
                {rentedCount} loué{rentedCount > 1 ? "s" : ""} · {totalProperties - rentedCount} disponible
                {totalProperties - rentedCount > 1 ? "s" : ""}
              </p>
            </div>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F7F5F2] text-darkBlueDK">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </span>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-stone-200/80 bg-white shadow-surface">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-xs font-medium text-slate-500">Loyers gérés / mois</p>
              <p className="mt-1 text-2xl font-bold tracking-tight tabular-nums text-darkBlueDK">
                {formatCurrency(totalMonthlyRent)}
              </p>
              <p className="mt-0.5 text-xs text-slate-500">Charges comprises (parc actif)</p>
            </div>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Euro className="h-5 w-5" aria-hidden="true" />
            </span>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-stone-200/80 bg-white shadow-surface">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-xs font-medium text-slate-500">Candidatures &amp; dossiers</p>
              <p className="mt-1 text-2xl font-bold tracking-tight tabular-nums text-darkBlueDK">
                {applications.length}
              </p>
              <p className="mt-0.5 text-xs tabular-nums text-slate-500">
                {completedTenantFilesCount} / {tenantFilesCount} dossiers complets
              </p>
            </div>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
              <ClipboardList className="h-5 w-5" aria-hidden="true" />
            </span>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border-stone-200/80 bg-white shadow-surface">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-xs font-medium text-slate-500">Interventions techniques</p>
              <p className="mt-1 text-2xl font-bold tracking-tight tabular-nums text-darkBlueDK">
                {interventions.length}
              </p>
              <p className="mt-0.5 text-xs tabular-nums text-amber-700">
                {openInterventions} en cours de suivi
              </p>
            </div>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <Wrench className="h-5 w-5" aria-hidden="true" />
            </span>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Managed Properties Table */}
        <Card className="overflow-hidden rounded-2xl border-stone-200/80 bg-white shadow-surface lg:col-span-7">
          <CardHeader className="flex flex-row items-center justify-between border-b border-stone-100 pb-4">
            <div>
              <CardTitle className="font-serif text-xl font-medium text-darkBlueDK">
                Portefeuille immobilier
              </CardTitle>
              <p className="mt-0.5 text-xs text-slate-500">Logements actifs sur la plateforme DreamKeys</p>
            </div>
            <Button asChild variant="ghost" size="sm" className="text-xs font-semibold text-pinkDK">
              <Link href="/admin/dashboard/properties">Tout voir →</Link>
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-stone-100">
              {properties.map((property) => {
                const photoUrl = getFirstPropertyPhotoUrl(property.property_photos);
                return (
                  <div
                    key={property.property_id}
                    className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#F7F5F2]/50"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div className="relative h-12 w-16 shrink-0 overflow-hidden rounded-xl bg-stone-100">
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
                          href={`/appartements/${property.webpage_slug}`}
                          className="block truncate text-sm font-semibold text-darkBlueDK transition-colors hover:text-pinkDK"
                        >
                          {property.webpage_title || property.address}
                        </Link>
                        <p className="mt-0.5 inline-flex items-center gap-1 truncate text-xs text-slate-500">
                          <MapPin className="h-3 w-3 shrink-0 text-slate-400" aria-hidden="true" />
                          <span>
                            {formatRoomShort(property.number_of_rooms)} · {formatSurface(property.surface)} ·{" "}
                            {formatFurnished(property.furnished)}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-3 text-right">
                      <div>
                        <p className="text-sm font-bold tabular-nums text-darkBlueDK">
                          {formatCurrency(property.rent)}
                        </p>
                        <p className="text-[11px] tabular-nums text-slate-400">Réf. {property.reference}</p>
                      </div>
                      <Badge
                        className={cn(
                          "rounded-full border-0 px-2.5 py-0.5 text-[11px] font-semibold",
                          property.is_rented
                            ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-50"
                            : "bg-[#F7F5F2] text-darkBlueDK hover:bg-[#F7F5F2]",
                        )}
                      >
                        {property.is_rented ? "Loué" : "En ligne"}
                      </Badge>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Right Operational Queues */}
        <div className="space-y-6 lg:col-span-5">
          {/* Applications Queue */}
          <Card className="rounded-2xl border-stone-200/80 bg-white shadow-surface">
            <CardHeader className="flex flex-row items-center justify-between border-b border-stone-100 pb-4">
              <CardTitle className="font-serif text-xl font-medium text-darkBlueDK">
                Candidatures récentes
              </CardTitle>
              <Button asChild variant="ghost" size="sm" className="text-xs font-semibold text-pinkDK">
                <Link href="/admin/dashboard/applications">Gérer →</Link>
              </Button>
            </CardHeader>
            <CardContent className="divide-y divide-stone-100 p-0">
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
                        <p className="truncate text-sm font-semibold text-darkBlueDK">{app.name || "Candidat"}</p>
                        <p className="truncate text-xs text-slate-500">
                          {prop?.webpage_title || prop?.address || `Logement #${app.property_id}`}
                        </p>
                      </div>
                      <Badge className={cn("shrink-0 rounded-full border-0 text-[11px] font-semibold", statusMeta.className)}>
                        {statusMeta.label}
                      </Badge>
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>

          {/* Interventions Queue */}
          <Card className="rounded-2xl border-stone-200/80 bg-white shadow-surface">
            <CardHeader className="flex flex-row items-center justify-between border-b border-stone-100 pb-4">
              <CardTitle className="font-serif text-xl font-medium text-darkBlueDK">
                Suivi des interventions
              </CardTitle>
              <Button asChild variant="ghost" size="sm" className="text-xs font-semibold text-pinkDK">
                <Link href="/admin/dashboard/interventions">Ouvrir →</Link>
              </Button>
            </CardHeader>
            <CardContent className="divide-y divide-stone-100 p-0">
              {interventions.length === 0 ? (
                <p className="p-5 text-sm text-slate-500">Aucune intervention en cours.</p>
              ) : (
                interventions.slice(0, 4).map((item) => {
                  const prop = propertyById.get(item.property_id);
                  const isDone = Boolean(item.intervention_status);
                  const typeLabel = INTERVENTION_LABELS[item.intervention_type] || "Maintenance";
                  return (
                    <div key={item.intervention_id} className="flex items-center justify-between gap-3 px-5 py-3.5">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-darkBlueDK">
                          {typeLabel} · {item.cause || "Intervention technique"}
                        </p>
                        <p className="truncate text-xs text-slate-500">
                          {prop?.webpage_title || prop?.address || `Logement #${item.property_id}`}
                        </p>
                      </div>
                      <Badge
                        className={cn(
                          "inline-flex shrink-0 items-center gap-1 rounded-full border-0 text-[11px] font-semibold",
                          isDone ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800",
                        )}
                      >
                        {isDone ? (
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <Clock className="h-3 w-3" aria-hidden="true" />
                        )}
                        {isDone ? "Clôturée" : "En cours"}
                      </Badge>
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-3">
            <Link
              href="/admin/dashboard/rental-files"
              className="flex items-center gap-2.5 rounded-2xl border border-stone-200/80 bg-[#F7F5F2]/70 p-4 text-sm font-semibold text-darkBlueDK transition-colors hover:border-darkBlueDK hover:bg-white"
            >
              <FolderCheck className="h-4 w-4 text-pinkDK" aria-hidden="true" />
              <span>Dossiers locatifs</span>
            </Link>
            <Link
              href="/admin/dashboard/sponsorships"
              className="flex items-center gap-2.5 rounded-2xl border border-stone-200/80 bg-[#F7F5F2]/70 p-4 text-sm font-semibold text-darkBlueDK transition-colors hover:border-darkBlueDK hover:bg-white"
            >
              <Building2 className="h-4 w-4 text-pinkDK" aria-hidden="true" />
              <span>Parrainages</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
