import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/custom/modals/modal";
import { cn } from "@/lib/utils";
import { ApplicationWithAllRelations, updateApplicationStatus } from "@/services/client/application-service";
import { PlusIcon } from "@heroicons/react/20/solid";
import { CalendarIcon, CircleDollarSignIcon, MedalIcon, MinusIcon } from "lucide-react";
import { Fragment, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { MediaWithDescription } from "@/types/database/media-with-description";
import { ApplicationStatuses } from "@/types/database/application-statuses";
import { useTenantSearchStore } from "@/stores/tenant-search/tenant-search-store";
import { TenantDetailsCard } from "@/components/views/tenant-search/tenant-search-details/tenant-details-card";
import { RentalCompositions } from "@/types/database/tenant-file/rental-compositions";
import { RentalCompositionIcon } from "@/components/ui/tenant-files/rental-composition-icon";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TenantTypes } from "@/types/database/tenant/tenant-types";
import { TenantsWithAllRelations } from "@/services/client/tenant-service";
import { Guarantors } from "@/services/client/guarantor-service";
import { GuarantorTypes } from "@/types/database/guarantor/guarantor-types";

export type GroupedMediaWithDescription = {
  title: string;
  mediaWithDescriptions: MediaWithDescription[];
};

export type ApplicationRowDetailsModalProps = {
  showModal: boolean;
  setShowModal: (showModal: boolean) => void;
  application: ApplicationWithAllRelations;
};
export function ApplicationRowDetailsModal({ showModal, setShowModal, application }: ApplicationRowDetailsModalProps) {
  console.log("🚀 ~ ApplicationRowDetailsModal ~ application:", application);
  const tenantFiles = application.tenant_files;
  const { t } = useTranslation();
  const [fetchCurrentApplications] = useTenantSearchStore((state) => [state.fetchCurrentApplications]);

  const [showDetails, setShowDetails] = useState(null);
  const [selectedTenant, setSelectedTenant] = useState<TenantsWithAllRelations>(
    application.tenant_files.tenants[0] || null,
  );

  const [selectedGuarantor, setSelectedGuarantor] = useState<Guarantors["Row"]>(selectedTenant?.guarantors[0] || null);

  const selectedTenantGroupedMediaWithDescriptions: GroupedMediaWithDescription[] = useMemo(
    () => [
      {
        title: "IDENTITY_CARD",
        mediaWithDescriptions: selectedTenant.identity_card_medias as MediaWithDescription[],
      },
      { title: "TAX_NOTICE", mediaWithDescriptions: selectedTenant.tax_notice_medias as MediaWithDescription[] },
      {
        title: "PROOF_OF_RESIDENCE",
        mediaWithDescriptions: selectedTenant.proof_of_residence_medias as MediaWithDescription[],
      },
      {
        title: "WORK_CERTIFICATE",
        mediaWithDescriptions: selectedTenant.work_certificate_medias as MediaWithDescription[],
      },
      {
        title: "PROOF_OF_INCOME",
        mediaWithDescriptions: selectedTenant.proof_of_income_medias as MediaWithDescription[],
      },
    ],
    [selectedTenant],
  );

  const selectedGuarantorGroupedMediaWithDescriptions: GroupedMediaWithDescription[] = useMemo(
    () => [
      {
        title: "IDENTITY_CARD",
        mediaWithDescriptions: selectedGuarantor.identity_card_medias as MediaWithDescription[],
      },
      { title: "TAX_NOTICE", mediaWithDescriptions: selectedGuarantor.tax_notice_medias as MediaWithDescription[] },
      {
        title: "PROOF_OF_RESIDENCE",
        mediaWithDescriptions: selectedGuarantor.proof_of_residence_medias as MediaWithDescription[],
      },
      {
        title: "WORK_CERTIFICATE",
        mediaWithDescriptions: selectedGuarantor.work_certificate_medias as MediaWithDescription[],
      },
      {
        title: "PROOF_OF_INCOME",
        mediaWithDescriptions: selectedGuarantor.proof_of_income_medias as MediaWithDescription[],
      },
    ],
    [selectedGuarantor],
  );

  const tenantsTotalIncome = tenantFiles.tenants.reduce((acc, tenant) => acc + tenant.salary, 0);
  const guarantorsTotalIncome = tenantFiles.tenants.reduce(
    (acc, tenant) => acc + tenant.guarantors.reduce((_acc, guarantor) => _acc + guarantor.salary, 0),
    0,
  );

  useEffect(() => {
    setSelectedGuarantor(selectedTenant?.guarantors[0] || null);
  }, [selectedTenant]);

  async function handleApproveApplication() {
    await updateApplicationStatus({
      applicationId: application.application_id,
      status: ApplicationStatuses.VALIDATED,
    }).catch((error) => {
      toast.error("Une erreur s'est produite lors de l'approbation de la candidature");
      console.warn("Unable to approve application", error);
      throw error;
    });

    await fetchCurrentApplications(application.property_id).catch((error) => {
      toast.error("Une erreur s'est produite lors du rechargement des candidatures");
      console.warn("Unable to fetch applications", error);
      throw error;
    });

    toast.success("Candidature approuvée avec succès");
    setShowModal(false);
  }

  async function handleUnapproveApplication() {
    await updateApplicationStatus({
      applicationId: application.application_id,
      status: ApplicationStatuses.PENDING,
    }).catch((error) => {
      toast.error("Une erreur s'est produite lors de l'approbation de la candidature");
      console.warn("Unable to approve application", error);
      throw error;
    });

    await fetchCurrentApplications(application.property_id).catch((error) => {
      toast.error("Une erreur s'est produite lors du rechargement des candidatures");
      console.warn("Unable to fetch applications", error);
      throw error;
    });

    toast.success("La validation à été annulée avec succès");
    setShowModal(false);
  }

  return (
    <Modal
      showModal={showModal}
      setShowModal={setShowModal}
      className="flex aspect-[11/12] h-[95vh] max-h-[95-vh] flex-col items-center justify-between overflow-hidden rounded-xl bg-white"
    >
      <div className="application-row-details-modal-container h-full w-full overflow-y-auto">
        <div className="application-row-details-modal flex w-full flex-col items-center justify-start gap-4 overflow-hidden rounded-xl bg-white p-8">
          <header className="mb-6 flex flex-col gap-2">
            <p className="text-xl text-darkGrayDK">Dossier de candidature</p>
          </header>

          <div className="flex w-full flex-col rounded-xl border border-grayDK p-1 sm:gap-1">
            {/* BASE ROW */}
            <div className="grid w-full grid-cols-1 gap-1 sm:grid-cols-3 sm:gap-0">
              <div className="details-grid-cell flex flex-col justify-between gap-3 border-grayDK px-4 py-3 text-center sm:gap-2 sm:border-r sm:py-2 sm:text-left">
                <p className="font-semibold">Composition de la location</p>
                <div className="flex items-center justify-center pl-2 sm:justify-start">
                  <div className="mr-4 w-2">
                    <RentalCompositionIcon
                      rentalComposition={tenantFiles.rental_composition as RentalCompositions}
                      color="#000"
                    />
                  </div>
                  <p>{t("_RentalCompositions_" + tenantFiles.rental_composition)}</p>
                </div>
              </div>

              <div className="details-grid-cell flex flex-col justify-between gap-3 border-t border-grayDK px-4 py-3 text-center sm:gap-2 sm:border-r sm:border-t-0 sm:py-2 sm:text-left">
                <p className="font-semibold">Emménagement souhaité</p>
                <div className="flex items-center justify-center pl-2 sm:justify-start">
                  <CalendarIcon className="mr-4" />
                  <p>{t("_PreferedMoveInTimescopes_" + tenantFiles.prefered_move_in_timescope)}</p>
                </div>
              </div>

              <div
                className={
                  "details-grid-cell flex flex-col justify-between gap-3 border-t border-grayDK px-4 py-3 text-center sm:gap-2 sm:border-none sm:py-2 sm:text-left"
                }
              >
                <p className="font-semibold">Situation professionnelle</p>
                <div className="flex items-center justify-center pl-2 sm:justify-start">
                  <MedalIcon className="mr-4" />
                  <p>{t("_ProfessionalSituations_" + tenantFiles.tenants[0].professional_situation)}</p>
                </div>
              </div>
            </div>

            {/* EXPANDED ROW */}
            {
              <div
                className={cn(
                  "w-full grid-cols-1 gap-1 border-grayDK pt-1 sm:grid-cols-3 sm:gap-0 sm:border-t",
                  showDetails ? "grid" : "grid sm:hidden",
                )}
              >
                <div className="details-grid-cell flex flex-col justify-between gap-3 border-t border-grayDK px-4 py-3 text-center sm:gap-2 sm:border-r sm:border-t-0 sm:py-2 sm:text-left">
                  <p className="font-semibold">Revenus cumulés (locataire)</p>
                  <div className="flex items-center justify-center pl-2 sm:justify-start">
                    <CircleDollarSignIcon className="mr-4" />
                    <p>{tenantsTotalIncome.toLocaleString("fr")}</p>
                  </div>
                </div>

                <div className="details-grid-cell flex flex-col justify-between gap-3 border-t border-grayDK px-4 py-3 text-center sm:gap-2 sm:border-r sm:border-t-0 sm:py-2 sm:text-left">
                  <p className="font-semibold">Revenus cumulés (garants)</p>
                  <div className="flex items-center justify-center pl-2 sm:justify-start">
                    <CircleDollarSignIcon className="mr-4" />
                    <p>{guarantorsTotalIncome.toLocaleString("fr")}</p>
                  </div>
                </div>
              </div>
            }
          </div>

          <div className={cn("hidden w-full flex-col items-center gap-4 md:flex")}>
            <Button
              className={cn(
                "flex w-fit items-center gap-2 rounded-full bg-lightGrayDK px-4 py-0 text-sm text-black",
                "hover:bg-lightGrayDK",
              )}
              onClick={() => setShowDetails((curr) => !curr)}
            >
              <p className="font-semibold">Détails</p>
              {showDetails ? (
                <MinusIcon className="h-5 w-5 rounded-full bg-pinkDK text-white" />
              ) : (
                <PlusIcon className="h-5 w-5 rounded-full bg-pinkDK text-white" />
              )}
            </Button>
          </div>
        </div>

        <div className="flex w-full items-center justify-center">
          <div className="relative mb-4 flex w-2/3 items-center justify-start text-left md:w-1/2">
            <Select
              name="select_tenant_id"
              value={selectedTenant.tenant_id}
              onValueChange={(value) => {
                const _tenant: TenantsWithAllRelations = tenantFiles.tenants.find(
                  (tenant) => tenant.tenant_id === value,
                );

                setSelectedTenant(_tenant);
              }}
            >
              <SelectTrigger className="rounded-[11px] border border-black py-6 font-semibold">
                <SelectValue placeholder="Sélectionnez un locataire" />
              </SelectTrigger>

              <SelectContent className="z-[200]">
                <SelectGroup>
                  <SelectLabel className="">Sélectionnez un locataire</SelectLabel>

                  {tenantFiles.tenants.map((tenant) => (
                    <SelectItem key={`tenant-${tenant.tenant_id}`} value={tenant.tenant_id}>
                      {tenant.tenant_type === TenantTypes.COMPANY
                        ? `${tenant.company_name}`
                        : `${tenant.firstname} ${tenant.lastname}`}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="document-container mb-4 flex min-h-60 w-full items-center justify-start gap-8 overflow-x-scroll border-y border-grayDK bg-lightGrayDK p-8">
          {selectedTenantGroupedMediaWithDescriptions
            .map(
              (groupedMediaWithDescription) =>
                groupedMediaWithDescription.mediaWithDescriptions?.length > 0 && (
                  <TenantDetailsCard
                    key={`groupedMediaWithDescription-${groupedMediaWithDescription.title}`}
                    groupedMediaWithDescription={groupedMediaWithDescription}
                  />
                ),
            )
            .filter(Boolean)}
        </div>

        <div className="flex w-full items-center justify-center">
          <div className="relative mb-4 flex w-2/3 items-center justify-start text-left md:w-1/2">
            <Select
              name="select_guarantor_id"
              value={selectedGuarantor?.guarantor_id}
              onValueChange={(value) => {
                const _guarantor: Guarantors["Row"] = selectedTenant?.guarantors?.find(
                  (guarantor) => guarantor.guarantor_id === value,
                );

                setSelectedGuarantor(_guarantor);
              }}
            >
              <SelectTrigger className="rounded-[11px] border border-black py-6 font-semibold">
                <SelectValue placeholder="Sélectionnez un locataire" />
              </SelectTrigger>

              <SelectContent className="z-[200]">
                <SelectGroup>
                  <SelectLabel className="">Sélectionnez un guarantor</SelectLabel>

                  {selectedTenant.guarantors.map((guarantor) => (
                    <SelectItem key={`guarantor-${guarantor.guarantor_id}`} value={guarantor.guarantor_id}>
                      {guarantor.guarantor_type === GuarantorTypes.COMPANY
                        ? `${guarantor.company_name}`
                        : `${guarantor.firstname} ${guarantor.lastname}`}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="document-container flex min-h-60 w-full items-center justify-start gap-8 overflow-x-scroll border-y border-grayDK bg-lightGrayDK p-8">
          {selectedGuarantorGroupedMediaWithDescriptions
            .map(
              (groupedMediaWithDescription) =>
                groupedMediaWithDescription.mediaWithDescriptions?.length > 0 && (
                  <TenantDetailsCard
                    key={`groupedMediaWithDescription-${groupedMediaWithDescription.title}`}
                    groupedMediaWithDescription={groupedMediaWithDescription}
                  />
                ),
            )
            .filter(Boolean)}
        </div>
      </div>

      <footer className="flex w-full gap-4 p-8">
        <Button
          className={cn(
            "flex w-full items-center justify-center gap-2 rounded-lg border border-black bg-white p-6 text-lg text-black",
            "hover:border-pinkDK hover:bg-white hover:text-pinkDK",
          )}
          onClick={() => setShowModal(false)}
        >
          Revenir aux candidatures
        </Button>

        {application.status === ApplicationStatuses.VALIDATED ? (
          <Button
            className={cn(
              "flex w-full items-center justify-center gap-2 rounded-lg border border-pinkDK bg-gradient-to-r from-darkPinkDK to-lightPinkDK p-6 text-lg font-semibold text-white",
              "hover:border-pinkDK hover:bg-pinkDK hover:from-lightPinkDK hover:to-lightPinkDK hover:text-white",
            )}
            onClick={() => handleUnapproveApplication()}
          >
            Annuler la validation
          </Button>
        ) : (
          <Button
            className={cn(
              "flex w-full items-center justify-center gap-2 rounded-lg border border-pinkDK bg-gradient-to-r from-darkPinkDK to-lightPinkDK p-6 text-lg font-semibold text-white",
              "hover:border-pinkDK hover:bg-pinkDK hover:from-lightPinkDK hover:to-lightPinkDK hover:text-white",
            )}
            onClick={() => handleApproveApplication()}
          >
            Approuver la candidature
          </Button>
        )}
      </footer>
    </Modal>
  );
}
