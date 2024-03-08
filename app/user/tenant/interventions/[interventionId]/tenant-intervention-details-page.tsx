'use client';

import {
  StatusCardInput,
  StatusCards,
} from '@/components/ui/custom/status-card';
import {
  Intervention,
  deleteInterventionById,
  deleteInterventionFile,
  deleteRealisationFile,
  downloadBillFile,
  downloadInterventionFile,
  downloadQuotationFile,
  downloadRealisationFile,
  getInterventionPaymentById,
  updateInterventionById,
  uploadInterventionFiles,
  uploadRealisationMediasFiles,
} from '@/services/client/intervention-service';
import { useInterventionsStore } from '@/stores/InterventionsStore';
import { IncidentTypes } from '@/types/database/IncidentTypes';
import { MediaWithDescription } from '@/types/database/MediaWithDescription';
import {
  getIncidentIconByType,
  trimInterventionRelations,
} from '@/lib/InterventionUtils';
import { DocumentStatus } from '@/lib/PropertiesDocumentsUtils';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/20/solid';
import {
  MagnifyingGlassIcon,
  PencilSquareIcon,
  PlusIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { format, set } from 'date-fns';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import FsLightbox from 'fslightbox-react';
import { Loader } from '@/components/ui/custom/loader/loader';
import {
  formatDate,
  formatDateTimeFromDbToInput,
  fromIncidentTypeToText,
  isPdf,
} from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { classNames } from '@/lib/classNames';
import { useToast } from '@/components/ui/use-toast';
import { Payments } from '@/services/client/payments-service';
import { addBlurredDataUrls } from '@/lib/getBase64';

const INITIAL_STATUSES: StatusCardInput[] = [
  {
    title: 'Demande',
    statuses: [
      {
        label: "Declaration de l'incident",
        status: null,
      },
      {
        label: 'Traitement par votre gestionnaire',
        status: null,
      },
    ],
  },
  // {
  //   title: "Devis",
  //   statuses: [
  //     {
  //       label: "Redaction du devis",
  //       status: null,
  //     },
  //     {
  //       label: "Traitement par votre gestionnaire",
  //       status: null,
  //     },
  //   ],
  // },
  {
    title: 'Intervention',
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
  // {
  //   title: "Facturation",
  //   statuses: [
  //     {
  //       label: "Redaction de la facture",
  //       status: null,
  //     },
  //     {
  //       label: "Validation proprietaire",
  //       status: null,
  //     },
  //   ],
  // },
];

export const TenantInterventionDetailsPage = ({
  interventionId,
  session,
  intervention,
}) => {
  const router = useRouter();
  const { t } = useTranslation();
  const { toast } = useToast();

  const [
    selectedIntervention,
    fetchUserInterventionById,
    isSelectedInterventionLoading,
  ] = useInterventionsStore((state) => [
    state.selectedIntervention,
    state.fetchUserInterventionById,
    state.isSelectedInterventionLoading,
  ]);

  const [statuses, setStatuses] = useState<StatusCardInput[]>([
    ...INITIAL_STATUSES,
  ]);
  const [quotationFileSrc, setQuotationFileSrc] = useState<string | null>(null);
  const [interventionBillSrc, setInterventionBillSrc] = useState<string | null>(
    null,
  );
  const [interventionMediaSrcMap, setInterventionMediaSrcMap] = useState({});
  const [quotationSrcMap, setQuotationSrcMap] = useState({});
  const [realisationMediaSrcMap, setRealisationMediaSrcMap] = useState({});
  const [billSrcMap, setBillSrcMap] = useState('');
  const [showUpdateInterventionCause, setShowUpdateInterventionCause] =
    useState(false);
  const [tmpInterventionCause, setTmpInterventionCause] = useState<string>('');
  const [showRejectDocumentModal, setShowRejectDocumentModal] = useState(false);
  const [reason, setReason] = useState(intervention?.reject_bill_reason || '');
  // const [interventionPayment, setInterventionPayment] = useState<Payments["Row"] | null>(null);
  const [interventionPayment, setInterventionPayment] = useState(null);
  const [interventionDate, setInterventionDate] = useState<string>(
    intervention?.intervention_datetime || '',
  );
  const [openRealisationMediaDialog, setOpenRealisationMediaDialog] =
    useState(null);

  // Lightbox Image Viewer controller
  const [lightboxController, setLightboxController] = useState({
    toggler: false,
    slide: 1,
  });
  const [billLightboxController, setBillLightboxController] = useState({
    toggler: false,
    slide: 1,
  });
  const [realisationLightboxController, setRealisationLightboxController] =
    useState({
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
    if (!interventionId || !session?.user?.id) {
      return;
    }

    fetchUserInterventionById({
      userId: session?.user?.id,
      interventionId: Number(interventionId),
    });
  }, [session?.user?.id, interventionId]);

  useEffect(() => {
    if (!intervention) {
      return;
    }

    const _statuses: StatusCardInput[] = [
      {
        title: 'Demande',
        statuses: [
          {
            label: "Declaration de l'incident",
            status: DocumentStatus.APPROVED,
          },
          {
            label: 'Traitement par votre gestionnaire',
            status: getDocumentStatusByFieldState(intervention.review_status, {
              isNullPending: true,
            }),
          },
        ],
      },
      // {
      //   title: "Devis",
      //   statuses: [
      //     {
      //       label: "Redaction du devis",
      //       status: getDocumentStatusByFieldState(intervention.quotation_status, {
      //         isNullPending: intervention.review_status,
      //       }),
      //     },
      //     {
      //       label: "Validation par le proprietaire",
      //       status: getDocumentStatusByFieldState(intervention.quotation_owner_validation, {
      //         isNullPending: intervention.quotation_status,
      //       }),
      //     },
      //   ],
      // },
      {
        title: 'Intervention',
        statuses: [
          {
            label: "Planification de l'intervention",
            status: getDocumentStatusByFieldState(
              intervention.intervention_datetime !== null ? true : null,
              {
                isNullPending: intervention.quotation_owner_validation,
              },
            ),
          },
          {
            label: "Realisation de l'intervention",
            status: getDocumentStatusByFieldState(
              intervention.intervention_status,
              {
                isNullPending: intervention.intervention_datetime !== null,
              },
            ),
          },
        ],
      },
      // {
      //   title: "Facturation",
      //   statuses: [
      //     {
      //       label: "Redaction de la facture",
      //       status: getDocumentStatusByFieldState(intervention.intervention_bill_status, {
      //         isNullPending: intervention.intervention_status,
      //       }),
      //     },
      //     {
      //       label: "Validation proprietaire",
      //       status: getDocumentStatusByFieldState(intervention.intervention_bill_owner_validation, {
      //         isNullPending: intervention.intervention_bill_status,
      //       }),
      //     },
      //   ],
      // },
    ];

    // Fixed files fetching
    if (intervention.quotation_path) {
      fetchQuotationFileSrc();
    }

    if (intervention.intervention_bill_path) {
      fetchInterventionBillFileSrc();
    }

    if (
      intervention.intervention_medias &&
      intervention.intervention_medias.length > 0
    ) {
      fetchInterventionMediasFileSrc();
    }

    if (intervention.quotations && intervention.quotations.length > 0) {
      fetchQuotationsFileSrc();
    }

    if (
      intervention.realisation_medias &&
      intervention.realisation_medias.length > 0
    ) {
      fetchRealisationMediasFileSrc();
    }

    if (intervention.intervention_bill_path) {
      fetchBillFileSrc();
    }
    // Dynamic files fetching

    setStatuses(_statuses);
  }, [intervention]);

  useEffect(() => {
    if (!selectedIntervention?.payment_id) {
      return;
    }

    async function fetchPayment() {
      const _payment = await getInterventionPaymentById({
        paymentId: selectedIntervention?.payment_id,
      });

      console.log('fetchPayment -> _payment', _payment);

      if (_payment) {
        setInterventionPayment(_payment);
      }
    }
    fetchPayment();
  }, [selectedIntervention?.payment_id]);

  function _IconByIncidentType(props: {
    incidentType: IncidentTypes;
    classNames?: string;
  }) {
    const _Icon = getIncidentIconByType({ incidentType: props.incidentType });
    return <_Icon className={props.classNames} />;
  }

  function getDocumentStatusByFieldState(
    fieldState: boolean | null,
    options: { isNullPending?: boolean | null; isNullRejected?: boolean } = {
      isNullPending: false,
      isNullRejected: false,
    },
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

  function isQuotationComingSoon() {
    return intervention.review_status && intervention.quotation_status === null;
  }

  function isQuotationNeedValidation() {
    return (
      intervention.quotation_path &&
      intervention.quotation_owner_validation === null
    );
  }

  function isInterventionComingSoon() {
    return (
      intervention.review_status &&
      intervention.quotation_status &&
      intervention.quotation_owner_validation &&
      intervention.intervention_datetime === null
    );
  }

  function isInterventionNeedValidation() {
    return (
      intervention.quotations &&
      intervention.quotation_owner_validation &&
      intervention.intervention_datetime &&
      intervention.intervention_status === null
    );
  }

  async function fetchQuotationFileSrc() {
    const quotationFileSrc = await getInterventionFileSrc(
      intervention.quotation_path,
    );

    // temp-error-type-fix?
    if (!quotationFileSrc) return;
    setQuotationFileSrc(quotationFileSrc);
  }

  async function fetchInterventionBillFileSrc() {
    const interventionBillFileSrc = await getInterventionFileSrc(
      intervention.intervention_bill_path,
    );

    // temp-error-type-fix?
    if (!interventionBillFileSrc) return;
    setInterventionBillSrc(interventionBillFileSrc);
  }

  async function fetchInterventionMediasFileSrc() {
    if (!intervention.intervention_medias) {
      return;
    }

    const interventionMediaSrcByFilePath = await Promise.all([
      ...intervention.intervention_medias.map(
        async (media: MediaWithDescription) => {
          const mediaFileSrc = await getInterventionFileSrc(media.filepath);
          return {
            filepath: media.filepath,
            src: mediaFileSrc,
          };
        },
      ),
    ]);

    console.log(
      'fetchInterventionMediasFileSrc -> interventionMediaSrcByFilePath',
      interventionMediaSrcByFilePath,
    );

    const interventionMediaSrcMap = interventionMediaSrcByFilePath.reduce(
      (acc, curr) => {
        // temp-error-type-fix?
        if (!curr.filepath) return;

        return {
          ...acc,
          [curr.filepath]: curr.src,
        };
      },
      {} as { [filepath: string]: string },
    );

    console.log(
      'fetchInterventionMediasFileSrc -> interventionMediaSrcMap',
      interventionMediaSrcMap,
    );

    // temp-error-type-fix?
    if (!interventionMediaSrcMap) {
      return;
    }
    setInterventionMediaSrcMap(interventionMediaSrcMap);
  }

  async function fetchRealisationMediasFileSrc() {
    if (!intervention.realisation_medias) {
      return;
    }

    const realisationSrcByFilePath = await Promise.all([
      ...intervention.realisation_medias.map(async (media) => {
        const realisationFileSrc = await getRealisationFileSrc(media.filepath);
        return {
          filepath: media.filepath,
          src: realisationFileSrc,
        };
      }),
    ]);

    const realisationSrcMap = realisationSrcByFilePath.reduce(
      (acc, curr) => {
        if (!curr.filepath) return;

        return {
          ...acc,
          [curr.filepath]: curr.src,
        };
      },
      {} as { [filepath: string]: string },
    );

    if (!realisationSrcMap) {
      return;
    }
    setRealisationMediaSrcMap(realisationSrcMap);
  }

  async function fetchBillFileSrc() {
    if (!intervention.intervention_bill_path) {
      return;
    }

    // console.log("fetchBillFileSrc -> selectedIntervention.intervention_bill_path", selectedIntervention.intervention_bill_path);

    const billFileSrc = await getBillFileSrc(
      intervention.intervention_bill_path,
    );

    // console.log("fetchBillFileSrc -> billFileSrc", billFileSrinterventionc);

    if (!billFileSrc) return;
    setBillSrcMap(billFileSrc);
  }

  async function fetchQuotationsFileSrc() {
    if (!intervention.quotations) {
      return;
    }

    const quotationSrcByFilePath = await Promise.all([
      ...intervention.quotations.map(async (quotation) => {
        const quotationFileSrc = await getQuotationFileSrc(quotation.filepath);
        return {
          filepath: quotation.filepath,
          src: quotationFileSrc,
        };
      }),
    ]);

    const quotationSrcMap = quotationSrcByFilePath.reduce(
      (acc, curr) => {
        // temp-error-type-fix?
        if (!curr.filepath) return;

        return {
          ...acc,
          [curr.filepath]: curr.src,
        };
      },
      {} as { [filepath: string]: string },
    );

    // temp-error-type-fix?
    if (!quotationSrcMap) {
      return;
    }
    setQuotationSrcMap(quotationSrcMap);
  }

  // async function getInterventionFileSrc(filepath: string | null) {
  async function getInterventionFileSrc(filepath) {
    const blob = await downloadInterventionFile(filepath).catch(
      () => new Blob(),
    );

    // temp-error-type-fix?
    if (!blob) return;
    const file = new Blob([blob], { type: 'application/pdf' });
    const fileURL = URL.createObjectURL(file);

    return fileURL;
  }

  async function getQuotationFileSrc(filepath) {
    const blob = await downloadQuotationFile(filepath).catch(() => new Blob());

    // temp-error-type-fix?
    if (!blob) return;
    const file = new Blob([blob], { type: 'application/pdf' });
    const fileURL = URL.createObjectURL(file);

    return fileURL;
  }

  async function getRealisationFileSrc(filepath) {
    const blob = await downloadRealisationFile(filepath).catch(
      () => new Blob(),
    );

    // temp-error-type-fix?
    if (!blob) return;
    const file = new Blob([blob], { type: 'application/pdf' });
    const fileURL = URL.createObjectURL(file);

    return fileURL;
  }

  async function getBillFileSrc(filepath) {
    const blob = await downloadBillFile(filepath).catch(() => new Blob());

    // temp-error-type-fix?
    if (!blob) return;
    const file = new Blob([blob], { type: 'application/pdf' });
    const fileURL = URL.createObjectURL(file);

    return fileURL;
  }

  async function updateQuotationOwnerValidation(
    quotationOwnerValidation: boolean,
    filepath: string,
  ) {
    const updatedQuotations = intervention.quotations.map((quotation) =>
      quotation.filepath === filepath
        ? { ...quotation, status: true }
        : { ...quotation, status: false },
    );

    // console.log("updateQuotationOwnerValidation -> updatedQuotations", updatedQuotations);
    try {
      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(intervention),
        quotation_owner_validation: quotationOwnerValidation,
        quotations: updatedQuotations,
      };
      const updatedIntervention = await updateInterventionById({
        intervention_id: intervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });
      if (updatedIntervention) {
        fetchUserInterventionById({
          userId: session?.user?.id,
          interventionId: Number(interventionId),
        });
      }
    } catch (error) {
      console.error(error);
    }
  }

  async function updateInterventionBillOwnerValidation(
    interventionBillOwnerValidation: boolean,
  ) {
    try {
      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(intervention),
        intervention_bill_owner_validation: interventionBillOwnerValidation,
      };

      await updateInterventionById({
        intervention_id: intervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      fetchUserInterventionById({
        userId: session?.user?.id,
        interventionId: Number(interventionId),
      });

      router.refresh();

      toast({
        title: 'Facture validée',
        description: 'La facture a été validée avec succès',
      });
    } catch (error) {
      console.error(error);

      toast({
        title: 'Erreur',
        description:
          'Une erreur est survenue lors de la validation de la facture',
        variant: 'orange',
      });
    }
  }

  async function handleMediasUpload(e: React.ChangeEvent<HTMLInputElement>) {
    // // console.log(e.target.files);
    if (!e.target.files) {
      return;
    }

    const files: File[] = Array.from(e.target.files);

    // console.log("handleMediasUpload -> files: ", files);

    // Upload files before insert new property
    const _newPropertyMedias: (MediaWithDescription | null)[] =
      await Promise.all(
        files.map(async (file, i) => {
          // catch error and output only uploaded files
          try {
            const uploadedFilePath = await uploadInterventionFiles(
              String(intervention.intervention_id),
              file,
              file.name,
            );

            // console.log("handleMediasUpload -> uploadedFilePath: ", uploadedFilePath);

            const _propertyMedia: MediaWithDescription = {
              filepath: uploadedFilePath,
              description: null,
            };

            return _propertyMedia;
          } catch (error) {
            console.warn(`[${i}, ${file.name}] Image upload error: `, error);
            return null;
          }
        }),
      );

    // console.log("handleMediasUpload -> _newPropertyMedias: ", _newPropertyMedias);

    try {
      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(intervention),
        intervention_medias: [
          ...intervention.intervention_medias,
          ..._newPropertyMedias,
        ],
        // intervention_medias: [intervention.intervention_medias, ..._newPropertyMedias],
      };

      await updateInterventionById({
        intervention_id: intervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      fetchUserInterventionById({
        userId: session?.user?.id,
        interventionId: Number(interventionId),
      });

      router.refresh();
    } catch (error) {
      console.error('handleMediasUpload error: ', error);
    }
  }

  async function handleMediasDelete(filepath: string) {
    try {
      // temp-error-type-fix?
      if (!intervention?.intervention_medias) return;

      const _toDeleteInterventionMedia = intervention.intervention_medias.find(
        (media: MediaWithDescription) => media.filepath === filepath,
      ) as MediaWithDescription;

      // // console.log({ _toDeleteInterventionMedia });

      if (!_toDeleteInterventionMedia) {
        return console.warn('No property media found');
      }

      // temp-error-type-fix?
      if (!_toDeleteInterventionMedia.filepath) return;

      await deleteInterventionFile(_toDeleteInterventionMedia.filepath);

      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(intervention),
        intervention_medias: intervention.intervention_medias.filter(
          (media: MediaWithDescription) => media.filepath !== filepath,
        ),
      };

      await updateInterventionById({
        intervention_id: intervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      fetchUserInterventionById({
        userId: session?.user?.id,
        interventionId: Number(interventionId),
      });

      router.refresh();
    } catch (error) {
      console.error('handleMediasDelete error: ', error);
    }
  }

  async function handleUpdateInterventionCause() {
    try {
      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(intervention),
        cause: tmpInterventionCause,
      };

      await updateInterventionById({
        intervention_id: intervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      toast({
        title: "Description de l'intervention mise à jour",
        description:
          "La description de l'intervention a été mise à jour avec succès",
      });

      fetchUserInterventionById({
        userId: session?.user?.id,
        interventionId: Number(interventionId),
      });

      setShowUpdateInterventionCause(false);
      router.refresh();
    } catch (error) {
      toast({
        title: 'Erreur',
        description:
          "Une erreur est survenue lors de la mise à jour de la description de l'intervention",
        variant: 'orange',
      });
      console.error('handleUpdateInterventionCause error: ', error);
    }
  }

  async function handleAddInterventionDate() {
    // console.log("handleAddInterventionDate -> interventionDate", interventionDate);
    try {
      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(intervention),
        intervention_datetime: interventionDate,
      };
      await updateInterventionById({
        intervention_id: intervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });
      toast({
        title: "Date de l'intervention envoyée",
        description: "La date de l'intervention a été envoyée avec succès",
      });
      fetchUserInterventionById({
        userId: session?.user?.id,
        interventionId: Number(interventionId),
      });
    } catch (error) {
      toast({
        title: 'Erreur',
        description:
          "Une erreur est survenue lors de l'envoi de la date de l'intervention",
        variant: 'orange',
      });
      console.error('handleAddInterventionDate error: ', error);
    }
  }

  async function handleRealisationMediasUpload(
    e: React.ChangeEvent<HTMLInputElement>,
  ) {
    // console.log(e.target.files);
    if (!e.target.files) {
      return;
    }

    const files: File[] = Array.from(e.target.files);
    // console.log({ handleRealisationMediasUpload: files });

    // Upload files before updating intervention
    const _newRealisationMedias: (MediaWithDescription | null)[] =
      await Promise.all(
        files.map(async (file, i) => {
          // catch error and output only uploaded files
          try {
            const uploadedFilePath = await uploadRealisationMediasFiles(
              String(intervention.intervention_id),
              file,
              file.name,
            );

            const _realisationMedia: MediaWithDescription = {
              filepath: uploadedFilePath,
              description: null,
            };

            return _realisationMedia;
          } catch (error) {
            console.warn(`[${i}, ${file.name}] Image upload error: `, error);
            return null;
          }
        }),
      );

    try {
      let _realisationMedias = [];
      if (intervention.realisation_medias) {
        _realisationMedias = [
          ...intervention.realisation_medias,
          ..._newRealisationMedias,
        ];
      } else {
        _realisationMedias = [..._newRealisationMedias];
      }
      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(intervention),
        realisation_medias: [..._realisationMedias],
      };

      await updateInterventionById({
        intervention_id: intervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      fetchUserInterventionById({
        userId: session?.user?.id,
        interventionId: Number(interventionId),
      });

      router.refresh();
    } catch (error) {
      console.error('handleMediasUpload error: ', error);
    }
  }

  async function handleRealisationMediasDelete(filepath: string) {
    try {
      // temp-error-type-fix?
      if (!intervention?.realisation_medias) return;

      const _toDeleteRealisationMedia = intervention.realisation_medias.find(
        (realisation_media) => realisation_media.filepath === filepath,
      ) as MediaWithDescription;

      // console.log({ _toDeleteQuotation });

      if (!_toDeleteRealisationMedia) {
        return console.warn('No realisation media found');
      }

      // temp-error-type-fix?
      if (!_toDeleteRealisationMedia.filepath) return;

      await deleteRealisationFile(_toDeleteRealisationMedia.filepath);

      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(intervention),
        realisation_medias: intervention.realisation_medias.filter(
          (realisation_media) => realisation_media.filepath !== filepath,
        ),
      };

      await updateInterventionById({
        intervention_id: intervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      fetchUserInterventionById({
        userId: session?.user?.id,
        interventionId: Number(interventionId),
      });

      router.refresh();
    } catch (error) {
      console.error('handleRealisationMediasDelete error: ', error);
    }
  }

  async function validateInterventionRealisation() {
    try {
      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(intervention),
        intervention_status: true,
      };

      await updateInterventionById({
        intervention_id: intervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      toast({
        title: 'Intervention validée',
        description: "L'intervention a été validée avec succès",
      });

      fetchUserInterventionById({
        userId: session?.user?.id,
        interventionId: Number(interventionId),
      });

      router.refresh();
    } catch (error) {
      console.error(error);
    }
  }

  // if (isSelectedInterventionLoading) {
  //   return <Loader />;
  // }

  return intervention ? (
    <div className="flex flex-col justify-center p-4">
      <header className="mb-8 flex items-center justify-between">
        <h2 className="text-4xl">Détails de l'intervention</h2>
      </header>

      <Link
        href="/user/owner/interventions"
        className="text-grayDK hover:text-greenDK mb-6 flex -translate-x-1 items-center"
      >
        <ChevronLeftIcon className="w-6" />
        <p className="underline">Retour aux interventions</p>
      </Link>

      <div className="mb-8 flex flex-col gap-3">
        <div className="text-greenDK items-center gap-2 text-xl sm:flex sm:text-3xl">
          <p>{intervention.properties.address}</p>
          <span className="hidden sm:block">•</span>
          <div className="flex items-center gap-2">
            <p>{intervention.properties.surface}m² </p>
            <span className="bg-greenDK h-[3px] w-3 rounded" />{' '}
            {intervention.properties.rent}€
          </div>
        </div>
        <div className="items-center gap-2 text-xl sm:flex">
          <div className="flex items-center gap-2">
            <_IconByIncidentType
              incidentType={intervention.intervention_type as IncidentTypes}
              classNames="h-8"
            />
            {/* <p className="text-2xl">{t(intervention.intervention_type)}</p> */}
            <p className="text-2xl">
              {fromIncidentTypeToText(intervention.intervention_type)}
            </p>
          </div>
          <span className="bg-greenDK h-[3px] w-3 rounded"></span>

          {/* temp-error-type-fix? */}
          {intervention?.created_at && (
            <p className="translate-y-[1px]">
              Déclarer le{' '}
              <span>
                {format(
                  new Date(intervention?.created_at),
                  "dd/MM/yyyy 'à' HH:mm",
                )}
              </span>
            </p>
          )}
        </div>
      </div>

      {/* intervention description */}
      <div className="shadow-shadowDK mb-8 flex flex-col gap-2 rounded-md p-4">
        <header className="flex justify-between">
          <h3 className="mb-2 text-xl">Description de l'intervention</h3>
          <button
            onClick={() => setShowUpdateInterventionCause((curr) => !curr)}
          >
            <PencilSquareIcon className="text-grayDK hover:text-greenDK w-7" />
          </button>
        </header>

        {!showUpdateInterventionCause ? (
          <div className="">
            {intervention.cause.split('\n').map((line, i) => (
              <p key={i} className="text-gray-500">
                {line}
              </p>
            ))}
          </div>
        ) : (
          <div className="flex w-full flex-col gap-4">
            <textarea
              className="w-full"
              name="intervention_cause_update"
              id="intervention_cause_update"
              rows={intervention.cause.split('\n').length}
              value={tmpInterventionCause || intervention.cause}
              onChange={(e) => setTmpInterventionCause(e.target.value)}
            />

            <footer className="flex w-full justify-end">
              <div className="flex gap-4">
                <button
                  className="bg-grayDK w-full rounded-md px-10 py-2 text-white"
                  onClick={() => {
                    setShowUpdateInterventionCause(false);
                    setTmpInterventionCause(intervention.cause);
                  }}
                >
                  Annuler
                </button>
                <button
                  className="bg-greenDK w-full rounded-md px-10 py-2 text-white"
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

      {isQuotationComingSoon() && (
        <div className="border-greenDK shadow-shadowDK mb-8 flex flex-col items-center justify-start gap-6 rounded-lg border-l-4 p-4 text-center">
          <header>
            <h3 className="text-greenDK text-2xl">
              Le traitement de cette intervention est en cours
            </h3>
            {/* <p className="">Un devis vous sera bientôt transmis</p> */}
          </header>
        </div>
      )}

      {isQuotationNeedValidation() && (
        <div className="border-orangeDK shadow-shadowDK mb-8 flex flex-col justify-start gap-6 rounded-lg border-l-4 p-4 text-center">
          <header>
            <h3 className="text-orangeDK text-2xl">
              Veuillez valider l'un de ces devis
            </h3>
            <p className="">
              Après validation, une intervention sera réalisée dans les plus
              brefs délais par nos prestataires
            </p>
          </header>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {/* // temp-error-type-fix? */}
            {intervention.quotations &&
              intervention.quotations.map((quotation, index: number) => (
                <div>
                  <div
                    key={`intervention_quotations-${quotation.description}-${quotation.filepath}`}
                    className="group relative"
                  >
                    {/* // temp-error-type-fix? */}
                    <img
                      src={
                        quotation.filepath &&
                        quotationSrcMap[quotation.filepath]
                      }
                      alt={quotation.filepath}
                      className="aspect-square max-h-52 w-full"
                    />
                    <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                      <button
                        type="button"
                        onClick={() => toggleLightboxOnSlide(index)}
                      >
                        <MagnifyingGlassIcon className="hover:text-greenDK w-7 text-white" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap justify-between gap-4">
                    <button
                      className="border-greenDK text-greenDK rounded-full border px-5 py-2"
                      onClick={() => toggleLightboxOnSlide(index)}
                    >
                      Voir
                    </button>
                    <button
                      className="bg-greenDK rounded-full px-10 py-2 text-white"
                      onClick={() =>
                        updateQuotationOwnerValidation(true, quotation.filepath)
                      }
                    >
                      Valider
                    </button>
                  </div>
                </div>
              ))}

            {/* // temp-error-type-fix? */}
            {intervention.quotations && (
              <FsLightbox
                toggler={lightboxController.toggler}
                sources={[
                  ...intervention.quotations.map(
                    (quotation) =>
                      quotation.filepath && quotationSrcMap[quotation.filepath],
                  ),
                ]}
                types={[
                  ...new Array(intervention.quotations.length).fill('image'),
                ]}
                slide={lightboxController.slide}
              />
            )}
          </div>
        </div>
      )}

      {isInterventionComingSoon() && (
        <div className="border-greenDK shadow-shadowDK mb-8 flex flex-col items-center justify-start gap-6 rounded-lg border-l-4 p-4 text-center">
          <header className="flex flex-col gap-2">
            <h3 className="text-greenDK text-2xl">
              Veuillez proposer une date pour l'intervention
            </h3>
            <div className="mt-2 flex items-center gap-2">
              <input
                type="datetime-local"
                name="intervention_date"
                value={formatDateTimeFromDbToInput(interventionDate)}
                onChange={(e) => setInterventionDate(e.target.value)}
                className="border-grayDK w-full rounded-full border"
              />
              <button
                className="bg-greenDK rounded-full px-5 py-2 text-white"
                onClick={handleAddInterventionDate}
              >
                Envoyer
              </button>
            </div>
          </header>
        </div>
      )}

      {isInterventionNeedValidation() && (
        <div className="border-greenDK shadow-shadowDK mb-8 flex flex-col justify-start gap-6 rounded-lg border-l-4 p-4">
          <header className="flex flex-col items-center">
            <h3 className="text-greenDK text-2xl">
              La date de l'intervention a été communiqué
            </h3>
            <p className="text-lg">Vous pouvez la modifier si nécessaire</p>
            <div className="mt-2 flex items-center gap-2">
              <input
                type="datetime-local"
                name="intervention_date"
                // value={formatDateTimeFromDbToInput(
                //   intervention.intervention_datetime ? intervention.intervention_datetime : interventionDate
                // )}
                value={formatDateTimeFromDbToInput(interventionDate)}
                onChange={(e) => setInterventionDate(e.target.value)}
                className="border-grayDK w-full rounded-full border"
              />
              <button
                className="border-greenDK text-greenDK rounded-full border px-5 py-2"
                onClick={handleAddInterventionDate}
              >
                Modifier
              </button>
            </div>
          </header>

          <div className="flex flex-col items-center border-t pt-5">
            <h3 className="text-greenDK text-2xl">
              Validez la fin de l'intervention
            </h3>
            <p className="text-lg">
              Et partager des photos si vous le souhaitez
            </p>
          </div>
          <h3 className="text-greenDK text-2xl">Visuels de la réalisation</h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {intervention.realisation_medias &&
              intervention.realisation_medias.map(
                (media: MediaWithDescription, index: number) =>
                  isPdf(media.filepath) ? (
                    <div>
                      <div
                        key={`realisation_medias-${media.description}-${media.filepath}`}
                        className="group relative"
                      >
                        <iframe
                          src={
                            media.filepath &&
                            realisationMediaSrcMap[media.filepath]
                          }
                          title="PDF Viewer"
                          className="aspect-square max-h-52 w-full"
                        />
                        <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                          <Dialog
                            open={openRealisationMediaDialog === index}
                            onOpenChange={() =>
                              setOpenRealisationMediaDialog(null)
                            }
                          >
                            {/* <DialogTrigger asChild> */}
                            <button
                              onClick={() =>
                                setOpenRealisationMediaDialog(index)
                              }
                            >
                              <MagnifyingGlassIcon className="hover:text-greenDK w-7 cursor-pointer text-white" />
                            </button>
                            {/* </DialogTrigger> */}
                            <DialogContent className="flex flex-col items-center md:max-w-fit">
                              <iframe
                                src={
                                  media.filepath &&
                                  realisationMediaSrcMap[media.filepath]
                                }
                                title="PDF Viewer"
                                className="mt-4 h-[400px] w-full border md:h-[700px] md:w-[700px]"
                              />
                              <div className="mt-2 flex items-center justify-center gap-10">
                                <button
                                  onClick={() =>
                                    setOpenRealisationMediaDialog(null)
                                  }
                                  className="border-orangeDK text-orangeDK rounded-full border px-5 py-2"
                                >
                                  Fermer
                                </button>
                                <button
                                  className="rounded-full bg-red-500 px-10 py-2 text-white"
                                  onClick={() => {
                                    media.filepath
                                      ? handleRealisationMediasDelete(
                                          media.filepath,
                                        )
                                      : null;
                                  }}
                                >
                                  Supprimer
                                </button>
                              </div>
                            </DialogContent>
                          </Dialog>
                          {/* <button type="button" onClick={() => toggleLightboxOnSlide(index)}> */}

                          {/* // temp-error-type-fix? */}
                          <button
                            type="button"
                            onClick={() => {
                              media.filepath
                                ? handleRealisationMediasDelete(media.filepath)
                                : null;
                            }}
                          >
                            <TrashIcon className="hover:text-greenDK w-7 text-white" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      key={`realisation_medias-${media.description}-${media.filepath}`}
                      className="group relative"
                    >
                      <img
                        src={
                          media.filepath &&
                          realisationMediaSrcMap[media.filepath]
                        }
                        alt={media.filepath}
                        className="aspect-square max-h-52 w-full"
                      />
                      <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                        <button
                          type="button"
                          onClick={() => toggleLightboxOnSlide(index)}
                        >
                          <MagnifyingGlassIcon className="hover:text-greenDK w-7 text-white" />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            media.filepath
                              ? handleRealisationMediasDelete(media.filepath)
                              : null;
                          }}
                        >
                          <TrashIcon className="hover:text-greenDK w-7 text-white" />
                        </button>
                      </div>
                    </div>
                  ),
              )}

            {intervention.realisation_medias && (
              <FsLightbox
                toggler={lightboxController.toggler}
                sources={[
                  ...intervention.realisation_medias.map(
                    (media: MediaWithDescription) =>
                      media.filepath && realisationMediaSrcMap[media.filepath],
                  ),
                ]}
                types={[
                  ...new Array(intervention.realisation_medias.length).fill(
                    'image',
                  ),
                ]}
                slide={lightboxController.slide}
              />
            )}

            <div className="hover:text-greenDK relative flex h-full w-full items-center justify-center border text-gray-500">
              <label
                className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 border p-2 text-center"
                htmlFor="type_update_input"
              >
                <PlusIcon className="w-7" />
                <span>Ajouter des medias</span>
              </label>
              <input
                className="absolute left-0 top-0 z-10 h-full w-full cursor-pointer opacity-0"
                type="file"
                accept="image/*, application/pdf"
                id="update_input"
                multiple
                onChange={(e) => handleRealisationMediasUpload(e)}
              />
            </div>
          </div>
          <button
            className="bg-greenDK mt-2 w-fit rounded-full px-5 py-2 text-white"
            onClick={validateInterventionRealisation}
          >
            Valider la fin de l'intervention
          </button>
        </div>
      )}

      {intervention.intervention_datetime &&
        intervention.intervention_status && (
          <div className="border-greenDK shadow-shadowDK mb-8 flex flex-col justify-start gap-6 rounded-lg border-l-4 p-4">
            <header className="flex flex-col items-center">
              <h3 className="text-greenDK text-2xl">
                L'intervention a eu lieu le
              </h3>
              <div className="mt-2 flex items-center gap-2">
                <p className="text-2xl font-semibold">
                  {format(
                    new Date(intervention.intervention_datetime),
                    "dd/MM/yyyy 'à' HH:mm",
                  )}
                </p>
              </div>
            </header>
          </div>
        )}

      {intervention.intervention_bill_owner_validation === false && (
        <div className="border-orangeDK shadow-shadowDK mb-8 flex flex-col items-center justify-start gap-6 rounded-lg border-l-4 p-4 text-center">
          <header>
            <h3 className="text-orangeDK text-2xl">
              Vous avez refusé cette facture
            </h3>
            <p className="text-xl">Un gestionnaire vous contactera bientôt.</p>
          </header>

          <div className="group relative">
            <img
              src={intervention.intervention_bill_path && billSrcMap}
              alt={intervention.intervention_bill_path}
              className="aspect-square max-h-52 w-full"
            />
            <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
              <button
                type="button"
                onClick={() =>
                  setBillLightboxController({
                    toggler: !billLightboxController.toggler,
                    slide: 1,
                  })
                }
              >
                <MagnifyingGlassIcon className="hover:text-greenDK w-7 text-white" />
              </button>
            </div>
          </div>

          <FsLightbox
            toggler={billLightboxController.toggler}
            sources={[intervention.intervention_bill_path && billSrcMap]}
            types={[...new Array(1).fill('image')]}
            slide={billLightboxController.slide}
          />

          <div className="space-y-2">
            <p>Vous pouvez encore la valider si ce fut une erreur</p>
            <button
              className="bg-greenDK rounded-full px-10 py-2 text-white"
              onClick={() => updateInterventionBillOwnerValidation(true)}
            >
              Valider la facture
            </button>
          </div>
        </div>
      )}

      {intervention.intervention_status && (
        <div className="shadow-shadowDK mb-7 flex flex-col gap-4 rounded-lg p-6">
          <header className="text-greenDK">
            <h3 className="text-2xl">Visuels de la réalisation</h3>
          </header>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {/* // temp-error-type-fix? */}
            {intervention.realisation_medias &&
              intervention.realisation_medias.map(
                (media: MediaWithDescription, index: number) =>
                  isPdf(media.filepath) ? (
                    <div>
                      <div
                        key={`realisation_medias-${media.description}-${media.filepath}`}
                        className="group relative"
                      >
                        <iframe
                          src={
                            media.filepath &&
                            realisationMediaSrcMap[media.filepath]
                          }
                          title="PDF Viewer"
                          className="aspect-square max-h-52 w-full"
                        />
                        <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                          <Dialog
                            open={openRealisationMediaDialog === index}
                            onOpenChange={() =>
                              setOpenRealisationMediaDialog(null)
                            }
                          >
                            <button
                              onClick={() =>
                                setOpenRealisationMediaDialog(index)
                              }
                            >
                              <MagnifyingGlassIcon className="hover:text-greenDK w-7 cursor-pointer text-white" />
                            </button>
                            <DialogContent className="flex flex-col items-center md:max-w-fit">
                              <iframe
                                src={
                                  media.filepath &&
                                  realisationMediaSrcMap[media.filepath]
                                }
                                title="PDF Viewer"
                                className="mt-4 h-[400px] w-full border md:h-[700px] md:w-[700px]"
                              />
                            </DialogContent>
                          </Dialog>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      key={`realisation_medias-${media.description}-${media.filepath}`}
                      className="group relative"
                    >
                      {/* // temp-error-type-fix? */}
                      <img
                        src={
                          media.filepath &&
                          realisationMediaSrcMap[media.filepath]
                        }
                        alt={media.filepath}
                        className="aspect-square max-h-52 w-full"
                      />
                      <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                        <button
                          type="button"
                          onClick={() =>
                            setRealisationLightboxController({
                              toggler: !realisationLightboxController.toggler,
                              slide: index + 1,
                            })
                          }
                        >
                          <MagnifyingGlassIcon className="hover:text-greenDK w-7 text-white" />
                        </button>
                      </div>
                    </div>
                  ),
              )}

            {intervention.realisation_medias && (
              <FsLightbox
                toggler={realisationLightboxController.toggler}
                sources={[
                  ...intervention.realisation_medias.map(
                    (media: MediaWithDescription) =>
                      media.filepath && realisationMediaSrcMap[media.filepath],
                  ),
                ]}
                types={[
                  ...new Array(intervention.realisation_medias.length).fill(
                    'image',
                  ),
                ]}
                slide={realisationLightboxController.slide}
              />
            )}
          </div>
        </div>
      )}

      {/* {intervention.quotation_owner_validation && (
        <div className="flex flex-col gap-4 p-6 shadow-shadowDK rounded-lg w-fit mb-7">
          <header className="text-greenDK">
            <h3 className="text-2xl">Devis</h3>
          </header>

          <div className="w-fit">
            {intervention.quotations
              .filter((quotation) => quotation.status === true)
              .map((quotation, index) => (
                <div key={`intervention_quotations-${quotation.description}-${quotation.filepath}`}>
                  <div className="relative group">
                    <img
                      src={quotation.filepath && quotationSrcMap[quotation.filepath]}
                      alt={quotation.filepath}
                      className="w-full max-h-52 aspect-square"
                    />
                    <div className="absolute top-0 left-0 opacity-0 w-full h-full flex justify-center items-center gap-4 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                      <button
                        type="button"
                        onClick={() =>
                          setQuotationLightboxController({ toggler: !quotationLightboxController.toggler, slide: index + 1 })
                        }
                      >
                        <MagnifyingGlassIcon className="w-7 text-white hover:text-greenDK" />
                      </button>
                    </div>
                  </div>

                  <button
                    className="px-5 py-2 border border-greenDK rounded-full text-greenDK mt-4"
                    onClick={() =>
                      setQuotationLightboxController({ toggler: !quotationLightboxController.toggler, slide: index + 1 })
                    }
                  >
                    Voir le devis sélectionné
                  </button>
                </div>
              ))}

            <FsLightbox
              toggler={quotationLightboxController.toggler}
              sources={[
                ...intervention.quotations
                  .filter((quotation) => quotation.status === true)
                  .map((quotation) => quotation.filepath && quotationSrcMap[quotation.filepath]),
              ]}
              types={[
                ...new Array(intervention.quotations.filter((quotation) => quotation.status === true).length).fill("image"),
              ]}
              slide={quotationLightboxController.slide}
            />
          </div>
        </div>
      )} */}

      <div className="shadow-shadowDK flex flex-col gap-4 rounded-lg p-6">
        <header className="text-greenDK">
          <h3 className="text-2xl">Visuels de l'incidents</h3>
        </header>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {/* // temp-error-type-fix? */}
          {intervention.intervention_medias &&
            intervention.intervention_medias.map(
              (media: MediaWithDescription, index: number) => (
                <div
                  key={`intervention_medias-${media.description}-${media.filepath}`}
                  className="group relative"
                >
                  {/* // temp-error-type-fix? */}
                  <Image
                    // src={media.filepath && interventionMediaSrcMap[media.filepath]}
                    src={interventionMediaSrcMap[media.filepath]}
                    alt={media.filepath}
                    width={500}
                    height={500}
                    // placeholder="blur"
                    // blurDataURL={interventionMediaSrcMap[media.filepath]}
                    className="aspect-square max-h-52 w-full"
                  />
                  <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={() => toggleLightboxOnSlide(index)}
                    >
                      <MagnifyingGlassIcon className="hover:text-greenDK w-7 text-white" />
                    </button>

                    {/* // temp-error-type-fix? */}
                    {isQuotationComingSoon() && (
                      <button
                        type="button"
                        onClick={() => {
                          media.filepath
                            ? handleMediasDelete(media.filepath)
                            : null;
                        }}
                      >
                        <TrashIcon className="hover:text-greenDK w-7 text-white" />
                      </button>
                    )}
                  </div>
                </div>
              ),
            )}

          {/* // temp-error-type-fix? */}
          {intervention.intervention_medias && (
            <FsLightbox
              toggler={lightboxController.toggler}
              sources={[
                ...intervention.intervention_medias.map(
                  (media: MediaWithDescription) =>
                    media.filepath && interventionMediaSrcMap[media.filepath],
                ),
              ]}
              types={[
                ...new Array(intervention.intervention_medias.length).fill(
                  'image',
                ),
              ]}
              slide={lightboxController.slide}
            />
          )}

          {isQuotationComingSoon() && (
            <div className="hover:text-greenDK relative flex h-full w-full items-center justify-center border text-gray-500">
              <label
                className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 border p-2 text-center"
                htmlFor="type_update_input"
              >
                <PlusIcon className="w-7" />
                <span>Ajouter des medias</span>
              </label>
              <input
                className="absolute left-0 top-0 z-10 h-full w-full cursor-pointer opacity-0"
                type="file"
                accept="image/*, application/pdf"
                id="update_input"
                multiple
                onChange={(e) => handleMediasUpload(e)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  ) : (
    <div>{t('Loading intervention...')}</div>
  );
};
