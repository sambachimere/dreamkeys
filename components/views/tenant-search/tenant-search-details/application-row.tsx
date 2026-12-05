"use client";

import { useState } from "react";
import { Eye } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ApplicationWithAllRelations } from "@/services/client/application-service";
import { ApplicationStatus } from "@/components/views/tenant-search/tenant-search-details/application-status";
import { ApplicationRowDetailsModal } from "@/components/views/tenant-search/tenant-search-details/application-row-details-modal";

const RENTAL_DURATION_LABELS: Record<string, string> = {
  LESS_THAN_A_YEAR: "Moins d'un an",
  ONE_TO_TWO_YEARS: "1 à 2 ans",
  TWO_TO_THREE_YEARS: "2 à 3 ans",
  MORE_THAN_THREE_YEARS: "Plus de 3 ans",
  UNDETERMINED: "Indéterminée",
};

export type ApplicationRowProps = {
  application: ApplicationWithAllRelations;
};

export function ApplicationRow({ application }: ApplicationRowProps) {
  const profiles = application.tenant_files?.profiles;
  const tenantFiles = application.tenant_files;
  const firstName = profiles?.first_name || "";
  const lastName = profiles?.last_name || "";
  const fullname = `${firstName} ${lastName}`.trim() || application.name || "Candidat";
  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase() || "DK";
  const durationLabel =
    (tenantFiles?.prefered_rental_duration && RENTAL_DURATION_LABELS[tenantFiles.prefered_rental_duration]) ||
    "Longue durée";

  const [showModal, setShowModal] = useState(false);

  return (
    <div className="grid grid-cols-1 items-center gap-4 px-5 py-4 md:grid-cols-[minmax(200px,2fr)_1.2fr_1.4fr_160px]">
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xs font-semibold text-darkBlueDK">
          {initials}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-darkBlueDK">{fullname}</p>
          {profiles?.email ? <p className="truncate text-xs text-slate-500">{profiles.email}</p> : null}
        </div>
      </div>

      <p className="text-sm text-slate-600">{durationLabel}</p>

      <div>
        <ApplicationStatus application={application} />
      </div>

      <div className="flex md:justify-end">
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-8 rounded-lg border-slate-200 bg-white px-3 text-xs font-medium text-darkBlueDK hover:bg-slate-50"
          onClick={() => setShowModal(true)}
        >
          <Eye className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
          Voir le dossier
        </Button>
      </div>

      <ApplicationRowDetailsModal application={application} showModal={showModal} setShowModal={setShowModal} />
    </div>
  );
}
