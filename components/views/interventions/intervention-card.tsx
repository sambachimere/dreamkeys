"use client";

import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import { Droplets, Flame, KeyRound, Wrench, Zap } from "lucide-react";

import { InterventionWithAllRelations } from "@/services/client/intervention-service";
import { getFirstPropertyPhotoUrl } from "@/lib/formatters";
import { getInterventionStatusInfo, getToneBadgeClasses } from "@/lib/intervention-status";
import { cn, fromIncidentTypeToText } from "@/lib/utils";
import { IncidentTypes } from "@/types/database/incident-types";
import ProprietyCreationInProgress from "@/public/images/propriety-creation-in-progress.png";

type InterventionCardProps = {
  intervention: InterventionWithAllRelations | null;
  userType?: string;
  isInterventionDetailsPage?: boolean;
  href?: string;
};

function IncidentIcon({ type }: { type?: string | null }) {
  switch (type) {
    case "plumbing_damage":
    case "water_damage":
      return <Droplets className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />;
    case "heating_damage":
      return <Flame className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />;
    case "electrical_damage":
      return <Zap className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />;
    case "locksmith_damage":
      return <KeyRound className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />;
    default:
      return <Wrench className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />;
  }
}

export function InterventionCard({
  intervention,
  userType = "owner",
  isInterventionDetailsPage = false,
  href,
}: InterventionCardProps) {
  if (!intervention) return null;

  const property = intervention.properties;
  const coverUrl = getFirstPropertyPhotoUrl(property?.property_photos);
  const statusInfo = getInterventionStatusInfo(intervention);
  const targetHref = href || `/user/${userType}/interventions/${intervention.intervention_id}`;
  const formattedDate = intervention.created_at ? format(new Date(intervention.created_at), "dd/MM/yyyy") : "—";

  const content = (
    <div
      className={cn(
        "grid grid-cols-1 items-center gap-4 px-5 py-4 transition-colors md:grid-cols-[minmax(220px,2.2fr)_1.2fr_1.8fr_110px]",
        !isInterventionDetailsPage && "hover:bg-slate-50/80",
      )}
    >
      <div className="flex min-w-0 items-center gap-3.5">
        {property?.property_photos?.length ? (
          <img
            src={coverUrl}
            alt={property?.address || "Logement"}
            className="h-12 w-12 shrink-0 rounded-lg object-cover bg-slate-100"
          />
        ) : (
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 p-1">
            <Image src={ProprietyCreationInProgress} alt="Logement" className="h-full w-full object-contain" />
          </div>
        )}
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-darkBlueDK">{property?.address || "Logement"}</p>
          {intervention.cause ? <p className="truncate text-xs text-slate-500">{intervention.cause}</p> : null}
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm text-darkBlueDK">
        <IncidentIcon type={intervention.intervention_type} />
        <span className="truncate">
          {fromIncidentTypeToText(intervention.intervention_type as IncidentTypes) || "Incident technique"}
        </span>
      </div>

      <div>
        <span
          className={cn(
            "inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium",
            getToneBadgeClasses(statusInfo.tone),
          )}
        >
          {statusInfo.label}
        </span>
      </div>

      <div className="text-sm tabular-nums text-slate-500 md:text-right">{formattedDate}</div>
    </div>
  );

  if (isInterventionDetailsPage) {
    return <div className="rounded-xl border border-slate-200/80 bg-white shadow-surface">{content}</div>;
  }

  return (
    <Link
      href={targetHref}
      className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-darkBlueDK"
    >
      {content}
    </Link>
  );
}

export function ComputedStepLabelAndIcon({ intervention }: { intervention?: InterventionWithAllRelations | null }) {
  const statusInfo = getInterventionStatusInfo(intervention);
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium",
        getToneBadgeClasses(statusInfo.tone),
      )}
    >
      {statusInfo.label}
    </span>
  );
}
