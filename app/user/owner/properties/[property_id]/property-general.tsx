"use client";

import { InfosStatus, getPropertyInfosStatus } from "@/lib/properties/properties-utils";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate, calculateAge } from "@/lib/utils";
import {
  CheckCircleIcon,
  ChevronRightIcon,
  ClockIcon,
  ExclamationCircleIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PropertiesWithAllRelations } from "@/services/client/properties-service";
import { InfosStatusBadge } from "../../../../../components/views/properties/infos-status-badge";
import {
  DocumentStatus,
  getDocumentStatusCount,
  getPropertyDocumentsHighestStatus,
  getPropertyDocumentsStatusMap,
} from "@/lib/properties-documents-utils";
import { PropertyManagerTypes } from "@/lib/property-management-transfer-utils";
import { Database } from "@/types/database/schema";
import { Button } from "@/components/ui/button";
import { MandateMetadata } from "@/types/database/profiles/mandata-metadata";
import { mandatesServiceClient } from "@/services/supabase/mandates/mandates-service-client";
import { useQuery } from "@tanstack/react-query";
import { Modal } from "@/components/ui/custom/modals/modal";
import { Spinner } from "@/components/ui/custom/spinner/spinner";
import toast from "react-hot-toast";

export type PropertyGeneralProps = {
  property: PropertiesWithAllRelations;
  validatedApplication?: Database["public"]["Functions"]["get_validated_application_for_property"]["Returns"][0];
};
export function PropertyGeneral({ property, validatedApplication }: PropertyGeneralProps) {
  const [showMandateModal, setShowMandateModal] = useState(false);
  const mandateDocumentQuery = useQuery({
    queryKey: ["mandate-document-url", property],
    queryFn: generateMandateDocumentUrl,
  });

  const [highestDocumentStatus, setHighestDocumentStatus] = useState<DocumentStatus>(DocumentStatus.MISSING);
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
    if (!property) return;

    getCurrentPropertyInfoStatus(property);
    getCurrentPropertyDocumentsStatus(property);
  }, [property]);

  async function generateMandateDocumentUrl() {
    console.log("generateMandateDocumentUrl() property", property);
    const mandatesMetadata = property.mandates?.[0]?.mandate_metadata as MandateMetadata;
    const documentStoragePath = mandatesMetadata.document_storage_path;

    const blob = await mandatesServiceClient.getMandateDocumentBlob({ documentStoragePath });
    const url = URL.createObjectURL(blob);

    return {
      url,
      type: blob.type,
    };
  }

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
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-red-500 px-2 py-2 text-red-500">
          <ExclamationCircleIcon className="h-6" />
          <p>Incomplet</p>
        </div>
      );
    }

    if (documentStatusCounts[DocumentStatus.PENDING] && documentStatusCounts[DocumentStatus.PENDING] > 0) {
      return (
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-yellow-500 px-2 py-2 text-yellow-500">
          <ClockIcon className="h-6" />
          <p>En attente</p>
        </div>
      );
    }

    if (documentStatusCounts[DocumentStatus.REJECTED] && documentStatusCounts[DocumentStatus.REJECTED] > 0) {
      return (
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-red-500 px-2 py-2 text-red-500">
          <XCircleIcon className="h-6" />
          <p>Rejeté</p>
        </div>
      );
    }

    return (
      <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-greenDK px-2 py-2 text-greenDK">
        <CheckCircleIcon className="h-6" />
        <p>Complet</p>
      </div>
    );
  };

  function handleShowMandate() {
    if (mandateDocumentQuery.isLoading) return;

    if (mandateDocumentQuery.isError) {
      toast.error("Erreur lors du chargement du mandat");
      return;
    }

    if (mandateDocumentQuery.data.type.includes("application/pdf")) {
      window.open(mandateDocumentQuery.data.url, "_blank");
    } else {
      setShowMandateModal(true);
    }
  }

  // **********************************************************************
  // ** TODO START ~ unused function -> to be removed OR define use case **
  // **********************************************************************
  function isTransferComplete() {
    // TODO define how to know when transfer is complete
    return false;
  }

  function isTransferInfoComplete() {
    if (!property) return false;
    if (!property.property_manager_type) return false;

    const _isTransferInfoComplete =
      property.property_manager_type === PropertyManagerTypes.AGENCY
        ? // agency info
          property.agency_address &&
          property.agency_name &&
          property.agent_fullname &&
          property.agent_email &&
          property.agent_phone_number &&
          // mandate infos
          property.agency_mandate_cancellation_step &&
          property.when_to_contact_previous_agency &&
          property.when_to_terminate_current_mandate &&
          (property.mandate_signature_date || property.forget_mandate_signature_date)
        : true;

    return Boolean(_isTransferInfoComplete);
  }

  function isPropertyInfoComplete() {
    return infosStatus.documents && infosStatus.medias;
  }
  function isPropertyDocumentProofComplete() {
    return Object.values(documentStatusCounts).every((count) => count == 0);
  }
  // ********************************************************************
  // ** TODO END ~ unused function -> to be removed OR define use case **
  // ********************************************************************

  return (
    <div>
      <div className="mb-5">
        <p className="mb-2 text-lg font-semibold">Statut du logement</p>
        {property.is_rented ? (
          <>
            <h1 className="mb-2 text-lg text-pinkDK underline lg:text-xl">
              {validatedApplication?.application_rental_start_date
                ? `Votre logement est en location depuis le ${formatDate(validatedApplication?.application_rental_start_date)}`
                : "Votre logement est en location"}
            </h1>
            <div className="flex flex-col justify-between gap-4 lg:flex-row">
              {validatedApplication?.tenants ? (
                <div className="flex w-full flex-col gap-2 rounded-md p-4 shadow-shadowDK">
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
                      {validatedApplication?.tenants
                        ? (validatedApplication.tenants as any[])
                            .filter((tenant) => tenant !== null)
                            .map((tenant) => (
                              <TableRow key={tenant.firstname}>
                                <TableCell className="font-medium">{tenant.firstname}</TableCell>
                                <TableCell className="font-medium">{calculateAge(tenant.date_of_birth)}</TableCell>
                                <TableCell className="font-medium">{tenant.salary}€</TableCell>
                                <TableCell className="font-medium">{tenant.professional_situation}</TableCell>
                                <TableCell className="font-medium">{formatDate(tenant.job_start_date)}</TableCell>
                              </TableRow>
                            ))
                        : null}
                    </TableBody>
                  </Table>
                </div>
              ) : null}
              {validatedApplication?.guarantors ? (
                <div className="flex w-full flex-col gap-2 rounded-md p-4 shadow-shadowDK">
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
                      {validatedApplication?.guarantors
                        ? (validatedApplication.guarantors as any[])
                            .filter((guarantor) => guarantor !== null)
                            .map((guarantor) => (
                              <TableRow key={guarantor.firstname}>
                                <TableCell className="font-medium">{guarantor.firstname}</TableCell>
                                <TableCell className="font-medium">{calculateAge(guarantor.date_of_birth)}</TableCell>
                                <TableCell className="font-medium">{guarantor.salary}€</TableCell>
                                <TableCell className="font-medium">{guarantor.professional_situation}</TableCell>
                                <TableCell className="font-medium">{formatDate(guarantor.job_start_date)}</TableCell>
                              </TableRow>
                            ))
                        : null}
                    </TableBody>
                  </Table>
                </div>
              ) : null}
            </div>
          </>
        ) : (
          <div className="flex flex-col gap-3 sm:flex-row sm:gap-5">
            <div className="flex flex-col justify-between gap-3 rounded-[8px] p-5 shadow-shadowDK sm:w-[500px]">
              <div className="flex justify-between gap-2">
                <p className="font-semibold">Statut du dossier</p>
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
                    <span className="mr-1 text-blue-500">{documentStatusCounts[DocumentStatus.PENDING]}</span>documents
                    en verifications
                  </p>
                ) : null}
                {documentStatusCounts[DocumentStatus.REJECTED] && documentStatusCounts[DocumentStatus.REJECTED] > 0 ? (
                  <p className="h-full border-l-2 border-red-500 pl-4 font-semibold">
                    <span className="mr-1 text-red-500">{documentStatusCounts[DocumentStatus.REJECTED]}</span>documents
                    rejectés
                  </p>
                ) : null}
              </div>

              <div className="flex items-center justify-between">
                <button
                  onClick={handleShowMandate}
                  className="group flex cursor-pointer items-center font-semibold"
                  disabled={mandateDocumentQuery.isLoading || mandateDocumentQuery.isError}
                >
                  <ChevronRightIcon className="mb-1 h-5 w-5 text-pinkDK group-hover:text-pinkDK" />
                  <p className="border-b-2 border-transparent leading-none text-black group-hover:border-b-2 group-hover:border-black group-hover:text-pinkDK">
                    {mandateDocumentQuery.isLoading ? "Chargement du mandat..." : "Voir le mandat"}
                  </p>

                  <Modal showModal={showMandateModal} setShowModal={setShowMandateModal}>
                    {mandateDocumentQuery.isSuccess ? (
                      <img
                        src={mandateDocumentQuery.data.url}
                        alt={`mandate-${property.property_id}`}
                        className="h-[97vh] max-h-[97vh] object-contain"
                      />
                    ) : (
                      <div>
                        <p>Erreur lors du chargement du mandat</p>
                      </div>
                    )}
                  </Modal>
                </button>

                <Link href={`/user/owner/properties/${property.property_id}/supporting-documents`}>
                  <Button>Voir les justificatifs</Button>
                </Link>
              </div>
            </div>
            <div className="flex flex-col justify-between gap-3 rounded-[8px] p-5 shadow-shadowDK sm:w-[500px]">
              <div className="flex justify-between gap-2">
                <p className="font-semibold">Informations sur le logement</p>
                <InfosStatusBadge infosStatus={infosStatus} />
              </div>

              {/* TODO */}
              {/* {!infosStatus.documents && (
                <div>
                  <p className="text-sm">Veuillez compléter vos informations pour permettre la mise en location.</p>
                  <button className="text-white p-3 bg-orangeDK rounded-full w-full text-center">
                    Compléter les informations
                  </button>
                </div>
              )} */}
            </div>
          </div>
        )}
      </div>
      {/* TODO */}
      {/* <div className="mb-5">
        <h3 className="text-lg font-semibold mb-2">Actions requises</h3>

        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-6">
          {!isTransferComplete() && (
            <Link
              href={`/user/owner/properties/${property.property_id}/transfer`}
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
            <div className="p-5 border-l-[5px] border-orangeDK rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 cursor-pointer">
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
            <div className="p-5 border-l-[5px] border-orangeDK rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 cursor-pointer">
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
            <div className="p-5 border-l-[5px] border-orangeDK rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 cursor-pointer">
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
      </div> */}
      {/* TODO */}
      {/* <div>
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
      </div> */}
    </div>
  );
}
