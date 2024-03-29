'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { TenantApplicationSteps } from '@/components/views/tenant/tenant-application-steps';
import { classNames } from '@/lib/classNames';
import { ContactModal } from '@/components/ui/custom/modals/contact-modal';
import {
  ClockIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  HomeIcon,
  MapPinIcon,
  CurrencyEuroIcon,
  ArrowsPointingOutIcon,
  CalendarIcon,
} from '@heroicons/react/24/outline';
import { ApplicationStatuses } from '@/types/database/ApplicationStatuses';
import { formatDate } from '@/lib/utils';
import { PropertyStates } from '@/types/database/owner-onboarding/property-states';
import { DeleteModal } from '@/components/ui/custom/modals/delete-modal';
import { toast } from '@/components/ui/use-toast';
import { deleteApplication } from '@/services/client/application-service';

export function UserTenantApplicationsPage({
  tenantFile,
  applications,
  lastValidatedApplication,
}) {
  const router = useRouter();

  const [openContactModal, setOpenContactModal] = useState(false);
  const [showDeleteApplicationModal, setShowDeleteApplicationModal] =
    useState(false);

  function displayTenantFileStatus() {
    if (tenantFile?.file_is_complete) {
      return (
        <div className="flex items-center gap-3 border p-5">
          <p className="text-lg font-semibold">
            Statut de votre dossier locatif:
          </p>
          <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-green-500 px-2 py-2 text-green-500">
            <CheckCircleIcon className="h-6" />
            <p>Complet</p>
          </div>
        </div>
      );
    } else {
      return (
        <div className="flex items-center gap-3 border p-5">
          <p className="text-lg font-semibold">
            Statut de votre dossier locatif:
          </p>
          <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-red-500 px-2 py-2 text-red-500">
            <ExclamationCircleIcon className="h-6" />
            <p>Incomplet</p>
          </div>
        </div>
      );
    }
  }

  function displayApplicationStatus(application) {
    if (application?.status === ApplicationStatuses.PENDING) {
      return (
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-blue-500 px-2 py-2 text-blue-500">
          <ClockIcon className="h-6" />
          <p>En attente</p>
        </div>
      );
    } else if (application?.status === ApplicationStatuses.VALIDATED) {
      return (
        <div className="border-greenDK text-greenDK flex h-fit w-fit items-center justify-center gap-1 rounded-full border px-2 py-2">
          <CheckCircleIcon className="h-6" />
          <p>Acceptée</p>
        </div>
      );
    } else if (application?.status === ApplicationStatuses.REFUSED) {
      return (
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-red-500 px-2 py-2 text-red-500">
          <ExclamationCircleIcon className="h-6" />
          <p>Refusée</p>
        </div>
      );
    }
  }

  async function handleDeleteApplication(applicationId) {
    console.log('handleDeleteApplication -> applicationId: ', applicationId);
    try {
      const application = await deleteApplication({
        applicationId: applicationId,
      });
      console.log('handleDeleteApplication -> application: ', application);

      setShowDeleteApplicationModal(false);

      toast({
        title: 'Candidature supprimée',
        description: 'Votre candidature a bien été supprimée.',
      });

      router.refresh();
    } catch (err) {
      console.error(err);

      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue, veuillez réessayer.',
        variant: 'orange',
      });

      throw new Error('Could not delete application');
    }
  }

  return (
    <>
      <div className="space-y-7 sm:m-5">
        <div className="flex flex-col gap-7">
          <h1 className="text-3xl font-semibold sm:text-5xl">Candidatures</h1>
          <div>
            <a
              href="/appartements"
              target="_blank"
              rel="noopener"
              className="text-greenDK text-xl underline"
            >
              Voir tous les appartements
            </a>
          </div>
        </div>
        <TenantApplicationSteps />

        {displayTenantFileStatus()}

        {lastValidatedApplication ? (
          <TenantApplicationCard application={lastValidatedApplication} />
        ) : applications?.length > 0 ? (
          applications.map((application) => (
            <TenantApplicationCard
              key={`${application.application_id}-${application.properties.id}`}
              application={application}
            />
            // <div
            //   className={classNames("rounded-md shadow-shadowDK mb-8 [&>*]:p-5 flex flex-col md:flex-row")}
            //   key={`${application.application_id}-${application.properties.id}`}
            // >
            //   <div className="border-b md:border-r w-full flex flex-col justify-between">
            //     <div className="flex flex-col gap-3">
            //       <h2 className="text-lg font-semibold text-greenDK">{application.properties.address}</h2>
            //       <h2 className="font-semibold">Vous avez candidaté le {formatDate(application.created_at)}</h2>
            //     </div>

            //     <div className="mt-5">
            //       <p className="text-sm">En cas de question, n'hésitez pas à nous contacter.</p>
            //       <button
            //         onClick={() => setOpenContactModal(true)}
            //         className="px-4 py-2 border border-greenDK text-greenDK rounded-full hidden sm:block"
            //       >
            //         Contacter un conseiller DreamKeys
            //       </button>
            //     </div>
            //   </div>

            //   <div className="border-b md:border-r w-full flex flex-col justify-between space-y-3">
            //     <div className="space-y-3">
            //       <p className="text-lg font-semibold">Statut de votre candidature</p>
            //       {displayApplicationStatus(application)}
            //     </div>
            //     <button
            //       onClick={() => setShowDeleteApplicationModal(true)}
            //       className="bg-red-500 px-5 py-3 text-white rounded-full w-full text-center text-lg"
            //     >
            //       Supprimer votre candidature
            //     </button>
            //   </div>
            //   <div className="space-y-3 w-full">
            //     <p className="text-lg font-semibold">Informations sur le logement</p>
            //     <div className="space-y-3">
            //       <div className="flex gap-2">
            //         <HomeIcon className="h-5 w-5 text-greenDK" />
            //         <p className="">
            //           {application.properties.number_of_rooms === "1" ? "Studio" : "T" + application.properties.number_of_rooms} ●{" "}
            //           {application.properties.furnished === PropertyStates.FURNISHED ? "Meublé" : "Non meublé"}
            //         </p>
            //       </div>

            //       <div className="flex gap-2">
            //         <CurrencyEuroIcon className="h-5 w-5 text-greenDK" />
            //         <div>
            //           <p className="text-greenDK">{application.properties.rent}€/mois</p>
            //           <p className="text-grayDK">Dont {application.properties.charges}€ de charges</p>
            //         </div>
            //       </div>
            //       <div className="flex gap-2">
            //         <ArrowsPointingOutIcon className="h-5 w-5 text-greenDK" />
            //         <p className="">{application.properties.surface}m2</p>
            //       </div>
            //     </div>
            //     <button
            //       onClick={() => router.push(`/appartements/${application.properties.webpage_slug}`)}
            //       className="bg-greenDK px-5 py-3 text-white rounded-full w-full text-center text-lg"
            //     >
            //       Voir le logement
            //     </button>
            //   </div>
            //   <DeleteModal
            //     openModal={showDeleteApplicationModal}
            //     setOpenModal={setShowDeleteApplicationModal}
            //     text="cette candidature"
            //     handleDelete={() => handleDeleteApplication(application.application_id)}
            //   />
            // </div>
          ))
        ) : (
          <div
            className={classNames(
              'border-greenDK shadow-shadowDK mb-8 rounded-md border-l-8 p-4',
            )}
          >
            <h2 className="text-md">
              Vous n'avez pas de candidatures en cours. Pour débuter votre
              recherche,{' '}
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

function TenantApplicationCard({ application }) {
  const router = useRouter();
  const [openContactModal, setOpenContactModal] = useState(false);
  const [showDeleteApplicationModal, setShowDeleteApplicationModal] =
    useState(false);

  function displayApplicationStatus(application) {
    if (application?.status === ApplicationStatuses.PENDING) {
      return (
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-blue-500 px-2 py-2 text-blue-500">
          <ClockIcon className="h-6" />
          <p>En attente</p>
        </div>
      );
    } else if (application?.status === ApplicationStatuses.VALIDATED) {
      return (
        <div className="border-greenDK text-greenDK flex h-fit w-fit items-center justify-center gap-1 rounded-full border px-2 py-2">
          <CheckCircleIcon className="h-6" />
          <p>Acceptée</p>
        </div>
      );
    } else if (application?.status === ApplicationStatuses.REFUSED) {
      return (
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-red-500 px-2 py-2 text-red-500">
          <ExclamationCircleIcon className="h-6" />
          <p>Refusée</p>
        </div>
      );
    }
  }

  async function handleDeleteApplication(applicationId) {
    console.log('handleDeleteApplication -> applicationId: ', applicationId);
    try {
      const application = await deleteApplication({
        applicationId: applicationId,
      });
      console.log('handleDeleteApplication -> application: ', application);

      setShowDeleteApplicationModal(false);

      toast({
        title: 'Candidature supprimée',
        description: 'Votre candidature a bien été supprimée.',
      });

      router.refresh();
    } catch (err) {
      console.error(err);

      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue, veuillez réessayer.',
        variant: 'orange',
      });

      throw new Error('Could not delete application');
    }
  }

  return (
    <div
      className={classNames(
        'shadow-shadowDK mb-8 flex flex-col rounded-md md:flex-row [&>*]:p-5',
      )}
    >
      <div className="flex w-full flex-col justify-between border-b md:border-r">
        <div className="flex flex-col gap-3">
          <h2 className="text-greenDK text-lg font-semibold">
            {application.properties.address}
          </h2>
          <h2 className="font-semibold">
            Vous avez candidaté le {formatDate(application.created_at)}
          </h2>
        </div>

        <div className="mt-5">
          <p className="text-sm">
            En cas de question, n'hésitez pas à nous contacter.
          </p>
          <button
            onClick={() => setOpenContactModal(true)}
            className="border-greenDK text-greenDK hidden rounded-full border px-4 py-2 sm:block"
          >
            Contacter un conseiller DreamKeys
          </button>
        </div>
      </div>

      <div className="flex w-full flex-col justify-between space-y-3 border-b md:border-r">
        <div className="space-y-3">
          <p className="text-lg font-semibold">Statut de votre candidature</p>
          {displayApplicationStatus(application)}
        </div>
        {application.status === ApplicationStatuses.PENDING ? (
          <button
            onClick={() => setShowDeleteApplicationModal(true)}
            className="w-full rounded-full bg-red-500 px-5 py-3 text-center text-lg text-white"
          >
            Supprimer votre candidature
          </button>
        ) : null}

        {application?.status === ApplicationStatuses.VALIDATED ? (
          <div>
            <p className="text-greenDK font-semibold">
              Félicitations, vous pourrez emménager le{' '}
              {formatDate(application.rental_start_date)}
            </p>
            <p className="text-sm">
              Un conseillez DreamKeys vous contacter bientôt
            </p>
          </div>
        ) : null}
      </div>
      <div className="w-full space-y-3">
        <p className="text-lg font-semibold">Informations sur le logement</p>
        <div className="space-y-3">
          <div className="flex gap-2">
            <HomeIcon className="text-greenDK h-5 w-5" />
            <p className="">
              {application.properties.number_of_rooms === '1'
                ? 'Studio'
                : 'T' + application.properties.number_of_rooms}{' '}
              ●{' '}
              {application.properties.furnished === PropertyStates.FURNISHED
                ? 'Meublé'
                : 'Non meublé'}
            </p>
          </div>

          <div className="flex gap-2">
            <CurrencyEuroIcon className="text-greenDK h-5 w-5" />
            <div>
              <p className="text-greenDK">
                {application.properties.rent}€/mois
              </p>
              <p className="text-grayDK">
                Dont {application.properties.charges}€ de charges
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <ArrowsPointingOutIcon className="text-greenDK h-5 w-5" />
            <p className="">{application.properties.surface}m2</p>
          </div>
        </div>
        <button
          onClick={() =>
            router.push(`/appartements/${application.properties.webpage_slug}`)
          }
          className="bg-greenDK w-full rounded-full px-5 py-3 text-center text-lg text-white"
        >
          Voir le logement
        </button>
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
