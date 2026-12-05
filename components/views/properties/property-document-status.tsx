"use client";

import Link from "next/link";
import { useMemo } from "react";
import { differenceInMonths, format } from "date-fns";

import { Button } from "@/components/ui/button";
import { PropertiesWithAllRelations } from "@/services/client/properties-service";
import {
  DocumentStatus,
  getPropertyDocumentsStatusMap,
  getDocumentStatusCount,
  getPropertyDocumentsHighestStatus,
  DOCUMENT_STATUS_CRITICITY_MAP,
} from "@/lib/properties-documents-utils";
import { ApplicationStatuses } from "@/types/database/application-statuses";
import { formatCurrency } from "@/lib/formatters";

export type PropertyDocumentStatusProps = {
  property: PropertiesWithAllRelations;
};

export function PropertyDocumentStatus({ property }: PropertyDocumentStatusProps) {
  const { documentStatusCounts, highestDocumentStatus } = useMemo(() => {
    const docRow = property?.properties_documents?.[0];
    if (!docRow) {
      return {
        documentStatusCounts: {
          [DocumentStatus.MISSING]: 0,
          [DocumentStatus.PENDING]: 0,
          [DocumentStatus.APPROVED]: 0,
          [DocumentStatus.REJECTED]: 0,
        },
        highestDocumentStatus: DocumentStatus.MISSING,
      };
    }
    const statusMap = getPropertyDocumentsStatusMap(docRow);
    return {
      documentStatusCounts: getDocumentStatusCount(statusMap),
      highestDocumentStatus: getPropertyDocumentsHighestStatus(statusMap),
    };
  }, [property]);

  const currentConfirmedApplication = useMemo(() => {
    return (property.applications || []).find((application) => {
      const isCurrentPeriod =
        new Date(application.rental_start_date) <= new Date() &&
        (application.rental_end_date === null || new Date() <= new Date(application.rental_end_date));

      return application.status === ApplicationStatuses.CONFIRMED && isCurrentPeriod;
    });
  }, [property.applications]);

  const missingCount = documentStatusCounts[DocumentStatus.MISSING] || 0;
  const pendingCount = documentStatusCounts[DocumentStatus.PENDING] || 0;
  const rejectedCount = documentStatusCounts[DocumentStatus.REJECTED] || 0;
  const approvedCount = documentStatusCounts[DocumentStatus.APPROVED] || 0;
  const isApproved = missingCount === 0 && pendingCount === 0 && rejectedCount === 0 && approvedCount > 0;
  const needsAction = DOCUMENT_STATUS_CRITICITY_MAP[highestDocumentStatus] > 1;

  const badge =
    rejectedCount > 0
      ? { label: "Pièce rejetée", cls: "bg-red-50 text-red-700" }
      : missingCount > 0
        ? { label: "Incomplet", cls: "bg-amber-50 text-amber-700" }
        : pendingCount > 0
          ? { label: "En vérification", cls: "bg-slate-100 text-slate-700" }
          : { label: "Complet", cls: "bg-emerald-50 text-emerald-700" };

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-slate-500">Statut du dossier</span>
          <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${badge.cls}`}>
            {badge.label}
          </span>
        </div>

        {currentConfirmedApplication ? (
          <div className="space-y-1">
            <p className="text-sm font-medium text-darkBlueDK">
              Loué depuis le {format(new Date(currentConfirmedApplication.rental_start_date), "dd/MM/yyyy")}
            </p>
            <p className="text-xs text-slate-500 tabular-nums">
              Revenus générés :{" "}
              <span className="font-semibold text-emerald-700">
                {formatCurrency(
                  (property.rent || 0) *
                    Math.max(1, differenceInMonths(new Date(), new Date(currentConfirmedApplication.rental_start_date))),
                )}
              </span>
            </p>
          </div>
        ) : isApproved ? (
          <p className="text-sm text-slate-600">Dossier complet — en attente de candidatures.</p>
        ) : (
          <ul className="space-y-1 text-xs tabular-nums">
            {missingCount > 0 ? (
              <li className="text-amber-700">
                <span className="font-semibold">{missingCount}</span> document{missingCount > 1 ? "s" : ""} manquant
                {missingCount > 1 ? "s" : ""}
              </li>
            ) : null}
            {pendingCount > 0 ? (
              <li className="text-slate-600">
                <span className="font-semibold">{pendingCount}</span> document{pendingCount > 1 ? "s" : ""} en
                vérification
              </li>
            ) : null}
            {rejectedCount > 0 ? (
              <li className="text-red-600">
                <span className="font-semibold">{rejectedCount}</span> document{rejectedCount > 1 ? "s" : ""} rejeté
                {rejectedCount > 1 ? "s" : ""}
              </li>
            ) : null}
          </ul>
        )}
      </div>

      <Button
        asChild
        size="sm"
        variant={needsAction ? "default" : "outline"}
        className={
          needsAction
            ? "h-9 w-full rounded-lg bg-darkBlueDK text-xs font-medium text-white hover:bg-darkBlueDK/90"
            : "h-9 w-full rounded-lg border-slate-200 bg-white text-xs font-medium text-darkBlueDK hover:bg-slate-50"
        }
      >
        <Link href={`/user/owner/properties/${property.property_id}/supporting-documents`}>
          {needsAction ? "Compléter les justificatifs" : "Voir les justificatifs"}
        </Link>
      </Button>
    </div>
  );
}
