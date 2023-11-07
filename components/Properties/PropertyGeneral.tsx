import { usePropertiesStore } from "@/stores/PropertiesStore";
import { InfosStatus, getPropertyInfosStatus } from "@/lib/PropertiesUtils";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/UI/table";
import { formatDate, calculateAge } from "@/lib/utils";
import { ChevronRightIcon, ClockIcon, ExclamationCircleIcon, HomeModernIcon, XCircleIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Loader } from "../UI/Loader/Loader";
import { PropertiesWithAllRelations } from "@/services/client/PropertiesService";
import { InfosStatusBadge } from "./InfosStatusBadge";
import {
  DocumentStatus,
  getDocumentStatusCount,
  getPropertyDocumentsHighestStatus,
  getPropertyDocumentsStatusMap,
} from "@/lib/PropertiesDocumentsUtils";
import { useRouter } from "next/navigation";
import { PropertyManagerTypes } from "@/lib/PropertyManagementTransferUtils";

export function PropertyGeneral({ propertyId, validatedApplication }: { propertyId: number; validatedApplication?: any }) {
  // const router = useRouter();
  const [selectedProperty, isSelectedPropertyLoading, setCurrentPropertyTabIndex] = usePropertiesStore((state) => [
    state.selectedProperty,
    state.isSelectedPropertyLoading,
    state.setCurrentPropertyTabIndex,
  ]);

  const [highestDocumentStatus, setHighestDocumentStatus] = useState<DocumentStatus>(DocumentStatus.MISSING);
  // temp-error-type-fix?
  // const [documentStatusCounts, setDocumentStatusCounts] = useState<{ [key in DocumentStatus]?: number }>({
  //   [DocumentStatus.MISSING]: 0,
  //   [DocumentStatus.PENDING]: 0,
  //   [DocumentStatus.APPROVED]: 0,
  //   [DocumentStatus.REJECTED]: 0,
  // });
  const [documentStatusCounts, setDocumentStatusCounts] = useState<any>({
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
    if (!property?.properties_documents?.[0]) {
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
    if (!documentStatusCounts) return null;

    if (documentStatusCounts[DocumentStatus.MISSING] && documentStatusCounts[DocumentStatus.MISSING] > 0) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-red-500 border border-red-500 rounded-full">
          <ExclamationCircleIcon className="h-6" />
          <p>Incomplet</p>
        </div>
      );
    }

    if (documentStatusCounts[DocumentStatus.PENDING] && documentStatusCounts[DocumentStatus.PENDING] > 0) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-yellow-500 border border-yellow-500 rounded-full">
          <ClockIcon className="h-6" />
          <p>En attente</p>
        </div>
      );
    }

    if (documentStatusCounts[DocumentStatus.REJECTED] && documentStatusCounts[DocumentStatus.REJECTED] > 0) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-red-500 border border-red-500 rounded-full">
          <XCircleIcon className="h-6" />
          <p>Rejeté</p>
        </div>
      );
    }

    return null;
  };

  function isTransferComplete() {
    // TODO define how to know when transfer is complete
    return false;
  }

  function isTransferInfoComplete() {
    if (!selectedProperty) return false;
    if (!selectedProperty.property_manager_type) return false;

    const _isTransferInfoComplete =
      selectedProperty.property_manager_type === PropertyManagerTypes.AGENCY
        ? // agency info
          selectedProperty.agency_address &&
          selectedProperty.agency_name &&
          selectedProperty.agent_fullname &&
          selectedProperty.agent_email &&
          selectedProperty.agent_phone_number &&
          // mandate infos
          selectedProperty.agency_mandate_cancellation_step &&
          selectedProperty.when_to_contact_previous_agency &&
          selectedProperty.when_to_terminate_current_mandate &&
          (selectedProperty.mandate_signature_date || selectedProperty.forget_mandate_signature_date)
        : true;

    return Boolean(_isTransferInfoComplete);
  }

  function isPropertyInfoComplete() {
    return infosStatus.documents && infosStatus.medias;
  }
  function isPropertyDocumentProofComplete() {
    return Object.values(documentStatusCounts).every((count) => count == 0);
  }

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
        {selectedProperty.is_rented ? (
          <>
            <h1 className="text-greenDK text-lg underline mb-2">
              Votre logement est en location depuis le {formatDate(validatedApplication.application_rental_start_date)}
            </h1>
            <div className="flex flex-col lg:flex-row gap-4 justify-between">
              <div className="shadow-shadowDK p-4 rounded-md flex flex-col gap-2 w-full">
                <p className="text-greenDK">Locataires</p>
                <Table className="border">
                  <TableHeader>
                    <TableRow className="bg-grayDK/10">
                      <TableHead>Nom</TableHead>
                      <TableHead>Âge</TableHead>
                      <TableHead>Revenu</TableHead>
                      <TableHead>Emploi</TableHead>
                      <TableHead>Depuis le</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {validatedApplication.tenants
                      .filter((tenant) => tenant !== null)
                      .map((tenant) => (
                        <TableRow key={tenant.firstname}>
                          <TableCell className="font-medium">{tenant.firstname}</TableCell>
                          <TableCell className="font-medium">{calculateAge(tenant.date_of_birth)}</TableCell>
                          <TableCell className="font-medium">{tenant.salary}€</TableCell>
                          <TableCell className="font-medium">{tenant.professional_situation}</TableCell>
                          <TableCell className="font-medium">{formatDate(tenant.job_start_date)}</TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </div>
              <div className="shadow-shadowDK p-4 rounded-md flex flex-col gap-2 w-full">
                <p className="text-greenDK">Garants</p>
                <Table className="border">
                  <TableHeader>
                    <TableRow className="bg-grayDK/10">
                      <TableHead>Nom</TableHead>
                      <TableHead>Âge</TableHead>
                      <TableHead>Revenu</TableHead>
                      <TableHead>Emploi</TableHead>
                      <TableHead>Depuis le</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {validatedApplication.guarantors
                      .filter((guarantor) => guarantor !== null)
                      .map((guarantor) => (
                        <TableRow key={guarantor.firstname}>
                          <TableCell className="font-medium">{guarantor.firstname}</TableCell>
                          <TableCell className="font-medium">{calculateAge(guarantor.date_of_birth)}</TableCell>
                          <TableCell className="font-medium">{guarantor.salary}€</TableCell>
                          <TableCell className="font-medium">{guarantor.professional_situation}</TableCell>
                          <TableCell className="font-medium">{formatDate(guarantor.job_start_date)}</TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-5">
            <div className="p-5 rounded-[8px] shadow-shadowDK flex flex-col gap-3 justify-between sm:w-[500px]">
              <div className="flex justify-between gap-2">
                <p className="">Statut du dossier</p>
                <_DocumentStatusBadge />
              </div>

              <div className="grid grid-rows-3 gap-1 py-4 [&>*]:flex [&>*]:items-center text-sm">
                {documentStatusCounts[DocumentStatus.MISSING] && documentStatusCounts[DocumentStatus.MISSING] > 0 && (
                  <p className="h-full border-l-2 border-orange-500 pl-4">
                    {documentStatusCounts[DocumentStatus.MISSING]} Documents manquants
                  </p>
                )}
                {documentStatusCounts[DocumentStatus.PENDING] && documentStatusCounts[DocumentStatus.PENDING] > 0 && (
                  <p className="h-full border-l-2 border-blue-500 pl-4">
                    {documentStatusCounts[DocumentStatus.PENDING]} Documents en verifications
                  </p>
                )}
                {documentStatusCounts[DocumentStatus.REJECTED] && documentStatusCounts[DocumentStatus.REJECTED] > 0 && (
                  <p className="h-full border-l-2 border-red-500 pl-4">
                    {documentStatusCounts[DocumentStatus.REJECTED]} Documents rejectés
                  </p>
                )}
              </div>

              <div onClick={() => {}} className="flex items-center text-greenDK">
                <ChevronRightIcon className="w-5 h-5 text-[#24b47e]" />
                <a href="" target="_blank" rel="noopener noreferrer">
                  Voir le mandat
                </a>
              </div>
            </div>
            <div className="p-5 rounded-[8px] shadow-shadowDK sm:w-[500px] flex flex-col gap-3 justify-between">
              <div className="flex justify-between gap-2">
                <p className="">Informations sur le logement</p>
                <InfosStatusBadge infosStatus={infosStatus} />
              </div>

              {!infosStatus.documents && (
                <div>
                  <p className="text-sm">Veuillez compléter vos informations pour permettre la mise en location.</p>
                  <button className="text-white p-3 bg-orangeDK rounded-full w-full text-center">
                    Compléter les informations
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="mb-5">
        <h3 className="text-lg font-semibold mb-2">Actions requises</h3>

        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-6">
          {!isTransferComplete() && (
            <Link
              href={`/user/owner/properties/${propertyId}/transfer`}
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
          )}

          {!isTransferInfoComplete() && (
            <div
              className="p-5 border-l-[5px] border-orangeDK rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 cursor-pointer"
              onClick={() => setCurrentPropertyTabIndex(0)}
            >
              <div className="flex items-center space-x-3">
                <p className="text-orangeDK text-4xl">1</p>
                <p>transfert en attente de justificatifs</p>
              </div>
              <div className="flex items-center space-x-2 text-orangeDK">
                <ChevronRightIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <p>Terminer le transfert</p>
              </div>
            </div>
          )}

          {!isPropertyInfoComplete() && (
            <div
              className="p-5 border-l-[5px] border-orangeDK rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 cursor-pointer"
              onClick={() => setCurrentPropertyTabIndex(0)}
            >
              <div className="flex items-center space-x-3">
                <p className="text-orangeDK text-4xl">1</p>
                <p>lot en attente d'informations</p>
              </div>
              <div className="flex items-center space-x-2 text-orangeDK">
                <ChevronRightIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <p>Remplir les informations</p>
              </div>
            </div>
          )}

          {!isPropertyDocumentProofComplete() && (
            <div
              className="p-5 border-l-[5px] border-orangeDK rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 cursor-pointer"
              onClick={() => setCurrentPropertyTabIndex(1)}
            >
              <div className="flex items-center space-x-3">
                <p className="text-orangeDK text-4xl">1</p>
                <p>lot en attente de justificatif</p>
              </div>
              <div className="flex items-center space-x-2 text-orangeDK">
                <ChevronRightIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <p>Envoyer les justificatifs</p>
              </div>
            </div>
          )}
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
          <Link href="#" key={`notification-${item}`}>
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
