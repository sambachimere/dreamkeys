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
  CreditCardIcon,
} from '@heroicons/react/24/outline';
import { ApplicationStatuses } from '@/types/database/ApplicationStatuses';
import { formatDate } from '@/lib/utils';
import { PropertyStates } from '@/types/database/owner-onboarding/property-states';
import { DeleteModal } from '@/components/ui/custom/modals/delete-modal';
import { toast } from '@/components/ui/use-toast';
import { deleteApplication } from '@/services/client/application-service';
import { getPropertyMediaSrc } from '@/services/client/properties-service';
import { PropertyMedia } from '@/types/database/Properties/PropertyMedia';

export function UserTenantApplicationsPage({ tenantFile, applications, lastValidatedApplication }) {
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
          applications.map((application) => (
            <TenantApplicationCard
              key={`${application.application_id}-${application.properties.id}`}
              application={application}
            />
          ))
        ) : (
          <div className={classNames('mb-8 rounded-md border-l-8 border-greenDK p-4 shadow-shadowDK')}>
            <h2 className="text-md">
              Vous n'avez pas de candidatures en cours. Pour débuter votre recherche,{' '}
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
  console.log('applicaton property image: ', application.properties.medias);
  const router = useRouter();
  const [openContactModal, setOpenContactModal] = useState(false);
  const [showDeleteApplicationModal, setShowDeleteApplicationModal] = useState(false);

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
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full bg-[#21B86E] px-4 py-1 text-white">
          {/* <CheckCircleIcon className="h-6" /> */}
          <p>Approuvé</p>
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
    <div className="overflow-hidden rounded-3xl bg-[#EFEFF2] xl:h-[275px]">
      <div className="flex h-full flex-col items-center gap-6 p-6 lg:flex-row">
        <div className="flex h-full w-full flex-col justify-center gap-4 border-b border-blackDK pb-5 sm:border-b-0 sm:pb-0">
          <div className="flex flex-col gap-5 sm:flex-row lg:gap-10">
            <Link
              href={`/appartements/${application.properties.webpage_slug}`}
              className="min-h-20 rounded-3xl sm:w-64"
            >
              <img
                src={getPropertyMediaSrc(application.properties.property_medias?.[0] as PropertyMedia)}
                className="aspect-[4/3] h-full rounded-3xl object-cover"
                alt={`${application.properties.address} image`}
              />
            </Link>
            {/* Properties details */}
            <div className="flex h-full flex-col justify-around gap-3">
              <Link href={`/appartements/${application.properties.webpage_slug}`}>
                <p className="text-lg font-semibold text-blackDK xl:text-xl">{application.properties.address}</p>
              </Link>
              <div className="flex items-center gap-6">
                <HomeIcon className="w-5" />
                <p className="lg:text-lg">
                  {application.properties.number_of_rooms === '1'
                    ? 'Studio'
                    : 'T' + application.properties.number_of_rooms}{' '}
                  - {application.properties.furnished === PropertyStates.FURNISHED ? 'Meublé' : 'Non meublé'}
                </p>
              </div>
              <div className="flex items-start gap-6">
                <CreditCardIcon className="mt-1 w-5" />
                <div>
                  <p className="lg:text-lg">{application.properties.rent}€/mois</p>
                  <p className="text-sm text-[#A8A8A8] lg:text-base">
                    Dont {application.properties.charges}€ de charges
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <ArrowsPointingOutIcon className="w-5" />
                <p className="lg:text-lg">{application.properties.surface?.toLocaleString('fr')} m²</p>
              </div>

              <button
                onClick={() => setOpenContactModal(true)}
                className="mt-2 inline-block w-full rounded-md bg-blackDK px-4 py-2 text-center font-semibold text-white sm:w-fit lg:text-lg"
              >
                Discuter avec un conseiller
              </button>
            </div>
          </div>
        </div>

        <div className="flex h-full w-full flex-col items-center justify-between space-y-3 rounded-3xl border border-[#C2C2C2] bg-white p-5 text-center lg:w-2/3">
          <div className="flex flex-col items-center space-y-1">
            <p className="text-lg font-semibold lg:text-xl">Statut de votre candidature</p>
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
            <>
              <p className="lg:text-lg">
                Félicitations, vous pourrez emménager le <br />{' '}
                <span className="text-xl font-semibold text-[#21B86E] lg:text-2xl">
                  {formatDate(application.rental_start_date)}
                </span>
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

function TenantApplicationCardLegacy({ application }) {
  const router = useRouter();
  const [openContactModal, setOpenContactModal] = useState(false);
  const [showDeleteApplicationModal, setShowDeleteApplicationModal] = useState(false);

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
        <div className="flex h-fit w-fit items-center justify-center gap-1 rounded-full border border-greenDK px-2 py-2 text-greenDK">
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
    <div className={classNames('mb-8 flex flex-col rounded-md shadow-shadowDK md:flex-row [&>*]:p-5')}>
      <div className="flex w-full flex-col justify-between border-b md:border-r">
        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold text-greenDK">{application.properties.address}</h2>
          <h2 className="font-semibold">Vous avez candidaté le {formatDate(application.created_at)}</h2>
        </div>

        <div className="mt-5">
          <p className="text-sm">En cas de question, n'hésitez pas à nous contacter.</p>
          <button
            onClick={() => setOpenContactModal(true)}
            className="hidden rounded-full border border-greenDK px-4 py-2 text-greenDK sm:block"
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
            <p className="font-semibold text-greenDK">
              Félicitations, vous pourrez emménager le {formatDate(application.rental_start_date)}
            </p>
            <p className="text-sm">Un conseillez DreamKeys vous contacter bientôt</p>
          </div>
        ) : null}
      </div>
      <div className="w-full space-y-3">
        <p className="text-lg font-semibold">Informations sur le logement</p>
        <div className="space-y-3">
          <div className="flex gap-2">
            <HomeIcon className="h-5 w-5 text-greenDK" />
            <p className="">
              {application.properties.number_of_rooms === '1' ? 'Studio' : 'T' + application.properties.number_of_rooms}{' '}
              ● {application.properties.furnished === PropertyStates.FURNISHED ? 'Meublé' : 'Non meublé'}
            </p>
          </div>

          <div className="flex gap-2">
            <CurrencyEuroIcon className="h-5 w-5 text-greenDK" />
            <div>
              <p className="text-greenDK">{application.properties.rent}€/mois</p>
              <p className="text-grayDK">Dont {application.properties.charges}€ de charges</p>
            </div>
          </div>
          <div className="flex gap-2">
            <ArrowsPointingOutIcon className="h-5 w-5 text-greenDK" />
            <p className="">{application.properties.surface}m2</p>
          </div>
        </div>
        <button
          onClick={() => router.push(`/appartements/${application.properties.webpage_slug}`)}
          className="w-full rounded-full bg-greenDK px-5 py-3 text-center text-lg text-white"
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
