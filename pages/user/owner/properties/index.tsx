import { CreatePropertyForm } from "@/components/Properties/CreatePropertyForm";
import { Modal } from "@/components/UI/Modal/Modal";
import { AuthGuard } from "@/layouts/AuthGuard";
import { getPropertyMediaSrc, PropertiesWithAllRelations } from "@/services/PropertiesService";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import { PropertyMedia } from "@/types/database/PropertyMedia";
import {
  DOCUMENT_STATUS_CRITICITY_MAP,
  DocumentStatus,
  getDocumentStatusCount,
  getPropertyDocumentsHighestStatus,
  getPropertyDocumentsStatusMap,
} from "@/utils/PropertiesDocumentsUtils";
import { InfosStatus, getPropertyInfosStatus } from "@/utils/PropertiesUtils";
import { ChevronRightIcon } from "@heroicons/react/20/solid";
import { CheckCircleIcon, ClockIcon, ExclamationCircleIcon, XCircleIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/24/outline";
import { useSession } from "@supabase/auth-helpers-react";
import type { NextPage } from "next";
import Link from "next/link";
import { useEffect, useState } from "react";

const PropertiesPage: NextPage = () => {
  const session = useSession();
  const [userProperties, fetchUserProperties] = usePropertiesStore((state) => [state.userProperties, state.fetchUserProperties]);
  const [openCreatePropertyModal, setOpenCreatePropertyModal] = useState(false);

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }

    retrieveUserProperties();
  }, [session]);

  async function retrieveUserProperties() {
    if (!session?.user?.id) {
      console.warn("No active session");
      return;
    }

    fetchUserProperties({ userId: session.user.id });
  }

  return (
    <AuthGuard>
      <div className="p-4">
        <header className="mb-8">
          <h2 className="text-4xl">Information sur mes logements</h2>
        </header>

        <div className="mb-6">
          <button className="flex items-center gap-2" onClick={() => setOpenCreatePropertyModal(true)}>
            <div className="w-fit p-1 bg-orange-500 rounded-full text-white">
              <PlusIcon className="w-6" />
            </div>
            <p>Confier un logement en location ou gestion a Dreamkeys</p>
          </button>
        </div>

        <>
          <Modal
            showModal={openCreatePropertyModal}
            setShowModal={setOpenCreatePropertyModal}
            className="w-1/2 flex flex-col gap-8 p-4 bg-white shadow-shadowDK border rounded-md"
          >
            <CreatePropertyForm cancelCallback={() => setOpenCreatePropertyModal(false)} />
          </Modal>
        </>

        <div className="w-full grid grid-cols-2 gap-8 items-center">
          {/* Search filter */}
          <div className="flex items-center border border-gray-500 rounded-full overflow-hidden">
            <input className="w-full border-none outline-none focus:outline-none" type="text" placeholder="Rechercher..." />
            <button className="p-2 h-full">
              <MagnifyingGlassIcon className="w-6" />
            </button>
          </div>

          {/* Filter */}
          <div className="flex items-center gap-2">
            <label>Filtrer</label>

            {/* TODO implement filter & remake custom div based generic select component for better styling control */}
            <select className="border-none outline-none focus:outline-none cursor-pointer text-greenDK [&>*]:text-black [&>*]:p-4">
              <option value="all-user-properties">Tous mes biens</option>
              <option value="all-user-properties">Tous mes biens</option>
              <option value="all-user-properties">Tous mes biens</option>
              <option value="all-user-properties">Tous mes biens</option>
            </select>
          </div>
        </div>

        {/* Properties list */}
        <div className="flex flex-col gap-4 py-8">
          {userProperties.map((property) => (
            <PropertyCard key={property.property_id} property={property} />
          ))}
        </div>
      </div>
    </AuthGuard>
  );
};

export default PropertiesPage;

