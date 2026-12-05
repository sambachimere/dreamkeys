"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Home, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TenantApplicationSteps } from "@/components/views/tenant/tenant-application-steps";
import { TenantApplicationCard } from "@/components/views/tenant/applications/tenant-application-card";
import { TenantFiles } from "@/services/client/tenant-files-service";
import { useTenantApplicationsStore } from "@/stores/tenant-applications/tenant-applications-store";
import { ApplicationWithAllRelations } from "@/services/supabase/applications/applications-service";

export type UserTenantApplicationsPageProps = {
  tenantFile: TenantFiles["Row"];
  applications: ApplicationWithAllRelations[];
  ongoingApplication: ApplicationWithAllRelations;
};

export function UserTenantApplicationsPage({
  tenantFile,
  applications = [],
  ongoingApplication,
}: UserTenantApplicationsPageProps) {
  const { setCurrentApplications } = useTenantApplicationsStore();

  useEffect(() => {
    setCurrentApplications(applications);
  }, [applications, setCurrentApplications]);

  const otherApplications = applications.filter(
    (app) => !ongoingApplication || app.application_id !== ongoingApplication.application_id,
  );

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 text-darkBlueDK sm:px-6 lg:px-8 lg:py-8">
      <header className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">Mes candidatures</h1>
          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <span>Statut de votre dossier locatif&nbsp;:</span>
            {tenantFile?.file_is_complete ? (
              <span className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
                Dossier approuvé
              </span>
            ) : (
              <span className="inline-flex items-center rounded-md bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                En cours de complétion
              </span>
            )}
          </div>
        </div>

        <Button
          asChild
          className="h-9 w-fit rounded-lg bg-darkBlueDK px-4 text-sm font-medium text-white hover:bg-darkBlueDK/90"
        >
          <Link href="/appartements" className="inline-flex items-center gap-1.5">
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>Trouver un logement</span>
          </Link>
        </Button>
      </header>

      <TenantApplicationSteps />

      {ongoingApplication ? (
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-darkBlueDK">Location active</h2>
          <TenantApplicationCard application={ongoingApplication} />
        </section>
      ) : null}

      {otherApplications.length > 0 ? (
        <section className="space-y-3">
          <h2 className="text-base font-semibold text-darkBlueDK">
            {ongoingApplication
              ? `Autres candidatures (${otherApplications.length})`
              : `Candidatures déposées (${otherApplications.length})`}
          </h2>
          <div className="flex flex-col gap-4">
            {otherApplications.map((app) => (
              <TenantApplicationCard key={`${app.application_id}-${app.properties?.property_id}`} application={app} />
            ))}
          </div>
        </section>
      ) : !ongoingApplication ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-white px-6 py-14 text-center shadow-surface">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-darkBlueDK">
            <Home className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-darkBlueDK">Aucune candidature en cours</h2>
          <p className="mt-1 max-w-md text-sm text-slate-500">
            Parcourez nos logements vérifiés partout en France et déposez votre dossier complet en un clic.
          </p>
          <Button asChild className="mt-5 h-9 rounded-lg bg-darkBlueDK px-5 text-sm font-medium text-white">
            <Link href="/appartements">Explorer les logements</Link>
          </Button>
        </div>
      ) : null}
    </div>
  );
}
