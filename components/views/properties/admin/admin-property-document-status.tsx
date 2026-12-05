"use client";

import Link from "next/link";
import { useMemo } from "react";

import { Button } from "@/components/ui/button";
import { PropertiesWithAllRelations } from "@/services/client/properties-service";
import {
  DocumentStatus,
  getPropertyDocumentsStatusMap,
  getDocumentStatusCount,
  getPropertyDocumentsHighestStatus,
  DOCUMENT_STATUS_CRITICITY_MAP,
} from "@/lib/properties-documents-utils";

export type PropertyDocumentStatusProps = {
  property: PropertiesWithAllRelations;
};

export function AdminPropertyDocumentStatus({ property }: PropertyDocumentStatusProps) {
  const { counts, highest } = useMemo(() => {
    const docRow = property?.properties_documents?.[0];
    if (!docRow) {
      return {
        counts: {
          [DocumentStatus.MISSING]: 0,
          [DocumentStatus.PENDING]: 0,
          [DocumentStatus.APPROVED]: 0,
          [DocumentStatus.REJECTED]: 0,
        },
        highest: DocumentStatus.MISSING,
      };
    }
    const statusMap = getPropertyDocumentsStatusMap(docRow);
    return {
      counts: getDocumentStatusCount(statusMap),
      highest: getPropertyDocumentsHighestStatus(statusMap),
    };
  }, [property]);

  const missing = counts[DocumentStatus.MISSING] || 0;
  const pending = counts[DocumentStatus.PENDING] || 0;
  const rejected = counts[DocumentStatus.REJECTED] || 0;
  const needsValidation = DOCUMENT_STATUS_CRITICITY_MAP[highest] > 1;

  const badge =
    rejected > 0
      ? { label: "Rejeté", cls: "bg-red-50 text-red-700" }
      : missing > 0
        ? { label: "Incomplet", cls: "bg-amber-50 text-amber-700" }
        : pending > 0
          ? { label: "En attente", cls: "bg-sky-50 text-sky-700" }
          : { label: "Complet", cls: "bg-emerald-50 text-emerald-700" };

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-slate-500">Justificatifs</p>
          <span className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-medium ${badge.cls}`}>
            {badge.label}
          </span>
        </div>

        <div className="space-y-0.5 text-xs tabular-nums">
          {missing > 0 ? (
            <p className="text-amber-700">
              {missing} document{missing > 1 ? "s" : ""} manquant{missing > 1 ? "s" : ""}
            </p>
          ) : null}
          {pending > 0 ? (
            <p className="text-sky-700">
              {pending} document{pending > 1 ? "s" : ""} en vérification
            </p>
          ) : null}
          {rejected > 0 ? (
            <p className="text-red-600">
              {rejected} document{rejected > 1 ? "s" : ""} rejeté{rejected > 1 ? "s" : ""}
            </p>
          ) : null}
          {missing === 0 && pending === 0 && rejected === 0 ? (
            <p className="text-slate-500">Toutes les pièces sont validées</p>
          ) : null}
        </div>
      </div>

      <Button
        asChild
        size="sm"
        variant="outline"
        className="h-9 w-full rounded-lg border-slate-200 bg-white text-xs font-medium text-darkBlueDK hover:bg-slate-50"
      >
        <Link href={`/admin/dashboard/properties/${property.property_id}/supporting-documents`}>
          {needsValidation ? "Vérifier les justificatifs" : "Voir les justificatifs"}
        </Link>
      </Button>
    </div>
  );
}
