"use client";

import Link from "next/link";
import { useMemo } from "react";
import { Session } from "@supabase/supabase-js";
import { Plus, Wrench } from "lucide-react";
import { compareDesc } from "date-fns";

import { Button } from "@/components/ui/button";
import { InterventionCard } from "@/components/views/interventions/intervention-card";
import { InterventionWithAllRelations } from "@/services/client/intervention-service";

export type InterventionPageProps = {
  session: Session;
  initialInterventions?: InterventionWithAllRelations[];
};

export const InterventionPage = ({ session, initialInterventions = [] }: InterventionPageProps) => {
  const sortedInterventions = useMemo(() => {
    const safeList = Array.isArray(initialInterventions) ? initialInterventions : [];
    return [...safeList].sort((a, b) => compareDesc(new Date(a.created_at), new Date(b.created_at)));
  }, [initialInterventions]);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <header className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">Mes incidents</h1>
          <p className="text-sm text-slate-500">
            Suivez les demandes d&apos;intervention, validez les devis d&apos;artisans et consultez vos factures.
          </p>
        </div>

        <Button
          asChild
          className="h-9 w-fit rounded-lg bg-darkBlueDK px-4 text-sm font-medium text-white hover:bg-darkBlueDK/90"
        >
          <Link href="/user/owner/interventions/create" className="inline-flex items-center gap-1.5">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Déclarer un incident</span>
          </Link>
        </Button>
      </header>

      {sortedInterventions.length > 0 ? (
        <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-surface">
          <div className="hidden grid-cols-[minmax(220px,2.2fr)_1.2fr_1.8fr_110px] items-center gap-4 border-b border-slate-200/80 bg-slate-50/70 px-5 py-3 text-xs font-medium text-slate-500 md:grid">
            <span>Logement</span>
            <span>Nature de l&apos;incident</span>
            <span>Statut</span>
            <span className="text-right">Date</span>
          </div>

          <div className="divide-y divide-slate-100">
            {sortedInterventions.map((intervention) => (
              <InterventionCard
                key={`${session?.user?.id}-${intervention.intervention_id}`}
                intervention={intervention}
                userType="owner"
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-white px-6 py-14 text-center shadow-surface">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-darkBlueDK">
            <Wrench className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-darkBlueDK">Aucun incident déclaré à ce jour</h2>
          <p className="mt-1 max-w-md text-sm text-slate-500">
            Dès qu&apos;un locataire ou vous-même déclarez une demande technique, vous pourrez suivre le devis, le
            créneau et la facture ici.
          </p>
        </div>
      )}
    </div>
  );
};
