import { PropertiesWithAllRelations } from "@/services/client/properties-service";
import {
  DocumentStatus,
  getPropertyDocumentsStatusMap,
  getDocumentStatusCount,
  getPropertyDocumentsHighestStatus,
  DOCUMENT_STATUS_CRITICITY_MAP,
} from "@/lib/PropertiesDocumentsUtils";
import { ExclamationCircleIcon, ClockIcon, XCircleIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { useState, useEffect } from "react";

export type PropertyDocumentStatusProps = {
  property: PropertiesWithAllRelations;
};
export function AdminPropertyDocumentStatus({ property }: PropertyDocumentStatusProps) {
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
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-red-500 border border-red-500 rounded-full text-sm">
          <ExclamationCircleIcon className="h-6" />
          <p>Incomplet</p>
        </div>
      );
    }

    if ((documentStatusCounts[DocumentStatus.PENDING] || 0) > 0) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-yellow-500 border border-yellow-500 rounded-full text-sm">
          <ClockIcon className="h-6" />
          <p>En attente</p>
        </div>
      );
    }

    if ((documentStatusCounts[DocumentStatus.REJECTED] || 0) > 0) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-red-500 border border-red-500 rounded-full text-sm">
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
        <p className="font-semibold text-sm">Statut du dossier</p>
        <_DocumentStatusBadge />
      </div>

      <div className="flex flex-col gap-1 py-4 [&>*]:flex [&>*]:items-center text-sm">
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

      <Link href={`/admin/dashboard/properties/${property.property_id}/supporting-documents`} className="text-sm">
        {DOCUMENT_STATUS_CRITICITY_MAP[highestDocumentStatus] > 1 ? (
          // STATUS MISSING OR REJECTED
          <button className="w-full px-4 py-2 bg-orange-500 rounded-full text-white whitespace-nowrap">
            Valider les justificatifs
          </button>
        ) : (
          // STATUS APPROVED OR PENDING
          <button className="w-full px-4 py-2 bg-greenDK rounded-full text-white">Voir les justificatifs</button>
        )}
      </Link>
    </div>
  );
}
