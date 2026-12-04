"use client";

import { Button } from "@/components/ui/button";
import { AvatarItem } from "@/components/ui/custom/avatar-item";
import { cn } from "@/lib/utils";
import { ApplicationWithAllRelations } from "@/services/client/application-service";
import Link from "next/link";
import { useEffect } from "react";
import { useTenantSearchStore } from "@/stores/tenant-search/tenant-search-store";
import { ApplicationsList } from "@/components/views/tenant-search/tenant-search-details/applications-list";
import { TenantSearchPropertyDetails } from "@/components/views/tenant-search/tenant-search-property-details";

export type TenantSearchDetailsPageProps = {
  applications: ApplicationWithAllRelations[];
};
export function TenantSearchDetailsPage({ applications }: TenantSearchDetailsPageProps) {
  const { currentApplications, setCurrentApplications } = useTenantSearchStore();

  useEffect(() => {
    setCurrentApplications(applications);
  }, [applications]);

  return (
    <div className="tenant-search-details-page flex basis-auto flex-col gap-10 p-5 lg:p-10">
      <header className="flex flex-wrap gap-2 md:flex-nowrap">
        <div className="flex w-full flex-col gap-2">
          <p className="font-semibold text-darkGrayDK">Candidatures</p>
          <h2 className="text-3xl font-bold md:text-4xl">Recherche locataire</h2>
        </div>

        <div className="flex w-full items-end justify-start  md:justify-end">
          <Link href="/user/owner/tenant-search">
            <Button
              className={cn(
                "flex items-center justify-center gap-2 rounded-xl border border-black bg-white px-4 py-2 font-semibold text-black",
                "hover:border-pinkDK hover:bg-pinkDK hover:text-white",
              )}
            >
              Revenir en arrière
            </Button>
          </Link>
        </div>
      </header>

      {applications?.[0]?.properties ? (
        <div className="flex w-fit flex-col gap-4 rounded-2xl border border-stone-200/80 bg-[#F7F5F2] p-5">
          <TenantSearchPropertyDetails property={applications[0].properties} />

          <div className="flex h-fit w-fit items-center gap-4 px-2">
            <AvatarItem fallback={String(currentApplications.length)} />

            <div>
              <p className="text-sm font-semibold text-darkBlueDK md:text-base">
                Vous avez reçu <span className="tabular-nums text-pinkDK">{currentApplications.length}</span>{" "}
                {currentApplications.length > 1 ? "candidatures" : "candidature"}
              </p>
              <p className="text-xs text-slate-600 md:text-sm">Comparez les dossiers vérifiés pour choisir votre locataire</p>
            </div>
          </div>
        </div>
      ) : null}

      <ApplicationsList />
    </div>
  );
}
