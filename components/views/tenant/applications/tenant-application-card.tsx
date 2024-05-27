"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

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
import { ApplicationStatuses } from "@/types/database/application-statuses";
import { formatDate } from "@/lib/utils";
import { PropertyStates } from "@/types/database/owner-onboarding/property-states";
import { DeleteModal } from "@/components/ui/custom/modals/delete-modal";
import { toast } from "@/components/ui/use-toast";
import { ApplicationWithAllRelations, deleteApplication } from "@/services/client/application-service";
import { getPropertyMediaSrc } from "@/services/client/properties-service";
import { PropertyMedia } from "@/types/database/Properties/PropertyMedia";
import { ApprovedApplicationModal } from "@/components/views/tenant/applications/approved-application-modal";

export type TenantApplicationCardProps = {
  application: ApplicationWithAllRelations;
};
export function TenantApplicationCard({ application }: TenantApplicationCardProps) {
  const router = useRouter();
  const [openContactModal, setOpenContactModal] = useState(false);
  const [showDeleteApplicationModal, setShowDeleteApplicationModal] = useState(false);
  const [showApprovedApplicationModal, setShowApprovedApplicationModal] = useState(false);

  async function handleDeleteApplication(applicationId: ApplicationWithAllRelations["application_id"]) {
    console.log("handleDeleteApplication -> applicationId: ", applicationId);
    try {
      await deleteApplication({
        applicationId: applicationId,
      });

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

  async function handleConfirmApplication() {
    setShowApprovedApplicationModal(true);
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
                <p className="lg:text-lg">{application.properties.rent?.toLocaleString("fr")}€/mois</p>
                <p className="text-sm text-[#A8A8A8] lg:text-base">
                  Dont {application.properties.charges?.toLocaleString("fr")}€ de charges
                </p>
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

        <div className="property-status flex h-full w-full flex-col justify-between space-y-3 rounded-3xl border border-[#C2C2C2] bg-white p-5 text-center">
          <div className="flex flex-col items-center gap-2">
            <p className="text-lg font-semibold lg:text-xl">Statut de votre candidature</p>

            <DisplayApplicationStatus application={application} />
          </div>

          {application.status === ApplicationStatuses.PENDING ? (
            <button
              onClick={() => setShowDeleteApplicationModal(true)}
              className="w-full rounded-full bg-red-500 px-5 py-3 text-center text-white"
            >
              Supprimer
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

              <div className="flex gap-2 lg:gap-5">
                <button
                  onClick={() => setShowDeleteApplicationModal(true)}
                  className="w-full rounded-md bg-red-500 px-5 py-3 text-center text-white"
                >
                  Supprimer
                </button>
                <button
                  onClick={() => handleConfirmApplication()}
                  className="w-full rounded-md bg-[#21B86E] px-5 py-3 text-center text-white"
                >
                  Confirmer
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

          {application?.status === ApplicationStatuses.CANCELED ? (
            <>
              <p className="font-semibold text-pinkDK lg:text-lg">
                Candidacture annulée ou déjà approuvée pour un autre candidat
              </p>

              <button
                onClick={() => setShowDeleteApplicationModal(true)}
                className="w-full rounded-full bg-red-500 px-5 py-3 text-center text-white"
              >
                Supprimer
              </button>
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

      <ApprovedApplicationModal
        application={application}
        showModal={showApprovedApplicationModal}
        setShowModal={setShowApprovedApplicationModal}
      />
    </div>
  );
}

function DisplayApplicationStatus({ application }: { application: ApplicationWithAllRelations }) {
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
