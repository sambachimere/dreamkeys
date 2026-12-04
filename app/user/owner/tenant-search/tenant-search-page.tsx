"use client";

import Link from "next/link";
import { Users } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TenantSearchPropertyCard } from "@/components/views/tenant-search/tenant-search-property-card";
import { getApplicationsStatusesCountMap } from "@/lib/applications/applications-utils";
import { Profiles } from "@/services/client/profile-service";
import { PropertiesWithAllRelations } from "@/services/client/properties-service";

export type TenantSearchPageProps = {
  profile: Profiles["Row"];
  properties: PropertiesWithAllRelations[];
};

export function TenantSearchPage({ profile, properties }: TenantSearchPageProps) {
  const filteredProperties = properties.filter((property) => {
    const statusCountMap = getApplicationsStatusesCountMap(property.applications);

    return (
      property.applications.length > 0 &&
      (statusCountMap.PENDING > 0 || statusCountMap.VALIDATED > 0 || statusCountMap.CONFIRMED > 0)
    );
  });

  return (
    <div className="tenant-search-page mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <header className="space-y-1 border-b border-stone-200/80 pb-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">Mise en location</p>
        <h1 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK sm:text-3xl">
          Recherche de locataire
        </h1>
        <p className="text-sm text-slate-600">
          Comparez les dossiers vérifiés par DreamKeys et sélectionnez votre futur locataire en toute sérénité.
        </p>
      </header>

      <div className="flex flex-col gap-5">
        {filteredProperties.length > 0 ? (
          filteredProperties.map((property) => (
            <TenantSearchPropertyCard key={property.property_id} property={property} />
          ))
        ) : (
          <Card className="rounded-2xl border-stone-200/80 bg-white shadow-surface">
            <CardContent className="flex flex-col items-center justify-center p-12 text-center">
              <Users className="h-8 w-8 text-slate-400" aria-hidden="true" />
              <h2 className="mt-3 text-base font-semibold text-darkBlueDK">Aucune candidature en cours</h2>
              <p className="mt-1 max-w-md text-sm text-slate-500">
                Dès qu&apos;un candidat au dossier complet postulera sur l&apos;un de vos biens, vous pourrez le
                consulter ici.
              </p>
              <Button
                asChild
                variant="outline"
                className="mt-5 rounded-full border-stone-200 text-sm font-semibold text-darkBlueDK"
              >
                <Link href="/user/owner/properties">Voir mes logements</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
