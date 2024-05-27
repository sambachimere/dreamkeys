"use client";

import { Dispatch, SetStateAction, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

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
import { cn, formatDate } from "@/lib/utils";
import { PropertyStates } from "@/types/database/owner-onboarding/property-states";
import { DeleteModal } from "@/components/ui/custom/modals/delete-modal";
import { toast } from "@/components/ui/use-toast";
import { ApplicationWithAllRelations, deleteApplication } from "@/services/client/application-service";
import {
  getApplicationCountByPropertyId,
  getPropertyMediaSrc,
  getPublicUrlPropertyPhotos,
} from "@/services/client/properties-service";
import { PropertyMedia } from "@/types/database/Properties/PropertyMedia";
import { TenantFiles } from "@/services/client/tenant-files-service";
import { Modal } from "@/components/ui/custom/modals/modal";
import { Button } from "@/components/ui/button";
import { PropertyPhoto } from "@/types/database/Properties/PropertyPhoto";
import { TenantLeaseSignatureModal } from "@/components/views/tenant/applications/tenant-lease-signature-modal";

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
  async function handleConfirmApplication(applicationId: ApplicationWithAllRelations["application_id"]) {
    console.log("TODO");
    setShowApprovedApplicationModal(true);
  }

  function _DisplayApplicationStatus(application: ApplicationWithAllRelations) {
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

            {_DisplayApplicationStatus(application)}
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
                  onClick={() => handleConfirmApplication(application.application_id)}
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

export type ApprovedApplicationModalProps = {
  application: ApplicationWithAllRelations;
  children?: React.ReactNode;
  showModal: boolean;
  setShowModal: Dispatch<SetStateAction<boolean>>;
  backdropClassnames?: string;
  className?: string;
  backdropClickThrough?: boolean;
};
export function ApprovedApplicationModal({
  application,
  children,
  showModal,
  setShowModal,
  backdropClassnames,
  className,
  backdropClickThrough = true,
}: ApprovedApplicationModalProps) {
  const propertyPhotos = getPublicUrlPropertyPhotos(application.properties.property_photos as PropertyPhoto[]);
  const properties = application.properties;

  const [applicationCount, setApplicationCount] = useState(0);
  const [showSignatureModal, setShowSignatureModal] = useState(false);

  useEffect(() => {
    async function fetchApplicationCount() {
      const count = await getApplicationCountByPropertyId({ propertyId: application.properties.property_id });
      setApplicationCount(count);
    }
    fetchApplicationCount();
  }, [application]);

  function handleSigneLeaseClick() {
    setShowSignatureModal(true);
  }

  return (
    <Modal
      {...{ children, showModal, setShowModal, backdropClassnames, backdropClickThrough }}
      className={cn(className, "h-fit min-h-fit rounded-xl bg-white p-4 md:p-8")}
    >
      <div className="tenant-application-card flex h-full flex-col items-center justify-between gap-8 text-center">
        <header>
          <p className="text-5xl font-semibold">Félicitations {application.tenant_files.profiles.first_name} !</p>
        </header>

        <div className="flex flex-col gap-4 px-0 text-center md:px-8">
          <p>Votre candidature a été sélectionnée par le propriétaire.</p>

          {/*
            TODO:
            - Is it a good idea to share the number of applications ?
            - To delete if not needed anymore
          */}
          {/* {applicationCount > 1 ? (
            <p>{`Cependant, veuillez prendre note que ${applicationCount} autres candidats ont également été retenus.`}</p>
          ) : (
            <p>Cependant, veuillez prendre note si d'autres candidats ont également été retenus.</p>
          )} */}

          <p>Pour maximiser vos chances d'être son choix final, veuillez signer rapidement le bail de location.</p>
        </div>

        <div className="flex h-24 w-full items-center justify-between gap-8 border-y py-2 text-sm md:px-4">
          <div className="flex w-full items-center justify-start gap-4">
            <img
              src={propertyPhotos?.[0]?.url}
              alt={properties.agency_address}
              className="aspect-square h-16 min-h-16 w-16 min-w-16 rounded-xl object-cover"
            />
            <div className="flex h-full flex-col gap-2 text-left">
              <p className="font-semibold">{properties.address}</p>
              <p>{`${properties.surface}m² - ${properties.rent}€ cc`}</p>
              {/* {propertyPhotos?.[0]?.url} */}
            </div>
          </div>

          <div className="hidden w-full shrink-[2.5] items-center justify-end gap-2 text-greenDK md:flex">
            <div className="aspect-square  h-2 w-2 rounded-full bg-greenDK shadow-shadowGreenDK"></div>
            <p className="font-semibold">Dossier accepté</p>
          </div>
        </div>

        <footer>
          <Button variant="gradientDK" className="px-12 py-6 text-base" onClick={handleSigneLeaseClick}>
            Signer le bail de location
          </Button>
        </footer>

        <TenantLeaseSignatureModal
          currentApplication={application}
          show={showSignatureModal}
          setShow={setShowSignatureModal}
        />
      </div>
    </Modal>
  );
}