export function PropertyCard({ property }: { property: PropertiesWithAllRelations }) {
  const [infosStatus, setInfosStatus] = useState<InfosStatus>({
    documents: false,
    medias: false,
  });

  useEffect(() => {
    getCurrentPropertyInfoStatus(property);
  }, [property]);

  function getCurrentPropertyInfoStatus(property: PropertiesWithAllRelations) {
    const _infosStatus = getPropertyInfosStatus(property);
    setInfosStatus(_infosStatus);
  }

  const _InfosStatusBadge = () => {
    const { documents, medias } = infosStatus;

    if (documents && medias) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-green-500 border border-green-500 rounded-full">
          <CheckCircleIcon className="h-6" />
          <p>Complet</p>
        </div>
      );
    }

    if (!documents) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-red-500 border border-red-500 rounded-full">
          <ExclamationCircleIcon className="h-6" />
          <p>Incomplet</p>
        </div>
      );
    }

    if (!medias) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-red-500 border border-red-500 rounded-full">
          <ClockIcon className="h-6" />
          <p>En attente</p>
        </div>
      );
    }
  };

  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-shadowDK">
      <div className="flex [&>*]:p-4">
        {/* Properties details */}
        <div className="w-full flex flex-col justify-between gap-4">
          <div className="flex gap-4">
            <div className="w-64 aspect-[4/3] flex border overflow-hidden">
              {/* Properties photos */}
              {property.property_medias.map((propertyMedia: PropertyMedia) => (
                <div key={propertyMedia.image_filepath} className="h-full">
                  <img src={getPropertyMediaSrc(propertyMedia)} alt="" />
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between">
              {/* Properties details */}
              <div>
                <p className="text-greenDK text-xl">{property.address}</p>
                <p className="text-lg">
                  {property.surface.toLocaleString("fr")} m² - {property.price.toLocaleString("fr")} €{" "}
                </p>
                <p className="text-lg text-grayDK">
                  {property.floor_nb} {property.floor_nb ? "étage" : ""}
                </p>
              </div>

              {/* Properties notif/alerts ("missing information/documents") */}
              {!infosStatus.documents && (
                <div className="flex items-center text-red-500">
                  <XMarkIcon className="h-4" />
                  <p className="text-sm font-semibold">En attente d'informations manquantes</p>
                </div>
              )}
            </div>
          </div>
          <div>
            <button className="flex items-end text-greenDK" onClick={() => alert("Show Mandat")}>
              <ChevronRightIcon className="h-6" />
              <p className="underline">Voir le mandat</p>
            </button>
          </div>
        </div>

        <div className="w-1/2 flex flex-col justify-between border-l-2 border-lightGrayDK">
          <div className="flex justify-between items-center">
            <p className="font-semibold">Information sur le logement</p>
            <_InfosStatusBadge />
          </div>

          {!infosStatus.documents && (
            <div className="text-sm">
              <p>Veuillez completer vos informations pour permettre la mise en location</p>
            </div>
          )}

          <Link href={`/user/owner/properties/${property.property_id}`}>
            {infosStatus.documents ? (
              <button className="w-full px-4 py-2 bg-greenDK rounded-full text-white">Voir les informations</button>
            ) : (
              <button className="w-full px-4 py-2 bg-orange-500 rounded-full text-white">Completer les informations</button>
            )}
          </Link>
        </div>

        <PropertyDocumentStatus property={property} />
      </div>
    </div>
  );
}

export function PropertyDocumentStatus({ property }: { property: PropertiesWithAllRelations }) {
  const [highestDocumentStatus, setHighestDocumentStatus] = useState<DocumentStatus>(DocumentStatus.MISSING);
  const [documentStatusCounts, setDocumentStatusCounts] = useState<{ [key in DocumentStatus]?: number }>({
    [DocumentStatus.MISSING]: 0,
    [DocumentStatus.PENDING]: 0,
    [DocumentStatus.APPROVED]: 0,
    [DocumentStatus.REJECTED]: 0,
  });

  useEffect(() => {
    getCurrentPropertyDocumentsStatus(property);
  }, [property]);

  function getCurrentPropertyDocumentsStatus(property: PropertiesWithAllRelations) {
    const propertyDocumentsStatusMap = getPropertyDocumentsStatusMap(property.properties_documents[0]);
    const _documentStatusCounts = getDocumentStatusCount(propertyDocumentsStatusMap);
    const _propertyDocumentsHighestStatus = getPropertyDocumentsHighestStatus(propertyDocumentsStatusMap);

    setDocumentStatusCounts(_documentStatusCounts);
    setHighestDocumentStatus(_propertyDocumentsHighestStatus);
  }

  const _DocumentStatusBadge = () => {
    if (documentStatusCounts[DocumentStatus.MISSING] > 0) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-red-500 border border-red-500 rounded-full">
          <ExclamationCircleIcon className="h-6" />
          <p>Incomplet</p>
        </div>
      );
    }

    if (documentStatusCounts[DocumentStatus.PENDING] > 0) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-yellow-500 border border-yellow-500 rounded-full">
          <ClockIcon className="h-6" />
          <p>En attente</p>
        </div>
      );
    }

    if (documentStatusCounts[DocumentStatus.REJECTED] > 0) {
      return (
        <div className="px-2 py-2 w-fit h-fit flex items-center justify-center gap-1 text-red-500 border border-red-500 rounded-full">
          <XCircleIcon className="h-6" />
          <p>Rejeté</p>
        </div>
      );
    }
  };

  return (
    <div className="w-1/2 flex flex-col justify-between border-l-2 border-lightGrayDK">
      <div className="flex justify-between items-center">
        <p className="font-semibold">Statut du dossier</p>
        <_DocumentStatusBadge />
      </div>

      <div className="grid grid-rows-3 gap-1 py-4 [&>*]:flex [&>*]:items-center text-sm">
        {documentStatusCounts[DocumentStatus.MISSING] > 0 && (
          <p className="h-full border-l-2 border-orange-500 pl-4">
            {documentStatusCounts[DocumentStatus.MISSING]} Documents manquants
          </p>
        )}
        {documentStatusCounts[DocumentStatus.PENDING] > 0 && (
          <p className="h-full border-l-2 border-blue-500 pl-4">
            {documentStatusCounts[DocumentStatus.PENDING]} Documents en verifications
          </p>
        )}
        {documentStatusCounts[DocumentStatus.REJECTED] > 0 && (
          <p className="h-full border-l-2 border-red-500 pl-4">
            {documentStatusCounts[DocumentStatus.REJECTED]} Documents rejectés
          </p>
        )}
      </div>

      <Link href={`/user/owner/properties/${property.property_id}`}>
        {DOCUMENT_STATUS_CRITICITY_MAP[highestDocumentStatus] > 1 ? (
          // STATUS MISSING OR REJECTED
          <button className="w-full px-4 py-2 bg-orange-500 rounded-full text-white">Uploader justificatifs</button>
        ) : (
          // STATUS APPROVED OR PENDING
          <button className="w-full px-4 py-2 bg-greenDK rounded-full text-white">Voir les justificatifs</button>
        )}
      </Link>
    </div>
  );
}
