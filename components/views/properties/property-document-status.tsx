import Link from "next/link";
import { useState, useEffect } from "react";

import { PropertiesWithAllRelations } from "@/services/client/properties-service";
import {
  DocumentStatus,
  getPropertyDocumentsStatusMap,
  getDocumentStatusCount,
  getPropertyDocumentsHighestStatus,
  DOCUMENT_STATUS_CRITICITY_MAP,
} from "@/lib/properties-documents-utils";
import { ExclamationCircleIcon, ClockIcon, XCircleIcon } from "@heroicons/react/24/outline";

export type PropertyDocumentStatusProps = {
  property: PropertiesWithAllRelations;
};
export function PropertyDocumentStatus({ property }: PropertyDocumentStatusProps) {
  const [highestDocumentStatus, setHighestDocumentStatus] = useState<DocumentStatus>(DocumentStatus.MISSING);
  // temp-error-type-fix?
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
        <div className="flex h-fit w-fit min-w-fit items-center justify-center gap-1 rounded-md border border-red-500 px-2 py-2 text-red-500">
          <ExclamationCircleIcon className="h-6" />
          <p>Incomplet</p>
        </div>
      );
    }

    if ((documentStatusCounts[DocumentStatus.PENDING] || 0) > 0) {
      return (
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-md border border-yellow-500 px-2 py-2 text-yellow-500">
          <ClockIcon className="h-6" />
          <p>En attente</p>
        </div>
      );
    }

    if ((documentStatusCounts[DocumentStatus.REJECTED] || 0) > 0) {
      return (
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-md border border-red-500 px-2 py-2 text-red-500">
          <XCircleIcon className="h-6" />
          <p>Rejeté</p>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <p className="font-semibold">Statut du dossier</p>
        <_DocumentStatusBadge />
      </div>

      <div className="grid grid-rows-3 gap-1 py-4 text-sm [&>*]:flex [&>*]:items-center">
        {(documentStatusCounts[DocumentStatus.MISSING] || 0) > 0 && (
          <p className="h-full border-l-2 border-orange-500 pl-4">
            {documentStatusCounts[DocumentStatus.MISSING]} Documents manquants
          </p>
        )}
        {(documentStatusCounts[DocumentStatus.PENDING] || 0) > 0 && (
          <p className="h-full border-l-2 border-blue-500 pl-4">
            {documentStatusCounts[DocumentStatus.PENDING]} Documents en verifications
          </p>
        )}
        {(documentStatusCounts[DocumentStatus.REJECTED] || 0) > 0 && (
          <p className="h-full border-l-2 border-red-500 pl-4">
            {documentStatusCounts[DocumentStatus.REJECTED]} Documents rejectés
          </p>
        )}
      </div>

      <div className="w-full">
        {/* <Link
          href={`/user/owner/properties/${property.property_id}`}
          className="w-full px-4 py-2 bg-greenDK rounded-md text-white text-center"
        >
          Voir le logement
        </Link> */}
        <Link href={`/user/owner/properties/${property.property_id}/supporting-documents`}>
          {DOCUMENT_STATUS_CRITICITY_MAP[highestDocumentStatus] > 1 ? (
            // STATUS MISSING OR REJECTED
            <button className="w-full rounded-md font-semibold bg-orange-500 px-4 py-2 text-white">
              Télécharger les justificatifs
            </button>
          ) : (
            // STATUS APPROVED OR PENDING
            <button className="w-full rounded-md font-semibold bg-greenDK px-4 py-2 text-white">Voir les justificatifs</button>
          )}
        </Link>
      </div>
    </div>
  );
}
