import { useState, useEffect, ReactElement } from "react";
import { toast } from "react-hot-toast";
import router, { useRouter } from "next/router";
import { useSession } from "@supabase/auth-helpers-react";
import {
  PropertiesDocuments,
  deletePropertyDocumentMediaFile,
  getPropertyDocumentImageSrc,
  updatePropertyDocuments,
  uploadPropertyDocumentMediaFile,
} from "@/services/PropertiesDocumentsService";
import {
  Properties,
  deleteProperties,
  deletePropertyMediaFiles,
  getPropertyMediaSrc,
  updateProperties,
  uploadPropertyMediaFiles,
} from "@/services/PropertiesService";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/20/solid";
import { HomeModernIcon, MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/24/outline";
import {
  DOCUMENT_FIELD_LABEL_MAP,
  DOCUMENT_STATUS_CRITICITY_MAP,
  DocumentStatus,
  getPropertyDocumentsStatusMap,
} from "@/utils/PropertiesDocumentsUtils";
import { classNames } from "@/utils/classNames";
import {
  CheckCircleIcon,
  ClockIcon,
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
  PencilSquareIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { InfosStatus, getPropertyInfosStatus, trimPropertiesRelations } from "@/utils/PropertiesUtils";
import { Modal } from "@/components/UI/Modal/Modal";
import { UpdatePropertyForm } from "@/components/Properties/UpdatePropertyForm";
import { Tabs } from "@/components/UI/Tabs";
import { UserReceivedTransfers } from "@/components/UI/UserReceivedTransfers";
import { Loader } from "@/components/UI/Loader/Loader";
import { PropertyMedia } from "@/types/database/PropertyMedia";
import FsLightbox from "fslightbox-react";
import OwnerBaseLayout from "@/components/UI/OwnerBaseLayout";
import { NextPageWithLayout } from "@/pages/_app";

const PropertyDetails: NextPageWithLayout = () => {
  const session = useSession();
  const router = useRouter();
  const { property_id } = router.query;

  const [showUpdatePropertyModal, setShowUpdatePropertyModal] = useState(false);
  const [selectedProperty, fetchUserPropertyById] = usePropertiesStore((state) => [
    state.selectedProperty,
    state.fetchUserPropertyById,
  ]);

  async function initialLoad() {
    await fetchUserPropertyById({ userId: session.user.id, propertyId: Number(property_id) });
  }

  async function handleDeleteProperty() {
    const response = confirm("Êtes-vous sûr de vouloir supprimer ce bien ?");

    if (!response) {
      return;
    }

    try {
      await deleteProperties({ propertyId: selectedProperty.property_id });
      toast.success("Le bien a bien été supprimé");
    } catch (error) {
      console.error(error);
      toast.error("Une erreur est survenue lors de la suppression du bien");
    }
  }

  const tabsData = [
    {
      label: "Général",
      content: <PropertyGeneral router={router} />,
    },
    {
      label: "Justificatifs",
      content: <SupportingDocuments session={session} />,
    },
    {
      label: "Finances",
      content: <PropertyFinances />,
    },
    {
      label: "Documents",
      content: <PropertyDocuments />,
    },
  ];

  return (
    <div className="m-4">
      <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <h2 className="text-4xl">Détails de ma propriété</h2>

        <div className="flex items-center gap-8">
          <button onClick={() => setShowUpdatePropertyModal(true)}>
            <PencilSquareIcon className="w-7 text-grayDK hover:text-greenDK" />
          </button>
          <button onClick={() => handleDeleteProperty()}>
            <TrashIcon className="w-7 text-grayDK hover:text-greenDK" />
          </button>
        </div>
      </header>

      {/* Document Update Modal */}
      <Modal
        showModal={showUpdatePropertyModal}
        setShowModal={setShowUpdatePropertyModal}
        className="sm:w-1/2 h-4/5 sm:h-fit overflow-y-auto flex flex-col gap-8 p-4 bg-white shadow-shadowDK border rounded-md"
      >
        <UpdatePropertyForm
          cancelCallback={() => setShowUpdatePropertyModal(false)}
          confirmCallback={async () => {
            await initialLoad();
            setShowUpdatePropertyModal(false);
          }}
        />
      </Modal>

      {/* <div className="flex items-center mb-8">
        <Link href="/user/owner/properties">
          <p className="text-sm text-[#24b47e] underline">Tous mes biens</p>
        </Link>
        <ChevronRightIcon className="w-5 h-5 text-[#24b47e]" />
        {<p className="text-sm text-[#24b47e] font-semibold">{selectedProperty?.address}</p>}
      </div> */}

      <div>
        <div className="flex flex-wrap items-center py-3">
          <Link href="/user/owner/properties">
            <p className="text-md sm:text-2xl text-[#24b47e] underline">Tous mes biens</p>
          </Link>
          <ChevronRightIcon className="w-7 h-7 text-[#24b47e]" />
          <h2 className="text-md sm:text-2xl text-greenDK">{selectedProperty?.address}</h2>
        </div>
        <h3 className="tex-md sm:text-xl">
          {selectedProperty?.surface} m² - {selectedProperty?.price}€ / mois
        </h3>
      </div>

      <div className="pt-4">
        <Tabs tabsData={tabsData} />
      </div>
    </div>
  );
};

export function PropertyGeneral({ router }) {
  return (
    <div>
      <div className="mb-5">
        <p className="text-lg font-semibold mb-2">Statut du logement</p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 sm:h-52">
          <div className="p-5 rounded-[8px] shadow-shadowDK flex flex-col gap-3 justify-between sm:w-[500px]">
            <p className="text-orangeDK font-semibold">! En attente d'informations manquantes</p>

            <Link href="#" className="flex items-center text-greenDK">
              <ChevronRightIcon className="w-5 h-5 text-[#24b47e]" />
              <p>Voir le mandat</p>
            </Link>
          </div>
          <div className="p-5 rounded-[8px] shadow-shadowDK sm:w-[500px] flex flex-col gap-3 justify-between">
            <div>
              <p className="">Informations sur le logement</p>
              <p className="text-orangeDK font-semibold">! Incomplet</p>
            </div>

            <div>
              <p className="text-sm">Veuillez compléter vos informations pour permettre la mise en location.</p>
              <button className="text-white p-3 bg-orangeDK rounded-full w-full text-center">Compléter les informations</button>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-5">
        <h3 className="text-lg font-semibold mb-2">Actions requises</h3>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
          <Link
            // href={`${router.pathname}/transfer`}
            href={`/user/owner/properties/${router.query.property_id}/transfer`}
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
          <Link href="#" className="p-5 border-l-[5px] border-orangeDK rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2">
            <div className="flex items-center space-x-3">
              <p className="text-orangeDK text-4xl">1</p>
              <p>transfert en attente de justificatifs</p>
            </div>
            <div className="flex items-center space-x-2 text-orangeDK">
              <ChevronRightIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <p>Terminer le transfert</p>
            </div>
          </Link>
          <Link href="#" className="p-5 border-l-[5px] border-orangeDK rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2">
            <div className="flex items-center space-x-3">
              <p className="text-orangeDK text-4xl">1</p>
              <p>lot en attente d'informations</p>
            </div>
            <div className="flex items-center space-x-2 text-orangeDK">
              <ChevronRightIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <p>Remplir les informations</p>
            </div>
          </Link>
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
          <Link href="#">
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
      </div>
    </div>
  );
}

type GroupedDocumentsStatus = {
  title: string;
  documents: {
    [documentInfo: string]: {
      status: DocumentStatus;
      path: string;
    };
  };
};

type SupportingDocumentsProps = {
  session: any;
};

export function SupportingDocuments({ session }: SupportingDocumentsProps) {
  const router = useRouter();
  const { property_id } = router.query;

  const [selectedProperty, fetchUserPropertyById, isSelectedPropertyLoading] = usePropertiesStore((state) => [
    state.selectedProperty,
    state.fetchUserPropertyById,
    state.isSelectedPropertyLoading,
  ]);
  const [groupedDocumentsStatus, setGroupedDocumentsStatus] = useState<GroupedDocumentsStatus[]>([]);
  const [propertyInfosStatus, setPropertyInfosStatus] = useState<InfosStatus>({
    documents: false,
    medias: false,
  });

  const [showUpdatePropertyModal, setShowUpdatePropertyModal] = useState(false);

  // Lightbox Image Viewer controller
  const [lightboxController, setLightboxController] = useState({
    toggler: false,
    slide: 1,
  });

  function toggleLightboxOnSlide(index: number) {
    setLightboxController({
      toggler: !lightboxController.toggler,
      slide: index + 1,
    });
  }

  useEffect(() => {
    if (!session?.user?.id || !property_id) {
      return;
    }

    initialLoad();
  }, [session, router.query]);

  useEffect(() => {
    if (!selectedProperty) {
      return;
    }

    const _infosStatus = getPropertyInfosStatus(selectedProperty);
    const _documentsStatusMap = getPropertyDocumentsStatusMap(selectedProperty.properties_documents[0]);
    const _groupedDocumentsStatus = [
      {
        title: "Diagnotics",
        documents: {
          energy_diagnostic: {
            status: _documentsStatusMap.energy_diagnostic,
            path: selectedProperty.properties_documents[0].energy_diagnostic_path,
          },
        },
      },
      {
        title: "Identité",
        documents: {
          owner_identity_card: {
            status: _documentsStatusMap.owner_identity_card,
            path: selectedProperty.properties_documents[0].owner_identity_card_path,
          },
          owner_rib: {
            status: _documentsStatusMap.owner_rib,
            path: selectedProperty.properties_documents[0].owner_rib_path,
          },
          sci: {
            status: _documentsStatusMap.sci,
            path: selectedProperty.properties_documents[0].sci_path,
          },
          kbis: {
            status: _documentsStatusMap.kbis,
            path: selectedProperty.properties_documents[0].kbis_path,
          },
        },
      },
      {
        title: "Logement",
        documents: {
          title_deed: {
            status: _documentsStatusMap.title_deed,
            path: selectedProperty.properties_documents[0].title_deed_path,
          },
          housing_insurance: {
            status: _documentsStatusMap.housing_insurance,
            path: selectedProperty.properties_documents[0].housing_insurance_path,
          },
          last_statement_of_charges: {
            status: _documentsStatusMap.last_statement_of_charges,
            path: selectedProperty.properties_documents[0].last_statement_of_charges_path,
          },
        },
      },
      {
        title: "Copropriété",
        documents: {
          last_call_for_funds: {
            status: _documentsStatusMap.last_call_for_funds,
            path: selectedProperty.properties_documents[0].last_call_for_funds_path,
          },
          rules_of_co_ownership: {
            status: _documentsStatusMap.rules_of_co_ownership,
            path: selectedProperty.properties_documents[0].rules_of_co_ownership_path,
          },
        },
      },
      {
        title: "Impôts",
        documents: {
          last_property_tax: {
            status: _documentsStatusMap.last_property_tax,
            path: selectedProperty.properties_documents[0].last_property_tax_path,
          },
        },
      },
    ];

    setPropertyInfosStatus(_infosStatus);
    setGroupedDocumentsStatus(_groupedDocumentsStatus);
  }, [selectedProperty]);

  async function initialLoad() {
    await fetchUserPropertyById({ userId: session.user.id, propertyId: Number(property_id) });
  }

  async function handleDeleteProperty() {
    const response = confirm("Êtes-vous sûr de vouloir supprimer ce bien ?");

    if (!response) {
      return;
    }

    try {
      await deleteProperties({ propertyId: selectedProperty.property_id });
      toast.success("Le bien a bien été supprimé");
    } catch (error) {
      console.error(error);
      toast.error("Une erreur est survenue lors de la suppression du bien");
    }
  }

  async function handleMediasUpload(e: React.ChangeEvent<HTMLInputElement>) {
    console.log(e.target.files);
    if (!e.target.files) {
      return;
    }

    const files: File[] = Array.from(e.target.files);
    console.log({ handleMediasUploa: files });

    // Upload files before insert new property
    const _newPropertyMedias: PropertyMedia[] = await Promise.all(
      files.map(async (file, i) => {
        // catch error and output only uploaded files
        try {
          // const uploadedFilePath = await uploadPropertyMediaFiles(String(selectedIntervention.intervention_id), file, file.name);
          const uploadedFilePath = await uploadPropertyMediaFiles(session.user.id, file);

          const _propertyMedia: PropertyMedia = {
            image_filepath: uploadedFilePath,
            description: null,
          };

          return _propertyMedia;
        } catch (error) {
          console.warn(`[${i}, ${file.name}] Image upload error: `, error);
          return null;
        }
      })
    );

    try {
      const _trimmedSelectedProperty: Properties["Update"] = {
        ...trimPropertiesRelations(selectedProperty),
        property_medias: [...selectedProperty.property_medias, ..._newPropertyMedias],
      };

      await updateProperties({
        userId: session?.user?.id,
        property: _trimmedSelectedProperty,
      });

      initialLoad();
    } catch (error) {
      console.error("handleMediasUpload error: ", error);
    }
  }

  async function handleMediasDelete(filepath: string) {
    try {
      const _toDeletePropertyMedia = selectedProperty.property_medias.find(
        (media: PropertyMedia) => media.image_filepath === filepath
      ) as PropertyMedia;

      console.log({ _toDeletePropertyMedia });

      if (!_toDeletePropertyMedia) {
        return console.warn("No property media found");
      }

      await deletePropertyMediaFiles([_toDeletePropertyMedia.image_filepath]);

      const _trimmedSelectedProperty: Properties["Update"] = {
        ...trimPropertiesRelations(selectedProperty),
        property_medias: selectedProperty.property_medias.filter((media: PropertyMedia) => media.image_filepath !== filepath),
      };

      await updateProperties({
        userId: session?.user?.id,
        property: _trimmedSelectedProperty,
      });

      initialLoad();
    } catch (error) {
      console.error("handleMediasDelete error: ", error);
    }
  }

  const _IconByDocumentStatus = ({ documentStatus }: { documentStatus: DocumentStatus }) => {
    switch (documentStatus) {
      case DocumentStatus.APPROVED:
        return <CheckCircleIcon className="w-6 text-green-500" />;
      case DocumentStatus.MISSING:
        return <ExclamationCircleIcon className="w-6 text-red-500" />;
      case DocumentStatus.PENDING:
        return <ClockIcon className="w-6 text-yellow-500" />;
      case DocumentStatus.REJECTED:
        return <ExclamationTriangleIcon className="w-6 text-red-500" />;
    }
  };

  const _DocumentsStatuses = () => {
    function isCurrentGroupValid(group: (typeof groupedDocumentsStatus)[number]) {
      if (!group) return;

      const _criticities: number[] = Object.values(group.documents).map(
        (document) => DOCUMENT_STATUS_CRITICITY_MAP[document.status]
      );
      const maxCriticity = Math.max(..._criticities);

      return maxCriticity < 2;
    }

    return (
      // <div className={classNames("grid grid-cols-5 gap-4")}>
      <div className={classNames("flex items-start gap-4 overflow-x-auto")}>
        {groupedDocumentsStatus.map((group) => (
          <div key={`grouped-document-status-${group.title}`} className="flex flex-col">
            <div
              className={classNames(
                "flex justify-center px-10 py-4 rounded-md w-64",
                isCurrentGroupValid(group) ? "bg-greenDK text-white" : "bg-gray-200"
              )}
            >
              <h2>Diagnotics</h2>
            </div>
            <div className="flex flex-col p-2">
              {Object.entries(group.documents).map(([documentName, documentInfo]) => (
                <div key={`document-status-${documentName}`} className="flex items-center gap-2">
                  <div className="min-w-6">
                    <_IconByDocumentStatus documentStatus={documentInfo.status} />
                  </div>
                  <p className="text-sm">{DOCUMENT_FIELD_LABEL_MAP[documentName].short}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const _DocumentRow = ({
    documentName,
    documentInfo,
  }: {
    documentName: string;
    documentInfo: GroupedDocumentsStatus["documents"][string];
  }) => {
    // Lightbox Image Viewer controller
    const [lightboxController, setLightboxController] = useState({
      toggler: false,
      slide: 1,
    });

    function toggleLightboxOnSlide(index: number) {
      setLightboxController({
        toggler: !lightboxController.toggler,
        slide: index + 1,
      });
    }

    function getDocumentStatusText(status: DocumentStatus) {
      switch (status) {
        case DocumentStatus.APPROVED:
          return "a été approuvé";
        case DocumentStatus.MISSING:
          return "est manquant";
        case DocumentStatus.PENDING:
          return "est en attente de vérification";
        case DocumentStatus.REJECTED:
          return "à été rejeté";
      }
    }

    function getStatusTextColor(status: DocumentStatus) {
      switch (status) {
        case DocumentStatus.APPROVED:
          return "text-green-500";
        case DocumentStatus.MISSING:
          return "text-red-500";
        case DocumentStatus.PENDING:
          return "text-yellow-500";
        case DocumentStatus.REJECTED:
          return "text-red-500";
      }
    }

    async function handleDocumentUpload(e: React.ChangeEvent<HTMLInputElement>) {
      try {
        if (!e.target.files || e.target.files.length === 0) {
          throw new Error("You must select an image to upload.");
        }

        const file: File = e.target.files[0];
        const fileExtension = file.name.split(".").pop();
        const _file = new File([file], `${documentName}.${fileExtension}`, { type: file.type });

        const isValid = confirm("(TODO create better modal) file to upload : " + _file.name);

        if (!isValid) {
          console.log("file upload canceled");
          return;
        }

        const { property_id } = selectedProperty.properties_documents[0];
        const uploadedFilePath = await uploadPropertyDocumentMediaFile(String(property_id), documentName, _file);

        const _updatedPropertyDocument: PropertiesDocuments["Update"] = {
          ...selectedProperty.properties_documents[0],
          [`${documentName}_path`]: uploadedFilePath,
        };

        await updatePropertyDocuments({
          userId: session.user.id,
          propertyDocuments: _updatedPropertyDocument,
        });

        initialLoad();
        alert("(TODO create better modal) File uploaded !");
      } catch (error) {
        console.warn(error);
      }
    }

    async function handleDocumentDelete() {
      const isValid = confirm("(TODO create better modal) Do you really want to delete this file ?");

      if (!isValid) {
        console.log("file deletion canceled");
        return;
      }

      deletePropertyDocumentMediaFile(documentInfo.path);

      const _updatedPropertyDocument: PropertiesDocuments["Update"] = {
        ...selectedProperty.properties_documents[0],
        [`${documentName}_path`]: "",
      };

      await updatePropertyDocuments({
        userId: session.user.id,
        propertyDocuments: _updatedPropertyDocument,
      });

      initialLoad();
      alert("(TODO create better modal) File deleted !");
    }

    return (
      <div
        key={`property-document-${documentName}-${documentInfo.status}`}
        className="grid sm:grid-cols-[2fr_5fr_1fr_1fr] gap-8 p-4 border-b sm:h-56"
      >
        {/* File image */}
        <div className="relative border h-full flex justify-center items-center overflow-hidden group">
          {documentInfo.path && (
            <>
              <img src={getPropertyDocumentImageSrc({ propertyDocumentImagePath: documentInfo.path })} alt={documentName} />
              <div
                className="absolute top-0 left-0 opacity-0 w-full h-full flex justify-center items-center gap-4 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100 cursor-pointer"
                onClick={() => toggleLightboxOnSlide(0)}
              >
                <MagnifyingGlassIcon className="w-7 text-white group-hover:text-greenDK" />
              </div>
            </>
          )}

          <FsLightbox
            toggler={lightboxController.toggler}
            sources={[getPropertyDocumentImageSrc({ propertyDocumentImagePath: documentInfo.path })]}
            slide={lightboxController.slide}
          />
        </div>
        {/* File Details */}
        <div className="flex flex-col">
          <h2 className="text-lg mb-2">{DOCUMENT_FIELD_LABEL_MAP[documentName].long}</h2>
          <div className={classNames("flex items-center gap-2", getStatusTextColor(documentInfo.status))}>
            <div className="min-w-6">
              <_IconByDocumentStatus documentStatus={documentInfo.status} />
            </div>
            <p className="text-sm font-semibold">
              Votre {DOCUMENT_FIELD_LABEL_MAP[documentName].short} {getDocumentStatusText(documentInfo.status)}
            </p>
          </div>
        </div>

        {/* Edit Button */}
        <div className="hidden sm:flex justify-center items-center text-gray-500 hover:text-greenDK">
          <label className="cursor-pointer" htmlFor={documentName}>
            <PencilSquareIcon className="w-7" />
          </label>
          <input
            style={{
              visibility: "hidden",
              position: "absolute",
            }}
            type="file"
            accept="image/*, application/pdf"
            id={documentName}
            onChange={handleDocumentUpload}
          />
        </div>

        {/* Delete Button */}
        <button
          className="hidden sm:flex justify-center items-center text-gray-500 hover:text-greenDK"
          onClick={() => handleDocumentDelete()}
        >
          <TrashIcon className="w-7" />
        </button>

        <div className="flex gap-5 sm:hidden">
          <div className="justify-center items-center text-gray-500 hover:text-greenDK">
            <label className="cursor-pointer" htmlFor={documentName}>
              <PencilSquareIcon className="w-7" />
            </label>
            <input
              style={{
                visibility: "hidden",
                position: "absolute",
              }}
              type="file"
              accept="image/*, application/pdf"
              id={documentName}
              onChange={handleDocumentUpload}
            />
          </div>

          <button className="justify-center items-center text-gray-500 hover:text-greenDK" onClick={() => handleDocumentDelete()}>
            <TrashIcon className="w-7" />
          </button>
        </div>
      </div>
    );
  };

  if (!selectedProperty && !isSelectedPropertyLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full">
        <h2 className="text-2xl text-greenDK">Vous n'avez pas encore de bien enregistré</h2>
        <Link href="/user/owner/properties/add">
          <button className="mt-4 bg-greenDK text-white rounded-md p-2">Ajouter un bien</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="sm:mx-5 mt-5">
      {/* Document Update Modal */}
      <Modal
        showModal={showUpdatePropertyModal}
        setShowModal={setShowUpdatePropertyModal}
        className="w-1/2 flex flex-col gap-8 p-4 bg-white shadow-shadowDK border rounded-md"
      >
        <UpdatePropertyForm
          cancelCallback={() => setShowUpdatePropertyModal(false)}
          confirmCallback={async () => {
            await initialLoad();
            setShowUpdatePropertyModal(false);
          }}
        />
      </Modal>

      {isSelectedPropertyLoading ? (
        <Loader />
      ) : (
        <>
          {/* <div className="mb-6">
            <h2 className="text-3xl text-greenDK">{selectedProperty?.address}</h2>
            <h3 className="text-xl">
              {selectedProperty?.surface} m² - {selectedProperty?.price}€ / mois
            </h3>
          </div> */}

          <div className="flex flex-col gap-4 p-6 mb-8 shadow-shadowDK rounded-lg">
            <header className="text-greenDK">
              <h3 className="text-2xl">Images de la propriété</h3>
            </header>

            <div className="grid sm:grid-cols-5 gap-2">
              {selectedProperty.property_medias.map((media: PropertyMedia, index: number) => (
                <div key={`intervention_medias-${media.description}-${media.image_filepath}`} className="relative group">
                  <img src={getPropertyMediaSrc(media)} alt={media.image_filepath} className="w-full aspect-square" />
                  <div className="absolute top-0 left-0 opacity-0 w-full h-full flex justify-center items-center gap-4 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                    <button type="button" onClick={() => toggleLightboxOnSlide(index)}>
                      <MagnifyingGlassIcon className="w-7 text-white hover:text-greenDK" />
                    </button>
                    <button type="button" onClick={() => handleMediasDelete(media.image_filepath)}>
                      <TrashIcon className="w-7 text-white hover:text-greenDK" />
                    </button>
                  </div>
                </div>
              ))}

              <FsLightbox
                toggler={lightboxController.toggler}
                sources={[...selectedProperty.property_medias.map((media: PropertyMedia) => getPropertyMediaSrc(media))]}
                types={[...new Array(selectedProperty.property_medias.length).fill("image")]}
                slide={lightboxController.slide}
              />

              <div className="relative h-full w-full flex justify-center items-center text-gray-500 hover:text-greenDK border">
                <label
                  className="w-full h-full flex flex-col justify-center items-center gap-2 border p-2 text-center cursor-pointer"
                  htmlFor="type_update_input"
                >
                  <PlusIcon className="w-7" />
                  <span>Ajouter des medias</span>
                </label>
                <input
                  className="z-10 w-full h-full opacity-0 absolute top-0 left-0 cursor-pointer"
                  type="file"
                  accept="image/*, application/pdf"
                  id="update_input"
                  multiple
                  onChange={(e) => handleMediasUpload(e)}
                />
              </div>
            </div>
          </div>

          {/* Alert div if documents are missing or invalid */}
          {!propertyInfosStatus.documents && (
            <div className="border-l-8 border-orange-600 rounded-md shadow-shadowDK mb-8 p-4">
              <h2 className="text-md">
                Vos documents sont obligatoire pour la mise en lcoation et la gestion de votre bien. Nous ne precedrons pas a la
                mise en location sans ces documents
              </h2>
            </div>
          )}

          {/* Documents status */}
          <div className="mb-8">
            <_DocumentsStatuses />
          </div>

          {/* Tips div for documents updloads */}
          <div className="border-l-8 border-greenDK rounded-md shadow-shadowDK mb-8 p-4">
            <h2 className="text-lg text-greenDK mb-1">Ajout des documents</h2>
            <h3 className="text-md">
              La tailles des documents ne doit pas depasser <span className="text-greenDK">5 Mo</span>. pour Reducire la taille de
              vos documents, vous pouvez utilisez le service{" "}
              <a target="_blank" href="https://smallpdf.com/fr/compresser-pdf" className="text-greenDK underline">
                smallpdf
              </a>{" "}
              ou{" "}
              <a target="_blank" href="https://www.ilovepdf.com/fr/compresser_pdf" className="text-greenDK underline">
                ilovepdf
              </a>
              .
            </h3>
          </div>

          <div className="shadow-shadowDK rounded-md">
            <header className="hidden sm:grid grid-cols-[2fr_5fr_1fr_1fr] gap-8 p-4 bg-gray-100 border-b">
              <h3>Fichier</h3>
              <h3>Détails</h3>
              <h3 className="justify-self-center">Modifier</h3>
              <h3 className="justify-self-center">Supprimer</h3>
            </header>
            <div className="flex flex-col">
              {groupedDocumentsStatus.flatMap((group) => {
                return Object.entries(group.documents).map(([documentName, documentInfo]) => (
                  <_DocumentRow
                    key={`property-document-${documentName}-${documentInfo.status}`}
                    documentName={documentName}
                    documentInfo={documentInfo}
                  />
                ));
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export function PropertyFinances() {
  return (
    // <div className="overflow-x-auto">
    <div className="">
      <div className="flex bg-[#E9ECEF] border border-grayDK font-semibold p-4 text-sm">
        <p className="w-full">Date</p>
        <p className="w-full">Montant</p>
        <p className="w-full">Status</p>
        <p className="w-full">Type</p>
        <p className="w-full">Note</p>
      </div>
      <div className="w-full">
        <div className="flex gap-4 overflow-x-auto p-4 text-sm border-b">
          <p className="w-full">05/05/2023</p>
          <p className="w-full">1100€</p>
          <p className="w-full">Valide</p>
          <p className="w-full">Loyer</p>
          <p className="w-full">Loyer payé le 05/05/2023</p>
        </div>
      </div>
    </div>
  );
}

export function PropertyDocuments({ propertyId }: { propertyId?: string }) {
  return (
    <div className="shadow-shadowDK rounded-[8px]">
      <div className="p-5 border-b border-grayDK">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3">
          <p className="text-lg font-semibold">Documents de gestion</p>

          <Link href="#" className="text-greenDK flex items-center">
            <ChevronRightIcon className="h-7 w-7 shrink-0" aria-hidden="true" />
            <p className="underline">Voir les diagnostics et justificatifs liés au bien</p>
          </Link>
        </div>
        <div className="border border-grayDK">
          <div className="flex bg-[#E9ECEF] border-b border-grayDK font-semibold p-4 text-sm">
            <p className="w-full">Type de document </p>
            <p className="w-full">Date d'émission </p>
            <p className="w-full">Détails</p>
          </div>
          <div className="w-full">
            <div className="flex p-4 text-sm border-b">
              <p className="w-full">Mandat de gestion </p>
              <p className="w-full">Indisponible</p>
              <p className="w-full">Il n'y a pas de mandat actuellement disponible </p>
            </div>
          </div>
        </div>
      </div>
      <div className="p-5 border-b border-grayDK">
        <div className="flex items-center justify-between mb-3">
          <p className="text-lg font-semibold">Documents du logement</p>

          {/*
            <Link href="#" className="text-greenDK flex items-center">
              <ChevronRightIcon className="h-7 w-7 shrink-0" aria-hidden="true" />
              <p className="underline">Voir les diagnostics et justificatifs liés au bien</p>
            </Link>
          */}
        </div>
        <div className="border border-grayDK">
          <div className="flex bg-[#E9ECEF] border-b border-grayDK font-semibold p-4 text-sm">
            <p className="w-full">Type de document </p>
            <p className="w-full">Date d'émission </p>
            <p className="w-full">Détails</p>
          </div>
          <div className="w-full">
            <div className="flex p-4 text-sm border-b relative">
              <p className="w-full">Diagnostic de Performance Énergétique</p>
              <p className="w-full">25/04/2023</p>
              <p className="w-full">/</p>
              <button className="absolute bg-orangeDK py-2 px-4 text-white rounded-full bottom-2 sm:top-2 right-2 sm:right-7">
                Télécharger
              </button>
            </div>
          </div>
          <div className="w-full">
            <div className="flex p-4 text-sm border-b relative">
              <p className="w-full">État des Risques et Pollutions</p>
              <p className="w-full">Indisponible</p>
              <p className="w-full">Il n'y a pas de diagnostic actuellement disponible. </p>
            </div>
          </div>
          <div className="w-full">
            <div className="flex p-4 text-sm border-b relative">
              <p className="w-full">Attestation de la surface habitable réelle</p>
              <p className="w-full">Indisponible</p>
              <p className="w-full">Il n'y a pas de diagnostic actuellement disponible.</p>
            </div>
          </div>
          <div className="w-full">
            <div className="flex p-4 text-sm border-b relative">
              <p className="w-full">Diagnostic Amiante Parties Privatives</p>
              <p className="w-full">Indisponible</p>
              <p className="w-full">Il n'y a pas de diagnostic actuellement disponible.</p>
            </div>
          </div>
          <div className="w-full">
            <div className="flex p-4 text-sm border-b relative">
              <p className="w-full">Constat de Risque d’Exposition au Plomb</p>
              <p className="w-full">Indisponible</p>
              <p className="w-full">Il n'y a pas de diagnostic actuellement disponible.</p>
            </div>
          </div>
          <div className="w-full">
            <div className="flex p-4 text-sm border-b relative">
              <p className="w-full">État des installations intérieures d’électricité</p>
              <p className="w-full">Indisponible</p>
              <p className="w-full">Il n'y a pas de diagnostic actuellement disponible.</p>
            </div>
          </div>
          <div className="w-full">
            <div className="flex p-4 text-sm border-b relative">
              <p className="w-full">État des installations intérieures de gaz</p>
              <p className="w-full">Indisponible</p>
              <p className="w-full">Il n'y a pas de diagnostic actuellement disponible.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="p-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3">
          <p className="text-lg font-semibold">Documents de location</p>

          <Link href="#" className="text-greenDK flex items-center">
            <ChevronRightIcon className="h-7 w-7 shrink-0" aria-hidden="true" />
            <p className="underline">Voir les paiements</p>
          </Link>
        </div>
        <div className="border border-grayDK">
          <div className="flex bg-[#E9ECEF] border-b border-grayDK font-semibold p-4 text-sm">
            <p className="w-full">Type de document </p>
            <p className="w-full">Date d'émission </p>
            <p className="w-full">Détails</p>
          </div>
          <div className="w-full">
            <div className="flex p-4 text-sm border-b">
              <p className="w-full">Bail</p>
              <p className="w-full">Indisponible</p>
              <p className="w-full">Pas de bail disponible</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

PropertyDetails.getLayout = function getLayout(page: ReactElement) {
  return <OwnerBaseLayout>{page}</OwnerBaseLayout>;
};

export default PropertyDetails;
