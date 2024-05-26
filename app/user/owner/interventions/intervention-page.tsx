"use client";

import { InterventionCard } from "@/components/views/interventions/intervention-card";
import { Loader } from "@/components/ui/custom/loader/loader";
import { InterventionWithAllRelations } from "@/services/client/intervention-service";
import { useInterventionsStore } from "@/stores/interventions-store";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Fragment, useEffect, useState } from "react";
import { Session } from "@supabase/supabase-js";
import { PlusCircleIcon } from "@heroicons/react/24/solid";
import { compareDesc } from "date-fns";

export type InterventionPageProps = {
  session: Session;
};
export const InterventionPage = ({ session }) => {
  const [userInterventions, fetchUserInterventions, isUserInterventionsLoading] = useInterventionsStore((state) => [
    state.userInterventions,
    state.fetchUserInterventions,
    state.isUserInterventionsLoading,
  ]);

  const [interventionsByAdresses, setInterventionsByAdresses] = useState<InterventionWithAllRelations[][]>([]);
  const [interventions, setInterventions] = useState<InterventionWithAllRelations[]>([]);

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }

    fetchUserInterventions({ userId: session?.user?.id });
  }, [session?.user?.id]);

  useEffect(() => {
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

    setInterventions(_flattenInterventionsByAdresses);
    setInterventionsByAdresses(_interventionsByAdresses);
  }, [userInterventions]);

  return (
    <div className="intervention-page p-5 lg:p-10">
      <header className="mb-8 space-y-2">
        <p className="text-base md:text-lg lg:text-xl">Mes incidents</p>
        <h2 className="text-2xl font-semibold md:text-3xl lg:text-4xl">Intervention en cours</h2>
      </header>

      <div className="mb-6">
        <div className="mb-6">
          <Link className="group flex w-fit items-center gap-2" href="/user/owner/interventions/create">
            <PlusCircleIcon className="w-10 text-pinkDK" />
            <p className="text-left text-lg font-semibold group-hover:text-pinkDK">Declarer un incident</p>
          </Link>
        </div>
      </div>

      <div className="incident-list-container flex w-full flex-col">
        <header className="grid h-12 grid-cols-[40fr_20fr_30fr_15fr] items-center justify-items-start font-semibold">
          <p>Logement</p>
          <p>Nature incident</p>
          <p>Status</p>
          <p>Date de l'incident</p>
        </header>

        <div className="flex flex-col gap-4">
          {isUserInterventionsLoading ? (
            <Loader />
          ) : (
            interventions
              .sort((a, b) => {
                return compareDesc(new Date(a.created_at), new Date(b.created_at));
              })
              .map((intervention, interventionIndex) => (
                <InterventionCard
                  key={`${session?.user?.id}-${intervention.intervention_id}`}
                  intervention={intervention}
                  isFirst={interventionIndex === 0}
                />
              ))
          )}
        </div>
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
