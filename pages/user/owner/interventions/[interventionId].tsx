import { StatusCardInput, StatusCards } from "@/components/UI/StatusCard/StatusCard";
import {
  Intervention,
  deleteInterventionById,
  deleteInterventionFile,
  downloadInterventionFile,
  updateInterventionById,
  uploadInterventionFiles,
} from "@/services/InterventionService";
import { useInterventionsStore } from "@/stores/InterventionsStore";
import { IncidentTypes } from "@/types/database/IncidentTypes";
import { MediaWithDescription } from "@/types/database/MediaWithDescription";
import { getIncidentIconByType, trimInterventionRelations } from "@/utils/InterventionUtils";
import { DocumentStatus } from "@/utils/PropertiesDocumentsUtils";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/20/solid";
import { MagnifyingGlassIcon, PencilSquareIcon, PlusIcon, TrashIcon } from "@heroicons/react/24/outline";
import { useSession, useUser } from "@supabase/auth-helpers-react";
import { format } from "date-fns";
import type { NextPage } from "next";
import Link from "next/link";
import { useRouter } from "next/router";
import { ReactElement, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useTranslation } from "react-i18next";
import FsLightbox from "fslightbox-react";
import { Loader } from "@/components/UI/Loader/Loader";
import { NextPageWithLayout } from "@/pages/_app";
import OwnerBaseLayout from "@/components/UI/OwnerBaseLayout";

const INITIAL_STATUSES: StatusCardInput[] = [
  {
    title: "Demande",
    statuses: [
      {
        label: "Declaration de l'incident",
        status: null,
      },
      {
        label: "Traitement par votre gestionnaire",
        status: null,
      },
    ],
  },
  {
    title: "Devis",
    statuses: [
      {
        label: "Redaction du devis",
        status: null,
      },
      {
        label: "Traitement par votre gestionnaire",
        status: null,
      },
    ],
  },
  {
    title: "Intervention",
    statuses: [
      {
        label: "Planification de l'intervention",
        status: null,
      },
      {
        label: "Realisation de l'intervention",
        status: null,
      },
    ],
  },
  {
    title: "Facturation",
    statuses: [
      {
        label: "Redaction de la facture",
        status: null,
      },
      {
        label: "Validation proprietaire",
        status: null,
      },
    ],
  },
];

