"use client";

import { useState, useEffect, Fragment } from "react";
import { format } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarRange, TrendingUp, Users, Wrench } from "lucide-react";

import { getUserCurrentApplicationCount } from "@/services/client/application-service";
import { getUserCurrentInterventionCount } from "@/services/client/intervention-service";
import { Profiles } from "@/services/client/profile-service";
import { usePropertiesStore } from "@/stores/properties/properties-store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/formatters";

import ProprietyCreationInProgress from "@/public/images/propriety-creation-in-progress.png";
import { PropertyWithManagerCard } from "@/components/ui/custom/properties/property-with-manager-card";
import { OwnerFooterNavigation } from "@/components/views/owner/owner-footer-navigation";

export function OwnerHomePage({ session, userProfile, currentMonthlyBenefit, currentYearBenefit }) {
  const [fetchUserProperties, userProperties] = usePropertiesStore((state) => [
    state.fetchUserProperties,
    state.userProperties,
  ]);

  const [applicationCount, setApplicationCount] = useState(0);
  const [interventionCount, setInterventionCount] = useState(0);

  useEffect(() => {
    if (!session?.user?.id) return;
    fetchUserProperties({ userId: session.user.id });
    getUserCurrentApplicationCount({ userId: session.user.id }).then((c) => setApplicationCount(c || 0));
    getUserCurrentInterventionCount({ userId: session.user.id }).then((c) => setInterventionCount(c || 0));
  }, [session?.user?.id]);

  return (
    <>
      <div className="space-y-8 p-5 text-darkBlueDK lg:p-10">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-slate-500">Tableau de bord propriétaire</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-darkBlueDK sm:text-4xl">
              Bonjour <span className="text-pinkDK">{userProfile?.first_name}</span>
            </h1>
          </div>
          <Button
            asChild
            className="w-fit rounded-full bg-darkBlueDK px-5 font-semibold text-white hover:bg-darkBlueDK/90"
          >
            <Link href="/user/owner/properties" className="inline-flex items-center gap-2">
              <span>Gérer mes biens</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm">
            <CardContent className="flex h-full flex-col justify-between gap-4 p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Montant viré ce mois
                </p>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <TrendingUp className="h-4 w-4" />
                </span>
              </div>
              <div>
                <p className="text-3xl font-bold tracking-tight text-emerald-700">
                  {formatCurrency(currentMonthlyBenefit || 0)}
                </p>
                <Link
                  href="/user/owner/finances"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-darkBlueDK hover:text-pinkDK"
                >
                  <span>Voir le détail</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm">
            <CardContent className="flex h-full flex-col justify-between gap-4 p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Total en {format(new Date(), "yyyy")}
                </p>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-darkBlueDK">
                  <CalendarRange className="h-4 w-4" />
                </span>
              </div>
              <div>
                <p className="text-3xl font-bold tracking-tight text-darkBlueDK">
                  {formatCurrency(currentYearBenefit?.annual_benefit || 0)}
                </p>
                <p className="mt-2 text-xs text-slate-500">Revenus nets cumulés</p>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm">
            <CardContent className="flex h-full flex-col justify-between gap-4 p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Candidatures</p>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-pinkDK/10 text-pinkDK">
                  <Users className="h-4 w-4" />
                </span>
              </div>
              <div>
                <p className="text-3xl font-bold tracking-tight text-darkBlueDK">{applicationCount}</p>
                <Link
                  href="/user/owner/tenant-search"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-darkBlueDK hover:text-pinkDK"
                >
                  <span>Consulter les dossiers</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-slate-200/80 bg-white shadow-sm">
            <CardContent className="flex h-full flex-col justify-between gap-4 p-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Incidents</p>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                  <Wrench className="h-4 w-4" />
                </span>
              </div>
              <div>
                <p className="text-3xl font-bold tracking-tight text-darkBlueDK">{interventionCount}</p>
                <Link
                  href="/user/owner/interventions"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-darkBlueDK hover:text-pinkDK"
                >
                  <span>Suivre les interventions</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        {userProperties.length > 0 ? (
          <section className="space-y-4 border-t border-slate-200/80 pt-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold tracking-tight text-darkBlueDK">
                Mes logements ({userProperties.length})
              </h2>
              <Link
                href="/user/owner/properties"
                className="text-sm font-semibold text-pinkDK hover:underline"
              >
                Tout voir
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {userProperties.map((property) => (
                <Fragment key={property.property_id}>
                  {property.property_medias?.length === 0 || !property.property_medias ? (
                    <Link
                      href={`/user/owner/properties/${property.property_id}`}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-5 text-darkBlueDK transition hover:shadow-md"
                    >
                      <div className="space-y-1.5">
                        <p className="text-sm font-semibold">Logement en cours de création</p>
                        <p className="text-xs text-slate-600">{property.address}</p>
                        <p className="text-sm font-semibold text-emerald-700">
                          {property.surface} m² · {formatCurrency(property.rent)}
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
              ))}
            </div>
          </section>
        ) : null}
      </div>

      <OwnerFooterNavigation />
    </>
  );
}
