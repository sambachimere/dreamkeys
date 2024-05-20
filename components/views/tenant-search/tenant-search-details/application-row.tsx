"use client";

import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { AvatarItem } from "@/components/ui/custom/avatar-item";
import { Modal } from "@/components/ui/custom/modals/modal";
import { SVGColocation, SVGCouple, SVGFamille, SVGLocataireSeul } from "@/components/ui/custom/svgs/svg-icons";
import { cn } from "@/lib/utils";
import { ApplicationWithAllRelations, updateApplicationStatus } from "@/services/client/application-service";
import { CheckBadgeIcon, CheckCircleIcon, ClockIcon, PlusCircleIcon, XCircleIcon } from "@heroicons/react/24/outline";
import { PlusIcon } from "@heroicons/react/20/solid";
import { CalendarIcon, MedalIcon, MinusIcon } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { MediaWithDescription } from "@/types/database/media-with-description";
import { getTenantDocumentMediaFileSrc } from "@/services/client/tenant-service";
import { ApplicationStatuses } from "@/types/database/application-statuses";
import { useTenantSearchStore } from "@/stores/tenant-search/tenant-search-store";

export type GroupedMediaWithDescription = {
  title: string;
  mediaWithDescriptions: MediaWithDescription[];
};

export type ApplicationRowProps = {
  application: ApplicationWithAllRelations;
};
export function ApplicationRow({ application }: ApplicationRowProps) {
  const { t } = useTranslation();
  const [fetchCurrentApplications] = useTenantSearchStore((state) => [state.fetchCurrentApplications]);

  const profiles = application.tenant_files.profiles;
  const tenant_files = application.tenant_files;
  const fullname = `${profiles.first_name} ${profiles.last_name}`;

  const groupedMediaWithDescriptions: GroupedMediaWithDescription[] = [
    {
      title: "IDENTITY_CARD",
      mediaWithDescriptions: tenant_files.tenants[0].identity_card_medias as MediaWithDescription[],
    },
    { title: "TAX_NOTICE", mediaWithDescriptions: tenant_files.tenants[0].tax_notice_medias as MediaWithDescription[] },
    {
      title: "PROOF_OF_RESIDENCE",
      mediaWithDescriptions: tenant_files.tenants[0].proof_of_residence_medias as MediaWithDescription[],
    },
    {
      title: "WORK_CERTIFICATE",
      mediaWithDescriptions: tenant_files.tenants[0].work_certificate_medias as MediaWithDescription[],
    },
    {
      title: "PROOF_OF_INCOME",
      mediaWithDescriptions: tenant_files.tenants[0].proof_of_income_medias as MediaWithDescription[],
    },
  ];

  const [showDetails, setShowDetails] = useState(false);
  const [showModal, setShowModal] = useState(false);

  function handleShowApplication() {
    setShowModal((curr) => !curr);
  }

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

  function _ApplicationStatus() {
    switch (application.status) {
      case ApplicationStatuses.CANCELED:
        return (
          <div className="flex w-full items-center justify-center gap-4 text-red-700">
            <XCircleIcon className="h-5 w-5" />
            <p>{t("_ApplicationStatuses_" + application.status)}</p>
          </div>
        );
      case ApplicationStatuses.CONFIRMED:
        return (
          <div className="flex w-full items-center justify-center gap-4 text-greenDK">
            <CheckBadgeIcon className="h-5 w-5" />
            <p>{t("_ApplicationStatuses_" + application.status)}</p>
          </div>
        );
      case ApplicationStatuses.VALIDATED:
        return (
          <div className="flex flex-col items-center justify-center gap-2">
            <div className="flex w-full items-center justify-center gap-4 text-greenDK">
              <CheckCircleIcon className="h-5 w-5" />
              <p>{t("_ApplicationStatuses_" + application.status)}</p>
            </div>
            <p className="text-center text-xs">En attente de signature par le locataire</p>
          </div>
        );
      case ApplicationStatuses.PENDING:
        return (
          <div className="flex w-full items-center justify-center gap-4 text-orangeDK">
            <ClockIcon className="h-5 w-5" />
            <p>{t("_ApplicationStatuses_" + application.status)}</p>
          </div>
        );
      case ApplicationStatuses.REFUSED:
        return (
          <div className="flex w-full items-center justify-center gap-4 text-red-700">
            <XCircleIcon className="h-5 w-5" />
            <p>{t("_ApplicationStatuses_" + application.status)}</p>
          </div>
        );
    }
  }

  function _RentalCompositionIcon(props: { color: string }) {
    switch (tenant_files.rental_composition) {
      case "SINGLE_TENANT":
        return <SVGLocataireSeul {...props} />;
      case "CHILDLESS_COUPLE":
        return <SVGCouple {...props} />;
      case "FAMILY":
        return <SVGFamille {...props} />;
      case "APARTMENT_SHARING":
        return <SVGColocation {...props} />;
    }
  }

  return (
    <div className="application-row mb-4 grid grid-cols-5 items-center justify-items-center rounded-xl bg-lightGrayDK p-4">
      {/* ROW CONTENT */}
      <AvatarItem avatarSrc={profiles.avatar_url} />

      <div className="flex w-full items-center justify-center">
        <p className="font-semibold">{fullname}</p>
      </div>

      <p>{t("_PreferedRentalDurations_" + tenant_files.prefered_rental_duration)}</p>

      <_ApplicationStatus />

      <Button
        className={cn(
          "flex items-center justify-center gap-2 rounded-xl border border-black bg-white px-4 py-2 text-black",
          "hover:border-pinkDK hover:bg-pinkDK hover:text-white",
        )}
        onClick={() => handleShowApplication()}
      >
        <PlusCircleIcon className="h-5 w-5 " />
        <p className="">Voir le dossier</p>
      </Button>

      {/* ROW MODAL */}
      <Modal
        showModal={showModal}
        setShowModal={setShowModal}
        className="flex aspect-[11/12] h-[95vh] max-h-[95-vh] flex-col justify-between overflow-hidden rounded-xl bg-white"
      >
        <div className="details-container flex h-fit w-full flex-col items-center justify-start gap-4 overflow-hidden rounded-xl bg-white p-8">
          <header className="mb-6 flex flex-col gap-2">
            <p className="text-xl text-darkGrayDK">Dossier de candidature</p>
            <p className="text-4xl font-semibold">{fullname}</p>
          </header>

          <div className="grid w-full grid-cols-3 rounded-xl border border-grayDK p-1">
            <div className="flex flex-col gap-2 border-r border-grayDK p-2 px-4">
              <p className="font-semibold">Composition de la location</p>
              <div className="flex items-center pl-2">
                <div className="mr-4 w-2">
                  <_RentalCompositionIcon color="#000" />
                </div>
                <p>{t("_RentalCompositions_" + tenant_files.rental_composition)}</p>
              </div>
            </div>

            <div className="flex flex-col gap-2 border-r border-grayDK p-2 px-4">
              <p className="font-semibold">Emménagement souhaité</p>
              <div className="flex items-center pl-2">
                <CalendarIcon className="mr-4" />
                <p>{t("_PreferedMoveInTimescopes_" + tenant_files.prefered_move_in_timescope)}</p>
              </div>
            </div>

            <div className="flex flex-col gap-2 p-2 px-4">
              <p className="font-semibold">Situation professionnelle</p>
              <div className="flex items-center pl-2">
                <MedalIcon className="mr-4" />
                <p>{t("_ProfessionalSituations_" + tenant_files.tenants[0].professional_situation)}</p>
              </div>
            </div>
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

            {/* <div
              className={cn("w-full border transition-all duration-500", showDetails ? "min-h-96" : "min-h-0")}
            ></div> */}
          </div>
        </div>

        <div className="document-container flex h-fit min-h-60 w-full items-center justify-start gap-8 overflow-x-scroll border-y border-grayDK bg-lightGrayDK p-8">
          {groupedMediaWithDescriptions
            .map(
              (groupedMediaWithDescription) =>
                groupedMediaWithDescription.mediaWithDescriptions?.length > 0 && (
                  <TenantDetailsDocumentCard
                    key={`groupedMediaWithDescription-${groupedMediaWithDescription.title}`}
                    groupedMediaWithDescription={groupedMediaWithDescription}
                  />
                ),
            )
            .filter(Boolean)}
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
    </div>
  );
}

