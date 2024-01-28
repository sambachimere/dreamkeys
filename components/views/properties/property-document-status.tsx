import Link from "next/link";
import { useState, useEffect } from "react";

import { PropertiesWithAllRelations } from "@/services/client/properties-service";
import {
  DocumentStatus,
  getPropertyDocumentsStatusMap,
  getDocumentStatusCount,
  getPropertyDocumentsHighestStatus,
  DOCUMENT_STATUS_CRITICITY_MAP,
} from "@/lib/PropertiesDocumentsUtils";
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
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-red-500 border border-red-500 rounded-full">
          <ExclamationCircleIcon className="h-6" />
          <p>Incomplet</p>
        </div>
      );
    }

    if ((documentStatusCounts[DocumentStatus.PENDING] || 0) > 0) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-yellow-500 border border-yellow-500 rounded-full">
          <ClockIcon className="h-6" />
          <p>En attente</p>
        </div>
      );
    }

    if ((documentStatusCounts[DocumentStatus.REJECTED] || 0) > 0) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-red-500 border border-red-500 rounded-full">
          <XCircleIcon className="h-6" />
          <p>Rejeté</p>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="sm:w-1/2 flex flex-col justify-between border-b-2 sm:border-l-2 border-lightGrayDK">
      <div className="flex justify-between items-center">
        <p className="font-semibold">Statut du dossier</p>
        <_DocumentStatusBadge />
      </div>

      <div className="grid grid-rows-3 gap-1 py-4 [&>*]:flex [&>*]:items-center text-sm">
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
          className="w-full px-4 py-2 bg-greenDK rounded-full text-white text-center"
        >
          Voir le logement
        </Link> */}
        <Link href={`/user/owner/properties/${property.property_id}/supporting-documents`}>
          {DOCUMENT_STATUS_CRITICITY_MAP[highestDocumentStatus] > 1 ? (
            // STATUS MISSING OR REJECTED
            <button className="w-full px-4 py-2 bg-orange-500 rounded-full text-white">Uploader justificatifs</button>
          ) : (
            // STATUS APPROVED OR PENDING
            <button className="w-full px-4 py-2 bg-greenDK rounded-full text-white">Voir les justificatifs</button>
          )}
        </Link>
      </div>
    </div>
  );
}
