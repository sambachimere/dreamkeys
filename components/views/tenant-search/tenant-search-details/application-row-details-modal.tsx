import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/custom/modals/modal";
import { cn } from "@/lib/utils";
import { ApplicationWithAllRelations, updateApplicationStatus } from "@/services/client/application-service";
import { PlusIcon } from "@heroicons/react/20/solid";
import { CalendarIcon, CircleDollarSignIcon, MedalIcon, MinusIcon } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { MediaWithDescription } from "@/types/database/media-with-description";
import { ApplicationStatuses } from "@/types/database/application-statuses";
import { useTenantSearchStore } from "@/stores/tenant-search/tenant-search-store";
import { TenantDetailsCard } from "@/components/views/tenant-search/tenant-search-details/tenant-details-card";
import { RentalCompositions } from "@/types/database/tenant-file/rental-compositions";
import { RentalCompositionIcon } from "@/components/ui/tenant-files/rental-composition-icon";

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
  const { t } = useTranslation();
  const [fetchCurrentApplications] = useTenantSearchStore((state) => [state.fetchCurrentApplications]);

  const [showDetails, setShowDetails] = useState(false);

  const profiles = application.tenant_files.profiles;
  const tenantFiles = application.tenant_files;
  const fullname = `${profiles.first_name} ${profiles.last_name}`;

  const tenantsTotalIncome = tenantFiles.tenants.reduce((acc, tenant) => acc + tenant.salary, 0);
  const guarantorsTotalIncome = tenantFiles.tenants.reduce(
    (acc, tenant) => acc + tenant.guarantors.reduce((_acc, guarantor) => _acc + guarantor.salary, 0),
    0,
  );

  const groupedMediaWithDescriptions: GroupedMediaWithDescription[] = [
    {
      title: "IDENTITY_CARD",
      mediaWithDescriptions: tenantFiles.tenants[0].identity_card_medias as MediaWithDescription[],
    },
    { title: "TAX_NOTICE", mediaWithDescriptions: tenantFiles.tenants[0].tax_notice_medias as MediaWithDescription[] },
    {
      title: "PROOF_OF_RESIDENCE",
      mediaWithDescriptions: tenantFiles.tenants[0].proof_of_residence_medias as MediaWithDescription[],
    },
    {
      title: "WORK_CERTIFICATE",
      mediaWithDescriptions: tenantFiles.tenants[0].work_certificate_medias as MediaWithDescription[],
    },
    {
      title: "PROOF_OF_INCOME",
      mediaWithDescriptions: tenantFiles.tenants[0].proof_of_income_medias as MediaWithDescription[],
    },
  ];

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
            <p className="text-4xl font-semibold">{fullname}</p>
          </header>

          <div className="flex w-full flex-col gap-1 rounded-xl border border-grayDK p-1">
            {/* BASE ROW */}
            <div className="grid w-full grid-cols-3">
              <div className="details-grid-cell flex flex-col justify-between gap-2 border-r border-grayDK p-2 px-4">
                <p className="font-semibold">Composition de la location</p>
                <div className="flex items-center pl-2">
                  <div className="mr-4 w-2">
                    <RentalCompositionIcon
                      rentalComposition={tenantFiles.rental_composition as RentalCompositions}
                      color="#000"
                    />
                  </div>
                  <p>{t("_RentalCompositions_" + tenantFiles.rental_composition)}</p>
                </div>
              </div>

              <div className="details-grid-cell flex flex-col justify-between gap-2 border-r border-grayDK p-2 px-4">
                <p className="font-semibold">Emménagement souhaité</p>
                <div className="flex items-center pl-2">
                  <CalendarIcon className="mr-4" />
                  <p>{t("_PreferedMoveInTimescopes_" + tenantFiles.prefered_move_in_timescope)}</p>
                </div>
              </div>

              <div className="details-grid-cell flex flex-col justify-between gap-2 p-2 px-4">
                <p className="font-semibold">Situation professionnelle</p>
                <div className="flex items-center pl-2">
                  <MedalIcon className="mr-4" />
                  <p>{t("_ProfessionalSituations_" + tenantFiles.tenants[0].professional_situation)}</p>
                </div>
              </div>
            </div>

            {/* EXPANDED ROW */}
            {showDetails && (
              <div className="grid w-full grid-cols-3 border-t border-grayDK pt-1">
                <div className="details-grid-cell flex flex-col justify-between gap-2 border-r border-grayDK p-2 px-4">
                  <p className="font-semibold">Revenus cumulés (locataire)</p>
                  <div className="flex items-center pl-2">
                    <CircleDollarSignIcon className="mr-4" />
                    <p>{tenantsTotalIncome.toLocaleString("fr")}</p>
                  </div>
                </div>

                <div className="details-grid-cell flex flex-col justify-between gap-2 border-r border-grayDK p-2 px-4">
                  <p className="font-semibold">Revenus cumulés (garants)</p>
                  <div className="flex items-center pl-2">
                    <CircleDollarSignIcon className="mr-4" />
                    <p>{guarantorsTotalIncome.toLocaleString("fr")}</p>
                  </div>
                </div>

                <div className="details-grid-cell flex flex-col justify-between gap-2 p-2 px-4">
                  <p className="font-semibold">Revenus cumulés (locataire)</p>
                  <div className="flex items-center pl-2">
                    <CircleDollarSignIcon className="mr-4" />
                    <p>{tenantsTotalIncome.toLocaleString("fr")}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex w-full flex-col items-center gap-4">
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

        <div className="document-container flex min-h-60 w-full items-center justify-start gap-8 overflow-x-scroll border-y border-grayDK bg-lightGrayDK p-8">
          {groupedMediaWithDescriptions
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
