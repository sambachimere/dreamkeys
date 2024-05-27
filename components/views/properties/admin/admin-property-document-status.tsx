import Link from "next/link";
import { useState, useEffect } from "react";

import { ExclamationCircleIcon, ClockIcon, XCircleIcon } from "@heroicons/react/24/outline";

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
  const [highestDocumentStatus, setHighestDocumentStatus] = useState<DocumentStatus>(DocumentStatus.MISSING);
  // const [documentStatusCounts, setDocumentStatusCounts] = useState<{ [key in DocumentStatus]?: number }>({
  //   [DocumentStatus.MISSING]: 0,
  // a  [DocumentStatus.PENDING]: 0,
  //   [DocumentStatus.APPROVED]: 0,
  //   [DocumentStatus.REJECTED]: 0,
  // });
  const [documentStatusCounts, setDocumentStatusCounts] = useState<any>({
    [DocumentStatus.MISSING]: 0,
    [DocumentStatus.PENDING]: 0,
    [DocumentStatus.APPROVED]: 0,
    [DocumentStatus.REJECTED]: 0,
  });

  useEffect(() => {
    getCurrentPropertyDocumentsStatus(property);
  }, [property]);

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
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-red-500 px-2 py-2 text-sm text-red-500">
          <ExclamationCircleIcon className="h-6" />
          <p>Incomplet</p>
        </div>
      );
    }

    if ((documentStatusCounts[DocumentStatus.PENDING] || 0) > 0) {
      return (
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-yellow-500 px-2 py-2 text-sm text-yellow-500">
          <ClockIcon className="h-6" />
          <p>En attente</p>
        </div>
      );
    }

    if ((documentStatusCounts[DocumentStatus.REJECTED] || 0) > 0) {
      return (
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-red-500 px-2 py-2 text-sm text-red-500">
          <XCircleIcon className="h-6" />
          <p>Rejeté</p>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="flex flex-col border-lightGrayDK">
      <div className="flex flex-col justify-between gap-2">
        <p className="text-sm font-semibold">Statut du dossier</p>
        <_DocumentStatusBadge />
      </div>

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

      <Link href={`/admin/dashboard/properties/${property.property_id}/supporting-documents`} className="text-sm">
        {DOCUMENT_STATUS_CRITICITY_MAP[highestDocumentStatus] > 1 ? (
          // STATUS MISSING OR REJECTED
          <button className="w-full whitespace-nowrap rounded-full bg-orange-500 px-4 py-2 text-white">
            Valider les justificatifs
          </button>
        ) : (
          // STATUS APPROVED OR PENDING
          <button className="w-full rounded-full bg-greenDK px-4 py-2 text-white">Voir les justificatifs</button>
        )}
      </Link>
    </div>
  );
}
