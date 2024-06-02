"use client";

import { ApplicationRow } from "@/components/views/tenant-search/tenant-search-details/application-row";
import { useTenantSearchStore } from "@/stores/tenant-search/tenant-search-store";

export type ApplicationsListProps = {};
export function ApplicationsList({}: ApplicationsListProps) {
  const { currentApplications } = useTenantSearchStore();

  return (
    <div className="applications-listflex flex-col gap-4">
      <header className="mb-4 hidden grid-cols-5 items-center justify-items-center px-4 text-base md:grid">
        <div className=" w-full"></div>
        <p className="font-semibold text-darkGrayDK">Nom</p>
        <p className="font-semibold text-darkGrayDK">Durée de location</p>
        <p className="font-semibold text-darkGrayDK">Statut</p>
        <p className="font-semibold text-darkGrayDK">Dossier</p>
      </header>

      {currentApplications.map((currentApplication) => (
        <ApplicationRow key={currentApplication.application_id} application={currentApplication} />
      ))}
    </div>
  );
}
