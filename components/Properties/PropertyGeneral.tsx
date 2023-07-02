import { usePropertiesStore } from "@/stores/PropertiesStore";
import { InfosStatus, getPropertyInfosStatus } from "@/utils/PropertiesUtils";
import { ChevronRightIcon, ClockIcon, ExclamationCircleIcon, HomeModernIcon, XCircleIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Loader } from "../UI/Loader/Loader";
import { PropertiesWithAllRelations } from "@/services/PropertiesService";
import { InfosStatusBadge } from "./InfosStatusBadge";
import {
  DocumentStatus,
  getDocumentStatusCount,
  getPropertyDocumentsHighestStatus,
  getPropertyDocumentsStatusMap,
} from "@/utils/PropertiesDocumentsUtils";
import { useRouter } from "next/router";

export function PropertyGeneral() {
  const router = useRouter();
  const [selectedProperty, isSelectedPropertyLoading] = usePropertiesStore((state) => [
    state.selectedProperty,
    state.isSelectedPropertyLoading,
  ]);

  const [highestDocumentStatus, setHighestDocumentStatus] = useState<DocumentStatus>(DocumentStatus.MISSING);
  const [documentStatusCounts, setDocumentStatusCounts] = useState<{ [key in DocumentStatus]?: number }>({
    [DocumentStatus.MISSING]: 0,
    [DocumentStatus.PENDING]: 0,
    [DocumentStatus.APPROVED]: 0,
    [DocumentStatus.REJECTED]: 0,
  });

  const [infosStatus, setInfosStatus] = useState<InfosStatus>({
    documents: false,
    medias: false,
  });

  useEffect(() => {
    if (!selectedProperty) return;

    getCurrentPropertyInfoStatus(selectedProperty);
    getCurrentPropertyDocumentsStatus(selectedProperty);
  }, [selectedProperty]);

  function getCurrentPropertyInfoStatus(property: PropertiesWithAllRelations) {
    const _infosStatus = getPropertyInfosStatus(property);
    setInfosStatus(_infosStatus);
  }

  function getCurrentPropertyDocumentsStatus(property: PropertiesWithAllRelations) {
    if (!property.properties_documents[0]) {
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
    if (documentStatusCounts[DocumentStatus.MISSING] > 0) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-red-500 border border-red-500 rounded-full">
          <ExclamationCircleIcon className="h-6" />
          <p>Incomplet</p>
        </div>
      );
    }

    if (documentStatusCounts[DocumentStatus.PENDING] > 0) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-yellow-500 border border-yellow-500 rounded-full">
          <ClockIcon className="h-6" />
          <p>En attente</p>
        </div>
      );
    }

    if (documentStatusCounts[DocumentStatus.REJECTED] > 0) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-red-500 border border-red-500 rounded-full">
          <XCircleIcon className="h-6" />
          <p>Rejeté</p>
        </div>
      );
    }
  };

  if (isSelectedPropertyLoading) {
    return (
      <div className="flex items-center justify-center w-full h-full">
        <Loader />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-5">
        <p className="text-lg font-semibold mb-2">Statut du logement</p>
        {/* <div className="flex space-x-5 h-52"> */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-5">
          {/* <div className="p-5 rounded-[8px] shadow-shadowDK flex flex-col justify-between w-[500px]"> */}
          <div className="p-5 rounded-[8px] shadow-shadowDK flex flex-col gap-3 justify-between sm:w-[500px]">
            {/* <p className="text-orangeDK font-semibold">! En attente d'informations manquantes</p> */}

            <div className="flex justify-between gap-2">
              <p className="">Statut du dossier</p>
              <_DocumentStatusBadge />
            </div>

            <div className="grid grid-rows-3 gap-1 py-4 [&>*]:flex [&>*]:items-center text-sm">
              {documentStatusCounts[DocumentStatus.MISSING] > 0 && (
                <p className="h-full border-l-2 border-orange-500 pl-4">
                  {documentStatusCounts[DocumentStatus.MISSING]} Documents manquants
                </p>
              )}
              {documentStatusCounts[DocumentStatus.PENDING] > 0 && (
                <p className="h-full border-l-2 border-blue-500 pl-4">
                  {documentStatusCounts[DocumentStatus.PENDING]} Documents en verifications
                </p>
              )}
              {documentStatusCounts[DocumentStatus.REJECTED] > 0 && (
                <p className="h-full border-l-2 border-red-500 pl-4">
                  {documentStatusCounts[DocumentStatus.REJECTED]} Documents rejectés
                </p>
              )}
            </div>

            <div onClick={() => {}} className="flex items-center text-greenDK">
              <ChevronRightIcon className="w-5 h-5 text-[#24b47e]" />
              <p>Voir le mandat</p>
            </div>
          </div>
          {/* <div className="p-5 rounded-[8px] shadow-shadowDK w-[500px] flex flex-col justify-between"> */}
          <div className="p-5 rounded-[8px] shadow-shadowDK sm:w-[500px] flex flex-col gap-3 justify-between">
            <div className="flex justify-between gap-2">
              <p className="">Informations sur le logement</p>
              <InfosStatusBadge infosStatus={infosStatus} />
            </div>

            {!infosStatus.documents && (
              <div>
                <p className="text-sm">Veuillez compléter vos informations pour permettre la mise en location.</p>
                <button className="text-white p-3 bg-orangeDK rounded-full w-full text-center">Compléter les informations</button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mb-5">
        <h3 className="text-lg font-semibold mb-2">Actions requises</h3>

        {/* <div className="flex items-center space-x-6"> */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
          <Link
            href={`/user/owner/properties/${router.query.property_id}/transfer`}
            className="p-5 border-l-[5px] border-orangeDK rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2"
          >
            <div className="flex items-center space-x-3">
              <p className="text-orangeDK text-4xl">1</p>
              <p>transfert en cours</p>
            </div>
            <div className="flex items-center space-x-2 text-orangeDK">
              <ChevronRightIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <p>Compléter les informations</p>
            </div>
          </Link>
          <Link href="#" className="p-5 border-l-[5px] border-orangeDK rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2">
            <div className="flex items-center space-x-3">
              <p className="text-orangeDK text-4xl">1</p>
              <p>transfert en attente de justificatifs</p>
            </div>
            <div className="flex items-center space-x-2 text-orangeDK">
              <ChevronRightIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <p>Terminer le transfert</p>
            </div>
          </Link>
          <Link href="#" className="p-5 border-l-[5px] border-orangeDK rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2">
            <div className="flex items-center space-x-3">
              <p className="text-orangeDK text-4xl">1</p>
              <p>lot en attente d'informations</p>
            </div>
            <div className="flex items-center space-x-2 text-orangeDK">
              <ChevronRightIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <p>Remplir les informations</p>
            </div>
          </Link>
        </div>
      </div>
      <div>
        <div className="flex items-center mb-2 space-x-2">
          <h3 className="text-lg font-semibold">Derniers événements</h3>
          <Link href="#" className="text-greenDK">
            Voir plus
          </Link>
        </div>

        {[1, 2, 3].map((item) => (
          <Link href="#">
            <div className="flex flex-wrap items-center justify-between p-2">
              <div className="flex items-center gap-2">
                <div className="hidden sm:block border border-greenDK rounded-full p-2">
                  <HomeModernIcon className="h-5 w-5 shrink-0 text-greenDK" aria-hidden="true" />
                </div>
                <p>Informations manquantes pour le transfert de gestion</p>
              </div>
              <div className="flex items-center space-x-2 mt-2">
                <p>Il y a environ un mois</p>
                <ChevronRightIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
              </div>
            </div>
            <hr />
          </Link>
        ))}
      </div>
    </div>
  );
}
