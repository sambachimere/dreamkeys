"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { ChevronRightIcon, ClockIcon, ExclamationCircleIcon, XCircleIcon } from "@heroicons/react/24/outline";

import { InfosStatusBadge } from "@/components/views/properties/infos-status-badge";
import { useToast } from "@/components/ui/use-toast";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

import { formatDate, calculateAge } from "@/lib/utils";
import { InfosStatus, getPropertyInfosStatus } from "@/lib/properties/properties-utils";
import {
  DocumentStatus,
  getDocumentStatusCount,
  getPropertyDocumentsHighestStatus,
  getPropertyDocumentsStatusMap,
} from "@/lib/properties-documents-utils";
import { PropertyManagerTypes } from "@/lib/property-management-transfer-utils";
import { cn } from "@/lib/utils";

import { PropertiesWithAllRelations } from "@/services/client/properties-service";
import { validateMandateSignature } from "@/services/client/mandates-legacy-service";
import { validateOnboarding } from "@/services/client/profile-service";
import { useQuery } from "@tanstack/react-query";

import { default as reactHotToast } from "react-hot-toast";
import { MandateMetadata } from "@/types/database/profiles/mandata-metadata";
import { Modal } from "@/components/ui/custom/modals/modal";
import { mandatesServiceClient } from "@/services/supabase/mandates/mandates-service-client";

