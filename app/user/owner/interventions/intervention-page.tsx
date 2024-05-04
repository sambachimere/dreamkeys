"use client";

import { InterventionCard } from "@/components/views/interventions/intervention-card";
import { Loader } from "@/components/ui/custom/loader/loader";
import { InterventionWithAllRelations } from "@/services/client/intervention-service";
import { useInterventionsStore } from "@/stores/InterventionsStore";
import { classNames } from "@/lib/classNames";
import { PlusIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Session } from "@supabase/supabase-js";

export type InterventionPageProps = {
  session: Session;
};
export const InterventionPage = ({ session }) => {
  const t = useTranslation();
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

    console.log("InterventionPage -> _interventionsByAdresses", _interventionsByAdresses);

    // Flatten to prevent double iteration later on
    const _flattenInterventionsByAdresses = Object.entries(interventions).flatMap(([propertyId, interventions]) => {
      return interventions;
    }) as InterventionWithAllRelations[];

    setInterventions(_flattenInterventionsByAdresses);
    setInterventionsByAdresses(_interventionsByAdresses);
  }, [userInterventions]);

  return (
    <div className="p-4">
      <header className="mb-8">
        <h2 className="text-4xl">Intervention en cours</h2>
      </header>

      <div className="mb-6">
        <Link
          className="group flex w-fit items-center gap-2 hover:text-greenDK"
          href="/user/owner/interventions/create"
        >
          <div className="w-fit rounded-full bg-orange-500 p-1 text-white group-hover:bg-greenDK">
            <PlusIcon className="w-6" />
          </div>
          <p>Declarer un incident</p>
        </Link>
      </div>

      {/* LIST INCIDENT BY ADRESSE */}
      <div className={classNames("grid gap-4 sm:grid-cols-3 md:grid-cols-4")}>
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
      </div>

      {/* <div className={classNames("grid grid-cols-3 md:grid-cols-4 gap-4")}>
        {interventions.map((intervention) => (
          <InterventionCard key={`${session?.user?.id}-${intervention.intervention_id}`} intervention={intervention} />
        ))}
      </div> */}
    </div>
  );
};
