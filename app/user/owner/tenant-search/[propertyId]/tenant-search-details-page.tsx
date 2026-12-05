"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { ApplicationWithAllRelations } from "@/services/client/application-service";
import { useTenantSearchStore } from "@/stores/tenant-search/tenant-search-store";
import { ApplicationsList } from "@/components/views/tenant-search/tenant-search-details/applications-list";
import { TenantSearchPropertyDetails } from "@/components/views/tenant-search/tenant-search-property-details";

export type TenantSearchDetailsPageProps = {
  applications: ApplicationWithAllRelations[];
};

export function TenantSearchDetailsPage({ applications }: TenantSearchDetailsPageProps) {
  const { setCurrentApplications } = useTenantSearchStore();

  useEffect(() => {
    setCurrentApplications(applications);
  }, [applications, setCurrentApplications]);

  const count = applications.length;

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 text-darkBlueDK sm:px-6 lg:px-8 lg:py-8">
      <div className="space-y-3">
        <Link
          href="/user/owner/tenant-search"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-darkBlueDK"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Retour à la recherche de locataire</span>
        </Link>

        <header className="flex flex-col justify-between gap-2 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">
              Candidatures reçues ({count})
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Comparez les dossiers vérifiés par DreamKeys pour sélectionner votre locataire.
            </p>
          </div>
        </header>
      </div>

      {applications?.[0]?.properties ? (
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-surface">
          <TenantSearchPropertyDetails property={applications[0].properties} />
        </div>
      ) : null}

      <ApplicationsList initialApplications={applications} />
    </div>
  );
}
