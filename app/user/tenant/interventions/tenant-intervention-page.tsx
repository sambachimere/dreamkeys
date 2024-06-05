"use client";

import Link from "next/link";
import { Fragment, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Session } from "@supabase/supabase-js";

import { TenantInterventionCard } from "./tenant-intervention-card";
import { Loader } from "@/components/ui/custom/loader/loader";
import { InterventionWithAllRelations } from "@/services/client/intervention-service";
import { useInterventionsStore } from "@/stores/interventions-store";
import { cn } from "@/lib/utils";
import { PlusCircleIcon } from "@heroicons/react/24/solid";
import { compareDesc } from "date-fns";
import { InterventionCard } from "@/components/views/interventions/intervention-card";
import { StaticInterventionCard } from "@/components/ui/custom/interventions/static-intervention-card";

export type InterventionPageProps = {
  session: Session;
};
export const TenantInterventionPage = ({ session, tenantFile }) => {
  const t = useTranslation();
  const [userInterventions, fetchUserInterventions, fetchInterventionsByTenantFileId, isUserInterventionsLoading] =
    useInterventionsStore((state) => [
      state.userInterventions,
      state.fetchUserInterventions,
      state.fetchInterventionsByTenantFileId,
      state.isUserInterventionsLoading,
    ]);

  const [interventionsByAdresses, setInterventionsByAdresses] = useState<InterventionWithAllRelations[][]>([]);

  const [interventions, setInterventions] = useState<InterventionWithAllRelations[]>([]);

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }
    console.log("TenantInterventionPage --> userId: ", session?.user?.id);

    // fetchUserInterventions({ userId: session?.user?.id });
    fetchInterventionsByTenantFileId({ tenantFileId: 18 });
    // fetchInterventionsByTenantFileId({ tenantFileId: tenantFile.tenant_file_id });
  }, [session?.user?.id]);

  useEffect(() => {
    // Aggregate by adresse
    const interventions = userInterventions?.reduce(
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

    // console.log("TenantInterventionPage -> _interventionsByAdresses", _interventionsByAdresses);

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
        <h2 className="text-2xl font-semibold md:text-3xl lg:text-4xl">Incidents</h2>
      </header>

      <div className="mb-6">
        <div className="mb-6">
          <Link className="group flex w-fit items-center gap-2" href="/user/owner/interventions/create">
            <PlusCircleIcon className="w-10 text-pinkDK" />
            <p className="text-left text-lg font-semibold group-hover:text-pinkDK">Declarer un incident</p>
          </Link>
        </div>
      </div>

      <div className="tenant-incident-list-container flex w-full flex-col">
        {interventions.length > 0 ? (
          <>
            <header className="hidden h-12 grid-cols-[40fr_20fr_30fr_15fr] items-center justify-items-start font-semibold md:grid">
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
                      userType="tenant"
                    />
                  ))
              )}
            </div>
          </>
        ) : (
          <div>
            <h3>Vous n'avez déclaré aucun incident à ce jour.</h3>
            <div className="blur-sm">
              <header className="hidden h-12 grid-cols-[40fr_20fr_30fr_15fr] items-center justify-items-start font-semibold md:grid">
                <p>Logement</p>
                <p>Nature incident</p>
                <p>Status</p>
                <p>Date de l'incident</p>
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
                <TenantInterventionCard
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
