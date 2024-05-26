"use client";

import Link from "next/link";
import { useState, useEffect, useMemo } from "react";

import { PropertiesWithAllRelations } from "@/services/client/properties-service";
import {
  DocumentStatus,
  getPropertyDocumentsStatusMap,
  getDocumentStatusCount,
  getPropertyDocumentsHighestStatus,
  DOCUMENT_STATUS_CRITICITY_MAP,
} from "@/lib/properties-documents-utils";
import { ExclamationCircleIcon, ClockIcon, XCircleIcon, CheckCircleIcon } from "@heroicons/react/24/outline";
import { ApplicationStatuses } from "@/types/database/application-statuses";
import { differenceInMonths, format } from "date-fns";

export type PropertyDocumentStatusProps = {
  property: PropertiesWithAllRelations;
};
export function PropertyDocumentStatus({ property }: PropertyDocumentStatusProps) {
  const [highestDocumentStatus, setHighestDocumentStatus] = useState<DocumentStatus>(DocumentStatus.MISSING);
  const [documentStatusCounts, setDocumentStatusCounts] = useState<any>({
    [DocumentStatus.MISSING]: 0,
    [DocumentStatus.PENDING]: 0,
    [DocumentStatus.APPROVED]: 0,
    [DocumentStatus.REJECTED]: 0,
  });

  const currentConfirmedApplication = useMemo(() => {
    return property.applications.find((application) => {
      const isCurrentPeriod =
        new Date(application.rental_start_date) <= new Date() &&
        (application.rental_end_date === null || new Date() <= new Date(application.rental_end_date));

      return application.status === ApplicationStatuses.CONFIRMED && isCurrentPeriod;
    });
  }, [property.applications]);

  useEffect(() => {
    getCurrentPropertyDocumentsStatus(property);
  }, [property]);

  const isApproved = useMemo(() => {
    return (
      !documentStatusCounts[DocumentStatus.MISSING] &&
      !documentStatusCounts[DocumentStatus.PENDING] &&
      !documentStatusCounts[DocumentStatus.REJECTED] &&
      documentStatusCounts[DocumentStatus.APPROVED] > 0
    );
  }, [documentStatusCounts]);

  function getCurrentPropertyDocumentsStatus(property: PropertiesWithAllRelations) {
    if (!property.properties_documents) {
      console.warn("No property document found");
      return;
    }

    const propertyDocumentsStatusMap = getPropertyDocumentsStatusMap(property.properties_documents[0]);
    const _documentStatusCounts = getDocumentStatusCount(propertyDocumentsStatusMap);
    const _propertyDocumentsHighestStatus = getPropertyDocumentsHighestStatus(propertyDocumentsStatusMap);

    setDocumentStatusCounts(_documentStatusCounts);
    setHighestDocumentStatus(_propertyDocumentsHighestStatus);
  }

  const _DocumentStatusBadge = () => {
    if ((documentStatusCounts[DocumentStatus.MISSING] || 0) > 0) {
      return (
        <div className="flex h-fit w-fit min-w-fit items-center justify-center gap-1 rounded-full border border-red-500 px-2 py-2 text-red-500">
          <ExclamationCircleIcon className="h-6" />
          <p>Incomplet</p>
        </div>
      );
    }

    if ((documentStatusCounts[DocumentStatus.PENDING] || 0) > 0) {
      return (
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-yellow-500 px-2 py-2 text-yellow-500">
          <ClockIcon className="h-6" />
          <p>En attente</p>
        </div>
      );
    }

    if ((documentStatusCounts[DocumentStatus.REJECTED] || 0) > 0) {
      return (
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-red-500 px-2 py-2 text-red-500">
          <XCircleIcon className="h-6" />
          <p>Rejeté</p>
        </div>
      );
    }

    if ((documentStatusCounts[DocumentStatus.APPROVED] || 0) > 0) {
      return (
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-greenDK px-2 py-2 text-greenDK">
          <CheckCircleIcon className="h-6" />
          <p>Complet</p>
        </div>
      );
    }

    return null;
  };

  function _StatusDetails() {
    if (Boolean(currentConfirmedApplication)) {
      const rentElaspedMonths = differenceInMonths(new Date(), new Date(currentConfirmedApplication.rental_start_date));
      const generatedIncome = property.rent * rentElaspedMonths;

      return (
        <div className="my-2 flex h-full w-full items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 min-w-4 rounded-full bg-[#21B86E]" />
            <p className="text-sm font-semibold">
              Loué depuis {format(new Date(currentConfirmedApplication.rental_start_date), "dd/MM/yyyy")}
            </p>
          </div>

          <div className="w-full space-y-2 rounded-md bg-white p-2 text-center font-semibold text-blackDK sm:w-fit">
            <p className="text-sm">Revenus générés</p>
            <p className="">{generatedIncome.toLocaleString("fr")} €</p>
          </div>
        </div>
      );
    }

    if (isApproved) {
      return (
        <div className="flex h-full min-h-[100px] w-full items-center justify-center gap-2">
          <div className="h-4 w-4 rounded-full bg-[#21B86E]" />
          <p className="text-sm font-semibold">En attente de candidatures</p>
        </div>
      );
    }

    return (
      <div className="grid min-h-[100px] grid-rows-3 gap-1 py-4 text-sm [&>*]:flex [&>*]:items-center">
        {documentStatusCounts[DocumentStatus.MISSING] && documentStatusCounts[DocumentStatus.MISSING] > 0 ? (
          <p className="h-full border-l-2 border-orange-500 pl-4 font-semibold">
            <span className="mr-1 text-orange-500">{documentStatusCounts[DocumentStatus.MISSING]}</span>
            documents manquants
          </p>
        ) : null}
        {documentStatusCounts[DocumentStatus.PENDING] && documentStatusCounts[DocumentStatus.PENDING] > 0 ? (
          <p className="h-full border-l-2 border-blue-500 pl-4 font-semibold">
            <span className="mr-1 text-blue-500">{documentStatusCounts[DocumentStatus.PENDING]}</span>documents en
            verifications
          </p>
        ) : null}
        {documentStatusCounts[DocumentStatus.REJECTED] && documentStatusCounts[DocumentStatus.REJECTED] > 0 ? (
          <p className="h-full border-l-2 border-red-500 pl-4 font-semibold">
            <span className="mr-1 text-red-500">{documentStatusCounts[DocumentStatus.REJECTED]}</span>documents rejectés
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div className="property-document-status flex h-full flex-col justify-between">
      {!isApproved ? (
        <div className="flex items-center justify-between">
          <p className="font-semibold">Statut du dossier</p>
          <_DocumentStatusBadge />
        </div>
      ) : null}

      <_StatusDetails />

      <div className="w-full">
        <Link href={`/user/owner/properties/${property.property_id}/supporting-documents`}>
          {DOCUMENT_STATUS_CRITICITY_MAP[highestDocumentStatus] > 1 ? (
            // STATUS MISSING OR REJECTED
            <button className="w-full rounded-md bg-orange-500 px-4 py-2 font-semibold text-white">
              Télécharger les justificatifs
            </button>
          ) : (
            // STATUS APPROVED OR PENDING
            <button className="w-full rounded-md bg-greenDK px-4 py-2 font-semibold text-white">
              Voir les justificatifs
            </button>
          )}
        </Link>
      </div>
    </div>
  );
}
