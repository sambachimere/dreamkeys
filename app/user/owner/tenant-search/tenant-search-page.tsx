"use client";

import Link from "next/link";
import { Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TenantSearchPropertyCard } from "@/components/views/tenant-search/tenant-search-property-card";
import { getApplicationsStatusesCountMap } from "@/lib/applications/applications-utils";
import { Profiles } from "@/services/client/profile-service";
import { PropertiesWithAllRelations } from "@/services/client/properties-service";

export type TenantSearchPageProps = {
  profile: Profiles["Row"];
  properties: PropertiesWithAllRelations[];
};

export function TenantSearchPage({ properties }: TenantSearchPageProps) {
  const filteredProperties = properties.filter((property) => {
    const statusCountMap = getApplicationsStatusesCountMap(property.applications);

    return (
      property.applications.length > 0 &&
      (statusCountMap.PENDING > 0 || statusCountMap.VALIDATED > 0 || statusCountMap.CONFIRMED > 0)
    );
  });

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <header className="space-y-1 border-b border-slate-200/80 pb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">Recherche de locataire</h1>
        <p className="text-sm text-slate-500">
          Comparez les dossiers vérifiés par DreamKeys et sélectionnez votre futur locataire en toute sérénité.
        </p>
      </header>

      <div className="flex flex-col gap-4">
        {filteredProperties.length > 0 ? (
          filteredProperties.map((property) => (
            <TenantSearchPropertyCard key={property.property_id} property={property} />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-white px-6 py-14 text-center shadow-surface">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-darkBlueDK">
              <Users className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-base font-semibold text-darkBlueDK">Aucune candidature en cours</h2>
            <p className="mt-1 max-w-md text-sm text-slate-500">
              Dès qu&apos;un candidat au dossier complet postulera sur l&apos;un de vos biens, vous pourrez le consulter
              ici.
            </p>
            <Button
              asChild
              variant="outline"
              size="sm"
              className="mt-5 h-9 rounded-lg border-slate-200 bg-white text-xs font-medium text-darkBlueDK hover:bg-slate-50"
            >
              <Link href="/user/owner/properties">Voir mes logements</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
