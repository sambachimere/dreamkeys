"use client";

import { ApplicationRow } from "@/components/views/tenant-search/tenant-search-details/application-row";
import { useTenantSearchStore } from "@/stores/tenant-search/tenant-search-store";
import { ApplicationWithAllRelations } from "@/services/client/application-service";

export type ApplicationsListProps = {
  initialApplications?: ApplicationWithAllRelations[];
};

export function ApplicationsList({ initialApplications }: ApplicationsListProps) {
  const { currentApplications } = useTenantSearchStore();
  const rows =
    Array.isArray(currentApplications) && currentApplications.length > 0
      ? currentApplications
      : initialApplications || [];

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-surface">
      <div className="hidden grid-cols-[minmax(200px,2fr)_1.2fr_1.4fr_160px] items-center gap-4 border-b border-slate-200/80 bg-slate-50/70 px-5 py-3 text-xs font-medium text-slate-500 md:grid">
        <span>Candidat</span>
        <span>Durée souhaitée</span>
        <span>Statut</span>
        <span className="text-right">Action</span>
      </div>

      <div className="divide-y divide-slate-100">
        {rows.map((currentApplication) => (
          <ApplicationRow key={currentApplication.application_id} application={currentApplication} />
        ))}
      </div>
    </div>
  );
}