const InterventionDetailsPage: NextPageWithLayout = () => {
  const user = useUser();

  const router = useRouter();
  const { t } = useTranslation();

  const { interventionId } = router.query;
  const [selectedIntervention, fetchUserInterventionById, isSelectedInterventionLoading] = useInterventionsStore((state) => [
    state.selectedIntervention,
    state.fetchUserInterventionById,
    state.isSelectedInterventionLoading,
  ]);

  const [statuses, setStatuses] = useState<StatusCardInput[]>([...INITIAL_STATUSES]);
  const [quotationFileSrc, setQuotationFileSrc] = useState<string | null>(null);
  const [interventionBillSrc, setInterventionBillSrc] = useState<string | null>(null);
  const [interventionMediaSrcMap, setInterventionMediaSrcMap] = useState<{ [filepath: string]: string }>({});
  const [showUpdateInterventionCause, setShowUpdateInterventionCause] = useState(false);
  const [tmpInterventionCause, setTmpInterventionCause] = useState<string>("");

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
    if (!interventionId || !user?.id) {
      return;
    }

    fetchUserInterventionById({ userId: user?.id, interventionId: Number(interventionId) });
  }, [user?.id, interventionId]);

  useEffect(() => {
    if (!selectedIntervention) {
      return;
    }

    const _statuses: StatusCardInput[] = [
      {
        title: "Demande",
        statuses: [
          {
            label: "Declaration de l'incident",
            status: DocumentStatus.APPROVED,
          },
          {
            label: "Traitement par votre gestionnaire",
            status: getDocumentStatusByFieldState(selectedIntervention.review_status, { isNullPending: true }),
          },
        ],
      },
      {
        title: "Devis",
        statuses: [
          {
            label: "Redaction du devis",
            status: getDocumentStatusByFieldState(selectedIntervention.quotation_status, {
              isNullPending: selectedIntervention.review_status,
            }),
          },
          {
            label: "Validation par le proprietaire",
            status: getDocumentStatusByFieldState(selectedIntervention.quotation_owner_validation, {
              isNullPending: selectedIntervention.quotation_status,
            }),
          },
        ],
      },
      {
        title: "Intervention",
        statuses: [
          {
            label: "Planification de l'intervention",
            status: getDocumentStatusByFieldState(selectedIntervention.intervention_datetime !== null ? true : null, {
              isNullPending: selectedIntervention.quotation_owner_validation,
            }),
          },
          {
            label: "Realisation de l'intervention",
            status: getDocumentStatusByFieldState(selectedIntervention.intervention_status, {
              isNullPending: selectedIntervention.intervention_datetime !== null,
            }),
          },
        ],
      },
      {
        title: "Facturation",
        statuses: [
          {
            label: "Redaction de la facture",
            status: getDocumentStatusByFieldState(selectedIntervention.intervention_bill_status, {
              isNullPending: selectedIntervention.intervention_status,
            }),
          },
          {
            label: "Validation proprietaire",
            status: getDocumentStatusByFieldState(selectedIntervention.intervention_bill_owner_validation, {
              isNullPending: selectedIntervention.intervention_bill_status,
            }),
          },
        ],
      },
    ];

    // Fixed files fetching
    if (selectedIntervention.quotation_path) {
      fetchQuotationFileSrc();
    }

    if (selectedIntervention.intervention_bill_path) {
      fetchInterventionBillFileSrc();
    }

    if (selectedIntervention.intervention_medias && selectedIntervention.intervention_medias.length > 0) {
      fetchInterventionMediasFileSrc();
    }
    // Dynamic files fetching

    setStatuses(_statuses);
  }, [selectedIntervention]);

  function _IconByIncidentType(props: { incidentType: IncidentTypes; classNames?: string }) {
    const _Icon = getIncidentIconByType({ incidentType: props.incidentType });
    return <_Icon className={props.classNames} />;
  }

  function getDocumentStatusByFieldState(
    fieldState: boolean | null,
    options: { isNullPending?: boolean; isNullRejected?: boolean } = { isNullPending: false, isNullRejected: false }
  ) {
    if (fieldState === null) {
      if (options.isNullPending) {
        return DocumentStatus.PENDING;
      } else if (options.isNullRejected) {
        return DocumentStatus.REJECTED;
      } else {
        return null;
      }
    }

    return fieldState ? DocumentStatus.APPROVED : DocumentStatus.REJECTED;
  }

  function isQuotationNeedValidation() {
    return selectedIntervention.quotation_path && selectedIntervention.quotation_owner_validation === null;
  }

  function isBillNeedValidation() {
    return (
      // selectedIntervention.quotation_path &&
      // selectedIntervention.quotation_owner_validation &&
      // selectedIntervention.intervention_datetime &&
      // selectedIntervention.intervention_status &&
      selectedIntervention.intervention_bill_status && selectedIntervention.intervention_bill_owner_validation === null
    );
  }

  async function fetchQuotationFileSrc() {
    const quotationFileSrc = await getInterventionFileSrc(selectedIntervention.quotation_path);
    setQuotationFileSrc(quotationFileSrc);
  }

  async function fetchInterventionBillFileSrc() {
    const interventionBillFileSrc = await getInterventionFileSrc(selectedIntervention.intervention_bill_path);
    setInterventionBillSrc(interventionBillFileSrc);
  }

  async function fetchInterventionMediasFileSrc() {
    const interventionMediaSrcByFilePath = await Promise.all([
      ...selectedIntervention.intervention_medias.map(async (media: MediaWithDescription) => {
        const mediaFileSrc = await getInterventionFileSrc(media.filepath);
        return {
          filepath: media.filepath,
          src: mediaFileSrc,
        };
      }),
    ]);

    const interventionMediaSrcMap = interventionMediaSrcByFilePath.reduce((acc, curr) => {
      return {
        ...acc,
        [curr.filepath]: curr.src,
      };
    }, {} as { [filepath: string]: string });

    setInterventionMediaSrcMap(interventionMediaSrcMap);
  }

  async function getInterventionFileSrc(filepath: string) {
    const blob = await downloadInterventionFile(filepath).catch(() => new Blob());
    const file = new Blob([blob], { type: "application/pdf" });
    const fileURL = URL.createObjectURL(file);

    return fileURL;
  }

  async function updateQuotationOwnerValidation(quotationOwnerValidation: boolean) {
    try {
      const _trimmedSelectedIntervention: Intervention["Update"] = {
        ...trimInterventionRelations(selectedIntervention),
        quotation_owner_validation: quotationOwnerValidation,
      };

      const updatedIntervention = await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      if (updatedIntervention) {
        fetchUserInterventionById({ userId: user?.id, interventionId: Number(interventionId) });
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function updateInterventionBillOwnerValidation(interventionBillOwnerValidation: boolean) {
    try {
      const _trimmedSelectedIntervention: Intervention["Update"] = {
        ...trimInterventionRelations(selectedIntervention),
        intervention_bill_owner_validation: interventionBillOwnerValidation,
      };

      await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      fetchUserInterventionById({ userId: user?.id, interventionId: Number(interventionId) });
    } catch (error) {
      console.error(error);
    }
  }

  async function handleMediasUpload(e: React.ChangeEvent<HTMLInputElement>) {
    // // console.log(e.target.files);
    if (!e.target.files) {
      return;
    }

    const files: File[] = Array.from(e.target.files);
    // // console.log({ handleMediasUploa: files });

    // Upload files before insert new property
    const _newPropertyMedias: MediaWithDescription[] = await Promise.all(
      files.map(async (file, i) => {
        // catch error and output only uploaded files
        try {
          const uploadedFilePath = await uploadInterventionFiles(String(selectedIntervention.intervention_id), file, file.name);

          const _propertyMedia: MediaWithDescription = {
            filepath: uploadedFilePath,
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
      const _trimmedSelectedIntervention: Intervention["Update"] = {
        ...trimInterventionRelations(selectedIntervention),
        intervention_medias: [...selectedIntervention.intervention_medias, ..._newPropertyMedias],
      };

      await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      fetchUserInterventionById({ userId: user?.id, interventionId: Number(interventionId) });
    } catch (error) {
      console.error("handleMediasUpload error: ", error);
    }
  }

  async function handleMediasDelete(filepath: string) {
    try {
      const _toDeleteInterventionMedia = selectedIntervention.intervention_medias.find(
        (media: MediaWithDescription) => media.filepath === filepath
      ) as MediaWithDescription;

      // // console.log({ _toDeleteInterventionMedia });

      if (!_toDeleteInterventionMedia) {
        return console.warn("No property media found");
      }

      await deleteInterventionFile(_toDeleteInterventionMedia.filepath);

      const _trimmedSelectedIntervention: Intervention["Update"] = {
        ...trimInterventionRelations(selectedIntervention),
        intervention_medias: selectedIntervention.intervention_medias.filter(
          (media: MediaWithDescription) => media.filepath !== filepath
        ),
      };

      await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      fetchUserInterventionById({ userId: user?.id, interventionId: Number(interventionId) });
    } catch (error) {
      console.error("handleMediasDelete error: ", error);
    }
  }

  async function handleUpdateInterventionCause() {
    try {
      const _trimmedSelectedIntervention: Intervention["Update"] = {
        ...trimInterventionRelations(selectedIntervention),
        cause: tmpInterventionCause,
      };

      await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      toast.success("Description de l'intervention mise à jour");

      fetchUserInterventionById({ userId: user?.id, interventionId: Number(interventionId) });
      setShowUpdateInterventionCause(false);
    } catch (error) {
      toast.error("Erreur lors de la mise à jour de la description de l'intervention");
      console.error("handleUpdateInterventionCause error: ", error);
    }
  }

  async function handleDeleteIntervention() {
    try {
      // delete all interventions medias
      await Promise.all(
        selectedIntervention.intervention_medias.map(async (media: MediaWithDescription) => {
          await deleteInterventionFile(media.filepath);
        })
      );

      await deleteInterventionById({ interventionId: selectedIntervention.intervention_id });
      toast.success("Intervention supprimée");
      router.push("/user/owner/interventions");
    } catch (error) {
      toast.error("Erreur lors de la suppression de l'intervention");
      console.error("handleDeleteIntervention error: ", error);
    }
  }

  if (isSelectedInterventionLoading) {
    return <Loader />;
  }

  return selectedIntervention ? (
    <div className="flex flex-col justify-center p-4">
      <header className="flex justify-between items-center mb-8">
        <h2 className="text-4xl">Détails de l'intervention</h2>

        <div>
          <button className="flex justify-center items-center gap-1 hover:text-greenDK">
            <p>(Manager only)</p>
            <TrashIcon className="w-8 h-8 text-redDK" onClick={handleDeleteIntervention} />
          </button>
        </div>
      </header>

      <Link href="/user/owner/interventions" className="flex items-center text-grayDK hover:text-greenDK -translate-x-1 mb-6">
        <ChevronLeftIcon className="w-6" />
        <p className="underline">Retour aux interventions</p>
      </Link>

      <div className="flex flex-col gap-3 mb-8">
        <div className="sm:flex items-center gap-2 text-xl sm:text-3xl text-greenDK">
          <p>{selectedIntervention.properties.address}</p>
          <span className="hidden sm:block">•</span>
          <div className="flex items-center gap-2">
            <p>{selectedIntervention.properties.surface}m² </p>
            <span className="w-3 h-[3px] bg-greenDK rounded" /> {selectedIntervention.properties.price}€
          </div>
        </div>
        <div className="sm:flex items-center gap-2 text-xl">
          <div className="flex items-center gap-2">
            <_IconByIncidentType incidentType={selectedIntervention.intervention_type as IncidentTypes} classNames="h-8" />
            <p className="text-2xl">{t(selectedIntervention.intervention_type)}</p>
          </div>
          <span className="w-3 h-[3px] bg-greenDK rounded"></span>
          <p className="translate-y-[1px]">
            Déclarer le <span>{format(new Date(selectedIntervention.created_at), "dd/MM/yyyy 'à' HH:mm")}</span>
          </p>
        </div>
      </div>

      {/* intervention description */}
      <div className="p-4 rounded-md shadow-shadowDK mb-8 flex flex-col gap-2">
        <header className="flex justify-between">
          <h3 className="text-xl mb-2">Description de l'intervention</h3>
          <button onClick={() => setShowUpdateInterventionCause((curr) => !curr)}>
            <PencilSquareIcon className="w-7 text-grayDK hover:text-greenDK" />
          </button>
        </header>

        {!showUpdateInterventionCause ? (
          <div className="">
            {selectedIntervention.cause.split("\n").map((line, i) => (
              <p key={i} className="text-gray-500">
                {line}
              </p>
            ))}
          </div>
        ) : (
          <div className="w-full flex flex-col gap-4">
            <textarea
              className="w-full"
              name="intervention_cause_update"
              id="intervention_cause_update"
              rows={selectedIntervention.cause.split("\n").length}
              value={tmpInterventionCause || selectedIntervention.cause}
              onChange={(e) => setTmpInterventionCause(e.target.value)}
            />

            <footer className="w-full flex justify-end">
              <div className="flex gap-4">
                <button
                  className="w-full bg-grayDK text-white rounded-md py-2 px-10"
                  onClick={() => {
                    setShowUpdateInterventionCause(false);
                    setTmpInterventionCause(selectedIntervention.cause);
                  }}
                >
                  Annuler
                </button>
                <button
                  className="w-full bg-greenDK text-white rounded-md py-2 px-10"
                  onClick={() => handleUpdateInterventionCause()}
                >
                  Valider
                </button>
              </div>
            </footer>
          </div>
        )}
      </div>

      <div className="mb-8">
        <StatusCards statuses={statuses} />
      </div>

      {isQuotationNeedValidation() && (
        <div className="flex flex-col justify-start items-center text-center gap-6 shadow-shadowDK rounded-lg p-4 border-l-4 border-red-500 mb-8">
          <header>
            <h3 className="text-2xl text-red-500">Ce devis requiert votre approbation</h3>
            <p className="">Si vous le validez, une intervention sera réalisée dans les plus brefs délais par nos préstataires</p>
          </header>

          <div className="flex flex-col items-center gap-4">
            <div>
              <embed src={quotationFileSrc} className="w-56" />
            </div>
            <div className="flex items-center text-greenDK cursor-pointer">
              <ChevronRightIcon className="w-6" />
              <span className="underline">Voir le devis</span>
            </div>
          </div>

          <footer className="flex gap-4">
            <button
              className="px-10 py-2 bg-greenDK rounded-full text-white"
              onClick={() => updateQuotationOwnerValidation(true)}
            >
              Valider le devis
            </button>
            <button
              className="px-10 py-2 bg-red-500 rounded-full text-white"
              onClick={() => updateQuotationOwnerValidation(false)}
            >
              Refuser le devis
            </button>
          </footer>
        </div>
      )}

      <div>
        {isBillNeedValidation() && (
          <div className="flex flex-col justify-start items-center text-center gap-6 shadow-shadowDK rounded-lg p-4 border-l-4 border-red-500 mb-8">
            <header>
              <h3 className="text-2xl text-red-500">Cette facture requiert votre approbation</h3>
              <p className="">Si vous la validez, un paiement sera attendu dans les plus brefs délais.</p>
            </header>

            <div className="flex flex-col items-center gap-4">
              <div>
                <embed src={interventionBillSrc} className="w-56" />
              </div>
              <div className="flex items-center text-greenDK cursor-pointer">
                <ChevronRightIcon className="w-6" />
                <span className="underline">Voir la facture</span>
              </div>
            </div>

            <footer className="flex gap-4">
              <button
                className="px-10 py-2 bg-greenDK rounded-full text-white"
                onClick={() => updateInterventionBillOwnerValidation(true)}
              >
                Valider la facture
              </button>
              <button
                className="px-10 py-2 bg-red-500 rounded-full text-white"
                onClick={() => updateInterventionBillOwnerValidation(false)}
              >
                Refuser la facture
              </button>
            </footer>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-4 p-6 shadow-shadowDK rounded-lg">
        <header className="text-greenDK">
          <h3 className="text-2xl">Visuels de l'incidents</h3>
        </header>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {selectedIntervention.intervention_medias.map((media: MediaWithDescription, index: number) => (
            <div key={`intervention_medias-${media.description}-${media.filepath}`} className="relative group">
              <img src={interventionMediaSrcMap[media.filepath]} alt={media.filepath} className="w-full max-h-52 aspect-square" />
              <div className="absolute top-0 left-0 opacity-0 w-full h-full flex justify-center items-center gap-4 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                <button type="button" onClick={() => toggleLightboxOnSlide(index)}>
                  <MagnifyingGlassIcon className="w-7 text-white hover:text-greenDK" />
                </button>
                <button type="button" onClick={() => handleMediasDelete(media.filepath)}>
                  <TrashIcon className="w-7 text-white hover:text-greenDK" />
                </button>
              </div>
            </div>
          ))}

          <FsLightbox
            toggler={lightboxController.toggler}
            sources={[
              ...selectedIntervention.intervention_medias.map(
                (media: MediaWithDescription) => interventionMediaSrcMap[media.filepath]
              ),
            ]}
            types={[...new Array(selectedIntervention.intervention_medias.length).fill("image")]}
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
    </div>
  ) : (
    <div>{t("Loading intervention...")}</div>
  );
};

InterventionDetailsPage.getLayout = function getLayout(page: ReactElement) {
  return <OwnerBaseLayout>{page}</OwnerBaseLayout>;
};

export default InterventionDetailsPage;
