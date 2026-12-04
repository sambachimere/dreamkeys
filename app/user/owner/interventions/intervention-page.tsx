"use client";

import { InterventionCard } from "@/components/views/interventions/intervention-card";
import { Loader } from "@/components/ui/custom/loader/loader";
import { InterventionWithAllRelations } from "@/services/client/intervention-service";
import { useInterventionsStore } from "@/stores/interventions-store";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Fragment, useEffect, useMemo, useState } from "react";
import { Session } from "@supabase/supabase-js";
import { PlusCircleIcon } from "@heroicons/react/24/solid";
import { compareDesc } from "date-fns";
import { StaticInterventionCard } from "@/components/ui/custom/interventions/static-intervention-card";

export type InterventionPageProps = {
  session: Session;
};
export const InterventionPage = ({ session }) => {
  const [userInterventions, fetchUserInterventions, isUserInterventionsLoading] = useInterventionsStore((state) => [
    state.userInterventions,
    state.fetchUserInterventions,
    state.isUserInterventionsLoading,
  ]);

  const [interventions, interventionsByAdresses]: [InterventionWithAllRelations[], InterventionWithAllRelations[][]] =
    useMemo(() => {
      console.log(
        userInterventions.reduce(
          (acc, curr) => ({ ...acc, [curr.properties.owner_id]: (acc[curr.properties.owner_id] || 0) + 1 }),
          {},
        ),
      );

      // Aggregate by adresse
      const interventions = userInterventions.reduce(
        (acc, curr) => {
          const _currentPropertyId = curr.property_id;
          const _currentPropertyInterventions = acc[_currentPropertyId] || [];

          return {
            ...acc,
            [_currentPropertyId]: [..._currentPropertyInterventions, curr],
          };
        },
        {} as { [propertyId: string]: InterventionWithAllRelations[] },
      );

      const _interventionsByAdresses = Object.entries(interventions).map(([propertyId, interventions]) => {
        return interventions;
      }) as InterventionWithAllRelations[][];

      // Flatten to prevent double iteration later on
      const _flattenInterventionsByAdresses = Object.entries(interventions).flatMap(([propertyId, interventions]) => {
        return interventions;
      }) as InterventionWithAllRelations[];

      return [_flattenInterventionsByAdresses, _interventionsByAdresses];
    }, [userInterventions]);

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }

    fetchUserInterventions({ userId: session?.user?.id });
  }, [session?.user?.id]);

  return (
    <div className="intervention-page space-y-6 p-5 lg:p-10">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <p className="text-sm font-medium text-slate-500">Suivi technique</p>
          <h1 className="text-2xl font-bold tracking-tight text-darkBlueDK md:text-3xl lg:text-4xl">
            Mes incidents
          </h1>
        </div>

        <Link
          className="inline-flex w-fit items-center gap-2 rounded-full bg-pinkDK px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-pinkDK/90"
          href="/user/owner/interventions/create"
        >
          <PlusCircleIcon className="h-5 w-5" />
          <span>Déclarer un incident</span>
        </Link>
      </header>

      <div className="incident-list-container flex w-full flex-col">
        {isUserInterventionsLoading ? (
          <div className="py-12">
            <Loader />
          </div>
        ) : interventions.length > 0 ? (
          <>
            <header className="hidden h-12 grid-cols-[40fr_20fr_30fr_15fr] items-center justify-items-start text-xs font-semibold uppercase tracking-wide text-slate-500 md:grid">
              <p>Logement</p>
              <p>Nature de l&apos;incident</p>
              <p>Statut</p>
              <p>Date</p>
            </header>

            <div className="flex flex-col gap-4">
              {interventions
                .sort((a, b) => compareDesc(new Date(a.created_at), new Date(b.created_at)))
                .map((intervention) => (
                  <InterventionCard
                    key={`${session?.user?.id}-${intervention.intervention_id}`}
                    intervention={intervention}
                  />
                ))}
            </div>
          </>
        ) : (
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-slate-600">
              Vous n&apos;avez déclaré aucun incident à ce jour.
            </h3>
            <div className="blur-sm">
              <header className="hidden h-12 grid-cols-[40fr_20fr_30fr_15fr] items-center justify-items-start font-semibold md:grid">
                <p>Logement</p>
                <p>Nature de l&apos;incident</p>
                <p>Statut</p>
                <p>Date</p>
              </header>

              <div className="flex flex-col gap-4">
                <StaticInterventionCard />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* LIST INCIDENT BY ADRESSE */}
      {/* <div className={cn("grid gap-4 sm:grid-cols-3 md:grid-cols-4")}>
        {isUserInterventionsLoading ? (
          <Loader />
        ) : (
          interventionsByAdresses.map((interventions, interventionsIndex) => (
            <Fragment key={`${session?.user?.id}-${interventionsIndex}`}>
              {interventions.map((intervention, interventionIndex) => (
                <InterventionCard
                  key={`${session?.user?.id}-${intervention.intervention_id}`}
                  intervention={intervention}
                  isFirst={interventionIndex === 0}
                />
              ))}
            </Fragment>
          ))
        )}
      </div> */}
    </div>
  );
};
