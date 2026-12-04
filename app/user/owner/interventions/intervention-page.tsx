"use client";

import Link from "next/link";
import { useEffect, useMemo } from "react";
import { Session } from "@supabase/supabase-js";
import { PlusCircleIcon } from "@heroicons/react/24/solid";
import { compareDesc } from "date-fns";

import { InterventionCard } from "@/components/views/interventions/intervention-card";
import { Loader } from "@/components/ui/custom/loader/loader";
import { InterventionWithAllRelations } from "@/services/client/intervention-service";
import { useInterventionsStore } from "@/stores/interventions-store";

export type InterventionPageProps = {
  session: Session;
  initialInterventions?: InterventionWithAllRelations[];
};

export const InterventionPage = ({ session, initialInterventions }: InterventionPageProps) => {
  const [userInterventions, setUserInterventionList, fetchUserInterventions, isUserInterventionsLoading] =
    useInterventionsStore((state) => [
      state.userInterventions,
      state.setUserInterventionList,
      state.fetchUserInterventions,
      state.isUserInterventionsLoading,
    ]);

  useEffect(() => {
    if (Array.isArray(initialInterventions)) {
      setUserInterventionList(initialInterventions);
      return;
    }
    if (session?.user?.id) {
      fetchUserInterventions({ userId: session.user.id });
    }
  }, [session?.user?.id, initialInterventions]);

  const list = Array.isArray(initialInterventions) ? initialInterventions : userInterventions || [];
  const loading = Array.isArray(initialInterventions) ? false : isUserInterventionsLoading;

  const sortedInterventions = useMemo(() => {
    return [...list].sort((a, b) => compareDesc(new Date(a.created_at), new Date(b.created_at)));
  }, [list]);

  return (
    <div className="intervention-page space-y-6 p-5 lg:p-10">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-pinkDK">Suivi technique</p>
          <h1 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK md:text-3xl lg:text-4xl">
            Mes incidents
          </h1>
        </div>

        <Link
          className="inline-flex w-fit items-center gap-2 rounded-full bg-darkBlueDK px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-pinkDK"
          href="/user/owner/interventions/create"
        >
          <PlusCircleIcon className="h-5 w-5" aria-hidden="true" />
          <span>Déclarer un incident</span>
        </Link>
      </header>

      <div className="incident-list-container flex w-full flex-col">
        {loading ? (
          <div className="py-12">
            <Loader />
          </div>
        ) : sortedInterventions.length > 0 ? (
          <>
            <header className="hidden h-12 grid-cols-[40fr_20fr_30fr_15fr] items-center justify-items-start text-xs font-semibold uppercase tracking-wide text-slate-500 md:grid">
              <p>Logement</p>
              <p>Nature de l&apos;incident</p>
              <p>Statut</p>
              <p>Date</p>
            </header>

            <div className="flex flex-col gap-4">
              {sortedInterventions.map((intervention) => (
                <InterventionCard
                  key={`${session?.user?.id}-${intervention.intervention_id}`}
                  intervention={intervention}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="rounded-2xl border border-stone-200/80 bg-[#F7F5F2]/60 p-10 text-center">
            <p className="font-serif text-xl font-medium text-darkBlueDK">Aucun incident déclaré à ce jour</p>
            <p className="mt-2 text-sm text-slate-600">
              Dès qu&apos;un locataire ou vous-même déclarez une demande technique, vous pouvez suivre le devis, le
              créneau et la facture ici.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