export type TenantDetailsDocumentCardProps = {
  groupedMediaWithDescription: GroupedMediaWithDescription;
};
export function TenantDetailsDocumentCard({ groupedMediaWithDescription }: TenantDetailsDocumentCardProps) {
  const { t } = useTranslation();
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="tenant-details-document-card group flex aspect-[10/11] h-full min-w-48 flex-col items-center justify-between">
      <img
        src={getTenantDocumentMediaFileSrc(
          groupedMediaWithDescription.mediaWithDescriptions[
            groupedMediaWithDescription.mediaWithDescriptions.length - 1
          ].filepath,
        )}
        alt={t(groupedMediaWithDescription.title)}
        className="aspect-[10/11] h-[80%] w-full cursor-pointer rounded-xl object-cover"
        onClick={() => setShowModal((curr) => !curr)}
      />

      <footer>
        <p className="font-semibold group-hover:text-pinkDK">{t(groupedMediaWithDescription.title)}</p>
      </footer>

      <Modal showModal={showModal} setShowModal={setShowModal}>
        <img
          src={getTenantDocumentMediaFileSrc(
            groupedMediaWithDescription.mediaWithDescriptions[
              groupedMediaWithDescription.mediaWithDescriptions.length - 1
            ].filepath,
          )}
          alt={t(groupedMediaWithDescription.title)}
          className="h-[97vh] max-h-[97vh] object-contain"
        />
      </Modal>
    </div>
  );
}