export const AdminPropertyGeneral = ({ property, validatedApplication, mandate, profile, signatories }) => {
  const { toast } = useToast();
  const router = useRouter();

  const mandateDocumentQuery = useQuery({
    queryKey: ["mandate-document-url", property],
    queryFn: generateMandateDocumentUrl,
  });
  const [showMandateModal, setShowMandateModal] = useState(false);

  const [highestDocumentStatus, setHighestDocumentStatus] = useState<DocumentStatus>(DocumentStatus.MISSING);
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
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (!property) return;

    getCurrentPropertyInfoStatus(property);
    getCurrentPropertyDocumentsStatus(property);
  }, [property]);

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

  async function generateMandateDocumentUrl() {
    const mandatesMetadata = property.mandates?.[0]?.mandate_metadata as MandateMetadata;
    const documentStoragePath = mandatesMetadata.document_storage_path;

    const blob = await mandatesServiceClient.getMandateDocumentBlob({ documentStoragePath });
    const url = URL.createObjectURL(blob);

    return {
      url,
      type: blob.type,
    };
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

    return null;
  };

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

  function handleOnboardingValidation() {
    try {
      validateOnboarding({ userId: property.owner_id });
      validateMandateSignature({
        userId: property.owner_id,
        lastProfileMandateId: profile.last_mandate_id,
      });

      router.refresh();
    } catch (error) {
      console.error(error);
      toast({
        title: "Une erreur est survenue, veuillez réessayer.",
        variant: "orange",
      });
    } finally {
      toast({
        title: "Onboarding validé",
        description: "Le propriétaire a maintenant accès à son dashboard",
      });
    }
  }

  function handleValidateMandateSignature() {
    try {
      validateMandateSignature({
        userId: property.owner_id,
        lastProfileMandateId: profile.last_mandate_id,
      });

      router.refresh();
    } catch (error) {
      console.error(error);
      toast({
        title: "Une erreur est survenue, veuillez réessayer.",
        variant: "orange",
      });
    } finally {
      toast({
        title: "Signature du mandat validé",
      });
    }
  }

  function handleShowMandate() {
    if (mandateDocumentQuery.isLoading) return;

    if (mandateDocumentQuery.isError) {
      reactHotToast.error("Erreur lors du chargement du mandat");
      return;
    }

    if (mandateDocumentQuery.data.type.includes("application/pdf")) {
      window.open(mandateDocumentQuery.data.url, "_blank");
    } else {
      setShowMandateModal(true);
    }
  }

  return (
    <div>
      <div>
        <div className="mb-5">
          <p className="mb-2 text-lg font-semibold">Statut du logement</p>
          {property.is_rented ? (
            <div className="flex flex-col gap-4">
              <h1 className="text-lg text-greenDK underline">
                Ce logement est en location depuis le {formatDate(validatedApplication?.application_rental_start_date)}
              </h1>
              <div className="flex flex-col justify-between gap-4 lg:flex-row">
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
              <Link
                href={`/admin/dashboard/rental-files/${validatedApplication?.tenant_file_id}/applicants`}
                className="w-fit rounded-full border bg-greenDK px-4 py-2 text-white"
              >
                Voir le dossier locatif
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-5">
              <div className="flex flex-col justify-between gap-3 rounded-[8px] p-5 shadow-shadowDK sm:w-[500px]">
                <div className="flex justify-between gap-2">
                  <p className="">Statut du dossier</p>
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
                      <span className="mr-1 text-blue-500">{documentStatusCounts[DocumentStatus.PENDING]}</span>
                      documents en verifications
                    </p>
                  ) : null}
                  {documentStatusCounts[DocumentStatus.REJECTED] &&
                  documentStatusCounts[DocumentStatus.REJECTED] > 0 ? (
                    <p className="h-full border-l-2 border-red-500 pl-4 font-semibold">
                      <span className="mr-1 text-red-500">{documentStatusCounts[DocumentStatus.REJECTED]}</span>
                      documents rejectés
                    </p>
                  ) : null}
                </div>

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
              </div>
              <div className="flex flex-col justify-between gap-3 rounded-[8px] p-5 shadow-shadowDK sm:w-[500px]">
                <div className="flex justify-between gap-2">
                  <p className="">Informations sur le logement</p>
                  <InfosStatusBadge infosStatus={infosStatus} />
                </div>
              </div>
            </div>
          )}
        </div>

        {!mandate?.signed ? (
          <button
            onClick={handleValidateMandateSignature}
            className="mb-4 rounded-full border-2 bg-greenDK px-4 py-2 text-lg font-semibold text-white"
          >
            Valider la signature du mandat
          </button>
        ) : null}

        {!profile.onboarding_completed ? (
          <div className="mb-5 w-fit space-y-3 border border-orangeDK p-5">
            <p className="text-xl text-orangeDK">Le propriétaire de ce bien n'a pas accès à son dashboard</p>
            <button
              onClick={handleOnboardingValidation}
              className="rounded-full border-2 border-greenDK px-4 py-2 font-semibold text-greenDK transition hover:bg-greenDK hover:text-white"
            >
              Valider son onboarding
            </button>
          </div>
        ) : null}

        <div className="mb-5">
          <p className="mb-2 text-lg font-semibold">Besoin et informations générales</p>
          <div className="flex items-center gap-7 overflow-x-scroll py-2">
            <div className="flex cursor-pointer items-center gap-3 text-lg" onClick={() => setStep(1)}>
              <div
                className={cn("rounded-full px-[14px] py-[5px] text-white", step === 1 ? "bg-greenDK" : "bg-grayDK")}
              >
                1
              </div>
              <p>Logement</p>
            </div>
            <div className="flex cursor-pointer items-center gap-3 text-lg" onClick={() => setStep(2)}>
              <div
                className={cn("rounded-full px-[14px] py-[5px] text-white", step === 2 ? "bg-greenDK" : "bg-grayDK")}
              >
                2
              </div>
              <p>Contact</p>
            </div>
            <div className="flex cursor-pointer items-center gap-3 text-lg" onClick={() => setStep(3)}>
              <div
                className={cn("rounded-full px-[14px] py-[5px] text-white", step === 3 ? "bg-greenDK" : "bg-grayDK")}
              >
                3
              </div>
              <p>Projet</p>
            </div>
            <div className="flex cursor-pointer items-center gap-3 text-lg" onClick={() => setStep(4)}>
              <div
                className={cn("rounded-full px-[14px] py-[5px] text-white", step === 4 ? "bg-greenDK" : "bg-grayDK")}
              >
                4
              </div>
              <p>Devis</p>
            </div>
            <div>
              <div className="flex cursor-pointer items-center gap-3 text-lg" onClick={() => setStep(5)}>
                <div
                  className={cn("rounded-full px-[14px] py-[5px] text-white", step === 5 ? "bg-greenDK" : "bg-grayDK")}
                >
                  5
                </div>
                <p>Mandat</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            {step === 1 && (
              <>
                <div className="mt-5 flex flex-col gap-5">
                  <div className="space-y-3">
                    <p className="font-semibold sm:leading-none">Adresse</p>
                    <p>{property?.address}</p>
                  </div>
                  <div className="space-y-3">
                    <p className="font-semibold sm:leading-none">Nombre de pièces</p>

                    <p>{property?.number_of_rooms}</p>
                  </div>
                  <div className="space-y-3">
                    <p className="font-semibold sm:leading-none">Location totale ou partielle</p>

                    <p>{mandate?.entirely_or_partially_rented}</p>
                  </div>
                  <div className="space-y-3">
                    <p className="font-semibold sm:leading-none">Le logement sera-t-il loué meublé ?</p>

                    <p>{property?.furnished}</p>
                  </div>
                  <div className="space-y-3">
                    <p className="font-semibold sm:leading-none">Recherchez-vous un nouveau locataire ?</p>

                    <p>{property?.tenant_search}</p>
                  </div>
                  <div className="space-y-3">
                    <p className="font-semibold sm:leading-none">Surface totale du logement</p>

                    <p>{property?.surface}m2</p>
                  </div>
                  <div className="space-y-3">
                    <p className="font-semibold sm:leading-none">Loyer charges comprises</p>

                    <p>{property?.rent}€</p>
                  </div>
                </div>
              </>
            )}
            {step === 2 && (
              <>
                <div className="mt-5 flex flex-col gap-5">
                  <div className="space-y-3">
                    <p className="font-semibold sm:leading-none">Prénom</p>
                    <p>{profile?.first_name}</p>
                  </div>

                  <div className="space-y-3">
                    <p className="font-semibold sm:leading-none">Nom</p>
                    <p>{profile?.last_name}</p>
                  </div>

                  <div className="space-y-3">
                    <p className="font-semibold sm:leading-none">Numéro de téléphone</p>
                    <p>{profile?.phone_number}</p>
                  </div>

                  <div className="space-y-3">
                    <p className="font-semibold sm:leading-none">Adresse email</p>
                    <p>{profile?.email}</p>
                  </div>
                </div>
              </>
            )}
            {step === 3 && (
              <>
                <div className="mt-5 flex flex-col gap-5">
                  <div className="space-y-3">
                    <p className="font-semibold sm:leading-none">Disponibilité</p>
                    <p>{property.availability}</p>
                  </div>

                  <div className="space-y-3">
                    <p className="font-semibold sm:leading-none">Besoins particuliers?</p>
                    <p>{mandate?.special_needs_due_to_situation}</p>
                  </div>

                  <div className="space-y-3">
                    <p className="font-semibold sm:leading-none">Facteur déterminant</p>
                    <p>{mandate?.most_important_factor}</p>
                  </div>

                  <div className="space-y-3">
                    <p className="font-semibold sm:leading-none">Information(s) supplémentaire(s)?</p>
                    <p>{mandate?.housings_infos}</p>
                  </div>

                  <div className="space-y-3">
                    <p className="font-semibold sm:leading-none">Code promotionnel?</p>
                    <p>{mandate?.promotionnal_code ? mandate?.the_promotionnal_code : "Non"}</p>
                  </div>
                </div>
              </>
            )}
            {step === 4 && (
              <>
                <div className="mt-5 flex flex-col gap-5">
                  <div className="space-y-3">
                    <p className="font-semibold sm:leading-none">Recherche de locataire</p>
                    <p>{mandate.quote_tenant_search_service}</p>
                    {mandate.quote_tenant_search_service === "STANDARD" ? (
                      <span className="text-greenDK"> ~ {Math.floor((mandate.total_rent * 75) / 100)} €</span>
                    ) : mandate.quote_tenant_search_service === "PREMIUM" ? (
                      <span className="text-greenDK">~ {mandate.total_rent} €</span>
                    ) : null}
                  </div>

                  <div className="space-y-3">
                    <p className="font-semibold sm:leading-none">Gestion locative complète</p>
                    <p>{mandate.quote_complete_rental_management_service}</p>
                    {mandate.quote_complete_rental_management_service === "STANDARD" ? (
                      <span className="text-greenDK"> ~ {Math.floor((mandate.total_rent * 3.9) / 100)} €</span>
                    ) : mandate.quote_complete_rental_management_service === "PREMIUM" ? (
                      <span className="text-greenDK"> ~ {Math.floor((mandate.total_rent * 5.9) / 100)} €</span>
                    ) : null}
                  </div>

                  <div className="space-y-3">
                    <p className="font-semibold sm:leading-none">Assurance loyers impayés</p>
                    <p>{mandate.quote_unpaid_rent_insurance_service}</p>
                    {mandate.quote_unpaid_rent_insurance_service === "STANDARD" ? (
                      <span className="text-greenDK"> ~ {Math.floor((mandate.total_rent * 2.5) / 100)} €</span>
                    ) : null}
                  </div>
                </div>
              </>
            )}
            {step === 5 && (
              <>
                <div className="mt-5 flex flex-col gap-5">
                  <div className="space-y-3">
                    <p className="font-semibold sm:leading-none">Statut du propriétaire</p>
                    <p>{mandate?.owner_status ? mandate?.owner_status : <p className="italic">Non renseigné</p>}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-5">
                  <div className="space-y-3">
                    <p className="font-semibold sm:leading-none">Signataires</p>
                    {signatories ? (
                      signatories?.map((signatory, i) => (
                        <div className="mt-5 flex flex-col gap-3" key={`signataire-${i}-${signatory?.first_name}`}>
                          <p className="font-semibold">Signataire {i + 1}</p>

                          <div className="flex items-center gap-2">
                            <p className="underline">Prénom:</p>
                            <p>{signatory?.first_name}</p>
                          </div>

                          <div className="flex items-center gap-2">
                            <p className="underline">Nom:</p>
                            <p>{signatory?.last_name}</p>
                          </div>

                          <div className="flex items-center gap-2">
                            <p className="underline">Adresse email:</p>
                            <p>{signatory?.email}</p>
                          </div>

                          <div className="flex items-center gap-2">
                            <p className="underline">Adresse postale:</p>
                            <p>{signatory?.postal_address}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="italic">Aucun signataire</p>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* TODO: add this back  */}
        {/* <div className="mb-5">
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
      </div> */}
      </div>
    </div>
  );
};
