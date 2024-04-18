"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { TenantApplicationSteps } from "@/components/views/tenant/tenant-application-steps";
import { classNames } from "@/lib/classNames";
import { ContactModal } from "@/components/ui/custom/modals/contact-modal";
import {
  ClockIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  HomeIcon,
  ArrowsPointingOutIcon,
  CreditCardIcon,
  CheckBadgeIcon,
} from "@heroicons/react/24/outline";
import { ApplicationStatuses } from "@/types/database/ApplicationStatuses";
import { formatDate } from "@/lib/utils";
import { PropertyStates } from "@/types/database/owner-onboarding/property-states";
import { DeleteModal } from "@/components/ui/custom/modals/delete-modal";
import { toast } from "@/components/ui/use-toast";
import { ApplicationWithProperties, deleteApplication } from "@/services/client/application-service";
import { getPropertyMediaSrc } from "@/services/client/properties-service";
import { PropertyMedia } from "@/types/database/Properties/PropertyMedia";
import { TenantFiles } from "@/services/client/tenant-files-service";

export type UserTenantApplicationsPageProps = {
  tenantFile: TenantFiles["Row"];
  applications: ApplicationWithProperties[];
  lastValidatedApplication: ApplicationWithProperties;
};
export function UserTenantApplicationsPage({
  tenantFile,
  applications,
  lastValidatedApplication,
}: UserTenantApplicationsPageProps) {
  console.log("applications", applications);

  function displayTenantFileStatus() {
    if (tenantFile?.file_is_complete) {
      return (
        <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-3">
          <p className="text-lg">Statut de votre dossier locatif</p>
          <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full bg-[#21B86E] px-4 py-2 text-white">
            {/* <CheckCircleIcon className="h-6" /> */}
            <p>Approuvé</p>
          </div>
        </div>
      );
    } else {
      return (
        <div className="flex items-center gap-3">
          <p className="text-lg">Statut de votre dossier locatif</p>
          <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full bg-[#FFCF00] px-4 py-2 text-blackDK">
            {/* <ExclamationCircleIcon className="h-6" /> */}
            <p>En cours</p>
          </div>
        </div>
      );
    }
  }

  return (
    <>
      <div className="m-5 space-y-7 text-blackDK">
        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-center">
          <h1 className="text-3xl font-semibold sm:text-5xl">Mes candidatures</h1>
          <a
            href="/appartements"
            target="_blank"
            rel="noopener"
            className="inline-block w-fit rounded-md border border-blackDK px-4 py-2  font-medium lg:text-xl"
          >
            Trouver d'autres logements
          </a>
        </div>

        {displayTenantFileStatus()}

        <TenantApplicationSteps />

        {lastValidatedApplication ? (
          <TenantApplicationCard application={lastValidatedApplication} />
        ) : applications?.length > 0 ? (
          <div className="pending-applications-list">
            <p className="mb-5 text-xl font-semibold">Mes candidatures déposées</p>

            <div className="flex flex-col gap-4">
              {applications.map((application) => (
                <TenantApplicationCard
                  key={`${application.application_id}-${application.properties.property_id}`}
                  application={application}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className={classNames("mb-8 rounded-md border-l-8 border-greenDK p-4 shadow-shadowDK")}>
            <h2 className="text-md">
              Vous n'avez pas de candidatures en cours. Pour débuter votre recherche,{" "}
              <a
                href="/appartements"
                target="_blank"
                rel="noopener noreferrer"
                className="text-greenDK underline hover:no-underline"
              >
                cliquez-ici !
              </a>
            </h2>
          </div>
        )}
      </div>
    </>
  );
}

export type TenantApplicationCardProps = {
  application: ApplicationWithProperties;
};
function TenantApplicationCard({ application }: TenantApplicationCardProps) {
  const router = useRouter();
  const [openContactModal, setOpenContactModal] = useState(false);
  const [showDeleteApplicationModal, setShowDeleteApplicationModal] = useState(false);

  async function handleDeleteApplication(applicationId: ApplicationWithProperties["application_id"]) {
    console.log("handleDeleteApplication -> applicationId: ", applicationId);
    try {
      const application = await deleteApplication({
        applicationId: applicationId,
      });
      console.log("handleDeleteApplication -> application: ", application);

      setShowDeleteApplicationModal(false);

      toast({
        title: "Candidature supprimée",
        description: "Votre candidature a bien été supprimée.",
      });

      router.refresh();
    } catch (err) {
      console.error(err);

      toast({
        title: "Erreur",
        description: "Une erreur est survenue, veuillez réessayer.",
        variant: "orange",
      });

      throw new Error("Could not delete application");
    }
  }

  // Set application status to CONFIRMED, cancel all other applications for the current user and property
  async function handleConfirmApplication(applicationId: ApplicationWithProperties["application_id"]) {
    console.log("TODO");
    alert("TODO");
    // TODO start signature process

    // TODO Update application status to CONFIRMED

    // TODO Cancel all other applications for the current user

    // TODO Cancel all other applications for the current property (api/route) call for better security
  }

  function _DisplayApplicationStatus(application: ApplicationWithProperties) {
    switch (application?.status) {
      case ApplicationStatuses.PENDING:
        return (
          <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-blue-500 px-2 py-2 text-blue-500">
            <ClockIcon className="h-6" />
            <p>En attente</p>
          </div>
        );
      case ApplicationStatuses.REFUSED:
        return (
          <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-red-500 px-2 py-2 text-red-500">
            <ExclamationCircleIcon className="h-6" />
            <p>Refusée</p>
          </div>
        );
      case ApplicationStatuses.VALIDATED:
        return (
          <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full bg-[#21B86E] px-4 py-1 text-white">
            <CheckCircleIcon className="h-6" />
            <p>Approuvé</p>
          </div>
        );
      case ApplicationStatuses.CONFIRMED:
        return (
          <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full bg-[#21B86E] px-4 py-1 text-white">
            <CheckBadgeIcon className="h-6" />
            <p>Approuvé</p>
          </div>
        );
    }
  }

  return (
    <div className="overflow-hidden rounded-3xl bg-[#EFEFF2]">
      <div className="grid h-full grid-cols-1 items-center gap-6 p-6 lg:grid-cols-[2fr_1fr]">
        <div className="property-infos grid h-full grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-10 2xl:grid-cols-[2fr_3fr]">
          <div className="property-image h-full">
            <Link
              href={`/appartements/${application.properties.webpage_slug}`}
              className="min-h-20 rounded-3xl sm:w-64"
            >
              <img
                src={getPropertyMediaSrc(application.properties.property_photos?.[0] as PropertyMedia)}
                className="h-full w-full rounded-2xl object-cover"
                alt={`${application.properties.address} image`}
              />
            </Link>
          </div>

          <div className="property-details flex h-full flex-col justify-start gap-3">
            <Link href={`/appartements/${application.properties.webpage_slug}`}>
              <p className="text-lg font-semibold text-blackDK hover:text-pinkDK xl:text-xl">
                {application.properties.address}
              </p>
            </Link>

            <div className="flex items-center gap-6">
              <HomeIcon className="w-5" />
              <p className="lg:text-lg">
                {application.properties.number_of_rooms === "1"
                  ? "Studio"
                  : "T" + application.properties.number_of_rooms}{" "}
                - {application.properties.furnished === PropertyStates.FURNISHED ? "Meublé" : "Non meublé"}
              </p>
            </div>
            <div className="flex items-start gap-6">
              <CreditCardIcon className="mt-1 w-5" />
              <div>
                <p className="lg:text-lg">{application.properties.rent}€/mois</p>
                <p className="text-sm text-[#A8A8A8] lg:text-base">Dont {application.properties.charges}€ de charges</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <ArrowsPointingOutIcon className="w-5" />
              <p className="lg:text-lg">{application.properties.surface?.toLocaleString("fr")} m²</p>
            </div>

            <button
              onClick={() => setOpenContactModal(true)}
              className="mt-2 inline-block w-full rounded-md bg-blackDK px-4 py-2 text-center font-semibold text-white sm:w-fit lg:text-lg"
            >
              Discuter avec un conseiller
            </button>
          </div>
        </div>

        <div className="property-status flex h-full w-full flex-col items-center justify-between space-y-3 rounded-3xl border border-[#C2C2C2] bg-white p-5 text-center">
          <div className="flex flex-col items-center gap-2">
            <p className="text-lg font-semibold lg:text-xl">Statut de votre candidature</p>

            {_DisplayApplicationStatus(application)}
          </div>

          {application.status === ApplicationStatuses.PENDING ? (
            <button
              onClick={() => setShowDeleteApplicationModal(true)}
              className="w-full rounded-full bg-red-500 px-5 py-3 text-center text-white"
            >
              Supprimer votre candidature
            </button>
          ) : null}

          {application?.status === ApplicationStatuses.VALIDATED ? (
            <>
              <p className="font-semibold">
                Votre candidature à été validée pour une entrée le
                <br />
                <span className="text-xl font-semibold text-pinkDK lg:text-xl">
                  {formatDate(application.rental_start_date)}
                </span>
              </p>

              <div className="flex gap-2">
                <button
                  onClick={() => setShowDeleteApplicationModal(true)}
                  className="w-full rounded-full bg-red-500 px-5 py-3 text-center text-white"
                >
                  Supprimer votre candidature
                </button>
                <button
                  onClick={() => handleConfirmApplication(application.application_id)}
                  className="w-full rounded-full bg-[#21B86E] px-5 py-3 text-center text-white"
                >
                  Confirmer votre candidature
                </button>
              </div>
            </>
          ) : null}

          {application?.status === ApplicationStatuses.CONFIRMED ? (
            <>
              <p className="font-semibold lg:text-lg">
                Félicitations, vous pourrez emménager le
                <br />
                <span className="text-xl font-semibold text-pinkDK lg:text-xl">
                  {formatDate(application.rental_start_date)}
                </span>
                <br />
              </p>
              <p className="lg:text-lg">Un conseiller DreamKeys vous contactera bientôt</p>
            </>
          ) : null}
        </div>
      </div>

      <DeleteModal
        openModal={showDeleteApplicationModal}
        setOpenModal={setShowDeleteApplicationModal}
        text="cette candidature"
        handleDelete={() => handleDeleteApplication(application.application_id)}
      />
      <ContactModal
        openContactModal={openContactModal}
        setOpenContactModal={() => setOpenContactModal(!openContactModal)}
      />
    </div>
  );
}
