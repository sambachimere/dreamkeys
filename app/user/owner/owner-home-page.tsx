"use client";

import { Fragment } from "react";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/formatters";
import ProprietyCreationInProgress from "@/public/images/propriety-creation-in-progress.png";
import { PropertyWithManagerCard } from "@/components/ui/custom/properties/property-with-manager-card";
import { OwnerFooterNavigation } from "@/components/views/owner/owner-footer-navigation";

export type OwnerHomePageProps = {
  session: any;
  userProfile: any;
  currentMonthlyBenefit: number;
  currentYearBenefit: any;
  initialProperties?: any[];
  initialApplicationCount?: number;
  initialInterventionCount?: number;
};

export function OwnerHomePage({
  userProfile,
  currentMonthlyBenefit,
  currentYearBenefit,
  initialProperties = [],
  initialApplicationCount = 0,
  initialInterventionCount = 0,
}: OwnerHomePageProps) {
  const userProperties = initialProperties;

  return (
    <div className="space-y-10 p-5 text-darkBlueDK lg:p-10">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm text-slate-500">Tableau de bord propriétaire</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-darkBlueDK sm:text-4xl">
            Bonjour {userProfile?.first_name}
          </h1>
        </div>
        <Button
          asChild
          className="w-fit rounded-full bg-darkBlueDK px-5 font-medium text-white transition-colors hover:bg-darkBlueDK/90"
        >
          <Link href="/user/owner/properties">Gérer mes biens</Link>
        </Button>
      </header>

      {/* Restrained 4-column metric bar — no pastel icon squircles */}
      <section
        aria-label="Indicateurs clés"
        className="grid grid-cols-1 divide-y divide-slate-200/80 rounded-xl border border-slate-200/80 bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
      >
        <div className="flex flex-col justify-between gap-3 p-5 sm:border-b sm:border-slate-200/80 lg:border-b-0">
          <p className="text-xs font-medium text-slate-500">Montant viré ce mois</p>
          <div>
            <p className="text-2xl font-semibold tracking-tight tabular-nums text-emerald-700 sm:text-3xl">
              {formatCurrency(currentMonthlyBenefit || 0)}
            </p>
            <Link
              href="/user/owner/finances"
              className="mt-2 inline-block text-xs font-medium text-darkBlueDK underline decoration-slate-300 underline-offset-4 transition-colors hover:text-pinkDK hover:decoration-pinkDK"
            >
              Voir le détail
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 p-5 sm:border-b sm:border-l sm:border-slate-200/80 lg:border-b-0 lg:border-l-0">
          <p className="text-xs font-medium text-slate-500">Total en {format(new Date(), "yyyy")}</p>
          <div>
            <p className="text-2xl font-semibold tracking-tight tabular-nums text-darkBlueDK sm:text-3xl">
              {formatCurrency(currentYearBenefit?.annual_benefit || 0)}
            </p>
            <p className="mt-2 text-xs text-slate-500">Revenus nets cumulés</p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 p-5">
          <p className="text-xs font-medium text-slate-500">Candidatures</p>
          <div>
            <p className="text-2xl font-semibold tracking-tight tabular-nums text-darkBlueDK sm:text-3xl">
              {initialApplicationCount}
            </p>
            <Link
              href="/user/owner/tenant-search"
              className="mt-2 inline-block text-xs font-medium text-darkBlueDK underline decoration-slate-300 underline-offset-4 transition-colors hover:text-pinkDK hover:decoration-pinkDK"
            >
              Consulter les dossiers
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 p-5 sm:border-l sm:border-slate-200/80 lg:border-l-0">
          <p className="text-xs font-medium text-slate-500">Incidents</p>
          <div>
            <p className="text-2xl font-semibold tracking-tight tabular-nums text-darkBlueDK sm:text-3xl">
              {initialInterventionCount}
            </p>
            <Link
              href="/user/owner/interventions"
              className="mt-2 inline-block text-xs font-medium text-darkBlueDK underline decoration-slate-300 underline-offset-4 transition-colors hover:text-pinkDK hover:decoration-pinkDK"
            >
              Suivre les interventions
            </Link>
          </div>
        </div>
      </section>

      {userProperties.length > 0 ? (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold tracking-tight text-darkBlueDK">
              Mes logements ({userProperties.length})
            </h2>
            <Link
              href="/user/owner/properties"
              className="text-sm font-medium text-darkBlueDK underline decoration-slate-300 underline-offset-4 transition-colors hover:text-pinkDK hover:decoration-pinkDK"
            >
              Tout voir
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {userProperties.map((property) => {
              const hasPhotos =
                (Array.isArray(property.property_photos) && property.property_photos.length > 0) ||
                (Array.isArray(property.property_medias) && property.property_medias.length > 0);
              return (
                <Fragment key={property.property_id}>
                  {!hasPhotos ? (
                    <Link
                      href={`/user/owner/properties/${property.property_id}`}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-5 text-darkBlueDK transition-colors hover:border-slate-300"
                    >
                      <div className="space-y-1.5">
                        <p className="text-sm font-semibold">Logement en cours de création</p>
                        <p className="text-xs text-slate-600">{property.address}</p>
                        <p className="text-sm font-semibold tabular-nums text-emerald-700">
                          {property.surface}&nbsp;m² · {formatCurrency(property.rent)}
                        </p>
                      </div>
                      <Image
                        src={ProprietyCreationInProgress}
                        alt="Logement en cours de création"
                        className="mx-auto mt-4 w-32"
                      />
                    </Link>
                  ) : (
                    <Link href={`/user/owner/properties/${property.property_id}`} className="block h-full">
                      <PropertyWithManagerCard property={property} />
                    </Link>
                  )}
                </Fragment>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* Aligned cleanly inside the same horizontal padding container */}
      <section aria-label="Accès rapides" className="border-t border-slate-200/80 pt-8">
        <OwnerFooterNavigation />
      </section>
    </div>
  );
}
