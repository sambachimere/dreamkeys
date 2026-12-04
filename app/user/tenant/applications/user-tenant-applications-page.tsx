"use client";

import { useEffect } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, Home, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
  applications,
  ongoingApplication,
}: UserTenantApplicationsPageProps) {
  const { currentApplications, setCurrentApplications } = useTenantApplicationsStore();

  useEffect(() => {
    setCurrentApplications(applications);
  }, [applications, setCurrentApplications]);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <header className="flex flex-col justify-between gap-4 border-b border-stone-200/80 pb-6 sm:flex-row sm:items-end">
        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">Suivi locataire</p>
          <h1 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK sm:text-3xl">
            Mes candidatures
          </h1>
          <div className="flex items-center gap-2 pt-1">
            <span className="text-xs font-medium text-slate-500">Statut de votre dossier locatif :</span>
            {tenantFile?.file_is_complete ? (
              <Badge className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-50">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Dossier approuvé
              </Badge>
            ) : (
              <Badge className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800 hover:bg-amber-50">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                En cours de complétion
              </Badge>
            )}
          </div>
        </div>

        <Button
          asChild
          className="rounded-full bg-darkBlueDK px-5 text-sm font-semibold text-white hover:bg-pinkDK"
        >
          <Link href="/appartements" className="inline-flex items-center gap-2">
            <Search className="h-4 w-4" aria-hidden="true" />
            <span>Trouver un logement</span>
          </Link>
        </Button>
      </header>

      <TenantApplicationSteps />

      {ongoingApplication ? (
        <TenantApplicationCard application={ongoingApplication} />
      ) : applications?.length > 0 ? (
        <div className="pending-applications-list space-y-4">
          <h2 className="font-serif text-xl font-medium text-darkBlueDK">Mes candidatures déposées</h2>

          <div className="flex flex-col gap-4">
            {currentApplications.map((currentApplication) => (
              <TenantApplicationCard
                key={`${currentApplication.application_id}-${currentApplication.properties.property_id}`}
                application={currentApplication}
              />
            ))}
          </div>
        </div>
      ) : (
        <Card className="rounded-2xl border-stone-200/80 bg-[#F7F5F2]/70 shadow-surface">
          <CardContent className="flex flex-col items-center justify-center p-12 text-center">
            <Home className="h-8 w-8 text-slate-400" aria-hidden="true" />
            <h2 className="mt-3 text-base font-semibold text-darkBlueDK">Aucune candidature en cours</h2>
            <p className="mt-1 max-w-md text-sm text-slate-500">
              Parcourez nos logements vérifiés partout en France et déposez votre dossier complet en un clic.
            </p>
            <Button
              asChild
              className="mt-5 rounded-full bg-darkBlueDK px-6 text-sm font-semibold text-white hover:bg-pinkDK"
            >
              <Link href="/appartements">Explorer les logements</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
