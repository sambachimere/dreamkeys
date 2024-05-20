'use client';

import { format } from 'date-fns';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import FsLightbox from 'fslightbox-react';

import { ChevronLeftIcon } from '@heroicons/react/20/solid';
import {
  MagnifyingGlassIcon,
  PlusIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';

import {
  StatusCardInput,
  StatusCards,
} from '@/components/ui/custom/status-card';
import { Loader } from '@/components/ui/custom/loader/loader';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import {
  Intervention,
  deleteInterventionById,
  deleteInterventionFile,
  deleteQuotationFile,
  deleteRealisationFile,
  deleteBillFile,
  downloadBillFile,
  downloadInterventionFile,
  downloadQuotationFile,
  downloadRealisationFile,
  updateInterventionById,
  uploadQuotationFiles,
  uploadRealisationMediasFiles,
  uploadBillFile,
  getInterventionPaymentById,
} from '@/services/client/intervention-service';
import {
  Payments,
  createPaymentAdmin,
  deletePaymentAdmin,
} from '@/services/client/payments-service';

import { IncidentTypes } from '@/types/database/incident-types';
import { MediaWithDescription } from '@/types/database/media-with-description';
import { PaymentTypes } from '@/types/database/payment';

import {
  formatDate,
  formatDateTimeFromDbToInput,
  fromIncidentTypeToText,
  isPdf,
} from '@/lib/utils';
import {
  getIncidentIconByType,
  trimInterventionRelations,
} from '@/lib/intervention-utils';
import { DocumentStatus } from '@/lib/properties-documents-utils';

import { useInterventionsStore } from '@/stores/interventions-store';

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
  {
    title: 'Devis',
    statuses: [
      {
        label: 'Redaction du devis',
        status: null,
      },
      {
        label: 'Traitement par votre gestionnaire',
        status: null,
      },
    ],
  },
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
  {
    title: 'Facturation',
    statuses: [
      {
        label: 'Redaction de la facture',
        status: null,
      },
      {
        label: 'Validation proprietaire',
        status: null,
      },
    ],
  },
];

const INITIAL_PAYMENT = {
  date: new Date().toISOString(),
  amount: 0,
  beneficiary_account: null,
  type: PaymentTypes.INTERVENTION,
  note: '',
};

export const AdminInterventionDetailsPage = ({ interventionId, session }) => {
  const router = useRouter();
  const { t } = useTranslation();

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
  // temp-error-type-fix?
  const [interventionMediaSrcMap, setInterventionMediaSrcMap] = useState({});
  const [quotationsSrcMap, setQuotationsSrcMap] = useState({});
  const [realisationMediaSrcMap, setRealisationMediaSrcMap] = useState({});
  const [billSrcMap, setBillSrcMap] = useState('');
  const [showUpdateInterventionCause, setShowUpdateInterventionCause] =
    useState(false);
  const [tmpInterventionCause, setTmpInterventionCause] = useState<string>('');
  const [interventionDate, setInterventionDate] = useState<string>(
    selectedIntervention?.intervention_datetime,
  );
  const [payment, setPayment] = useState<Payments['Row']>(
    INITIAL_PAYMENT as Payments['Row'],
  );
  // const [interventionPayment, setInterventionPayment] = useState<Payments["Row"] | null>(null);
  const [interventionPayment, setInterventionPayment] = useState(null);
  const [openQuotationDialog, setOpenQuotationDialog] = useState(null);
  const [openRealisationMediaDialog, setOpenRealisationMediaDialog] =
    useState(null);
  const [openBillDialog, setOpenBillDialog] = useState(null);

  // Lightbox Image Viewer controller
  const [lightboxController, setLightboxController] = useState({
    toggler: false,
    slide: 1,
  });
  const [interventionLightboxController, setInterventionLightboxController] =
    useState({
      toggler: false,
      slide: 1,
    });
  const [billLightboxController, setBillLightboxController] = useState({
    toggler: false,
    slide: 1,
  });
  const [quotationLightboxController, setQuotationLightboxController] =
    useState({
      toggler: false,
      slide: 1,
    });
  const [
    selectedQuotationLightboxController,
    setSelectedQuotationLightboxController,
  ] = useState({
    toggler: false,
    slide: 1,
  });
  const [realisationLightboxController, setRealisationLightboxController] =
    useState({
      toggler: false,
      slide: 1,
    });

  // useEffect(() => {
  //   console.log("selectedIntervention?.intervention_datetime", selectedIntervention?.intervention_datetime);
  // }, [selectedIntervention?.intervention_datetime]);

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
    if (!selectedIntervention) {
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
            status: getDocumentStatusByFieldState(
              selectedIntervention.review_status,
              { isNullPending: true },
            ),
          },
        ],
      },
      {
        title: 'Devis',
        statuses: [
          {
            label: 'Redaction du devis',
            status: getDocumentStatusByFieldState(
              selectedIntervention.quotation_status,
              {
                isNullPending: selectedIntervention.review_status,
              },
            ),
          },
          {
            label: 'Validation par le proprietaire',
            status: getDocumentStatusByFieldState(
              selectedIntervention.quotation_owner_validation,
              {
                isNullPending: selectedIntervention.quotation_status,
              },
            ),
          },
        ],
      },
      {
        title: 'Intervention',
        statuses: [
          {
            label: "Planification de l'intervention",
            status: getDocumentStatusByFieldState(
              selectedIntervention.intervention_datetime !== null ? true : null,
              {
                isNullPending: selectedIntervention.quotation_owner_validation,
              },
            ),
          },
          {
            label: "Realisation de l'intervention",
            status: getDocumentStatusByFieldState(
              selectedIntervention.intervention_status,
              {
                isNullPending:
                  selectedIntervention.intervention_datetime !== null,
              },
            ),
          },
        ],
      },
      {
        title: 'Facturation',
        statuses: [
          {
            label: 'Redaction de la facture',
            status: getDocumentStatusByFieldState(
              selectedIntervention.intervention_bill_status,
              {
                isNullPending: selectedIntervention.intervention_status,
              },
            ),
          },
          {
            label: 'Validation proprietaire',
            status: getDocumentStatusByFieldState(
              selectedIntervention.intervention_bill_owner_validation,
              {
                isNullPending: selectedIntervention.intervention_bill_status,
              },
            ),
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

    if (
      selectedIntervention.intervention_medias &&
      selectedIntervention.intervention_medias.length > 0
    ) {
      fetchInterventionMediasFileSrc();
    }

    if (
      selectedIntervention.quotations &&
      selectedIntervention.quotations.length > 0
    ) {
      fetchQuotationsFileSrc();
    }

    if (
      selectedIntervention.realisation_medias &&
      selectedIntervention.realisation_medias.length > 0
    ) {
      fetchRealisationMediasFileSrc();
    }

    if (selectedIntervention.intervention_bill_path) {
      fetchBillFileSrc();
    }
    // Dynamic files fetching

    setStatuses(_statuses);

    console.log(
      'AdminInterventionDetailsPage -> selectedIntervention',
      selectedIntervention,
    );
  }, [selectedIntervention]);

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
    return (
      selectedIntervention.review_status &&
      selectedIntervention.quotation_status === null
    );
  }

  function isQuotationNeedValidation() {
    // return selectedIntervention.quotation_path && selectedIntervention.quotation_owner_validation === null;
    return (
      selectedIntervention.quotations &&
      selectedIntervention.quotation_owner_validation === null
    );
  }

  function isInterventionComingSoon() {
    return (
      selectedIntervention.review_status &&
      selectedIntervention.quotation_status &&
      selectedIntervention.quotation_owner_validation &&
      selectedIntervention.intervention_datetime === null
    );
  }

  function isInterventionNeedValidation() {
    return (
      selectedIntervention.quotations &&
      selectedIntervention.quotation_owner_validation &&
      selectedIntervention.intervention_datetime &&
      selectedIntervention.intervention_status === null
    );
  }

  function isInterventionBillComingSoon() {
    return (
      selectedIntervention.review_status &&
      selectedIntervention.quotation_status &&
      selectedIntervention.quotation_owner_validation &&
      selectedIntervention.intervention_datetime &&
      selectedIntervention.intervention_status &&
      selectedIntervention.intervention_bill_status === null
    );
  }

  function isBillNeedValidation() {
    return (
      // selectedIntervention.quotation_path &&
      // selectedIntervention.quotation_owner_validation &&
      // selectedIntervention.intervention_datetime &&
      // selectedIntervention.intervention_status &&
      selectedIntervention.intervention_bill_status &&
      selectedIntervention.intervention_bill_owner_validation === null
    );
  }

  async function fetchQuotationFileSrc() {
    const quotationFileSrc = await getInterventionFileSrc(
      selectedIntervention.quotation_path,
    );

    // temp-error-type-fix?
    if (!quotationFileSrc) return;
    setQuotationFileSrc(quotationFileSrc);
  }

  async function fetchInterventionBillFileSrc() {
    const interventionBillFileSrc = await getInterventionFileSrc(
      selectedIntervention.intervention_bill_path,
    );

    // temp-error-type-fix?
    if (!interventionBillFileSrc) return;
    setInterventionBillSrc(interventionBillFileSrc);
  }

  async function fetchInterventionMediasFileSrc() {
    if (!selectedIntervention.intervention_medias) {
      return;
    }

    const interventionMediaSrcByFilePath = await Promise.all([
      ...selectedIntervention.intervention_medias.map(
        async (media: MediaWithDescription) => {
          const mediaFileSrc = await getInterventionFileSrc(media.filepath);
          return {
            filepath: media.filepath,
            src: mediaFileSrc,
          };
        },
      ),
    ]);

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

    // temp-error-type-fix?
    if (!interventionMediaSrcMap) {
      return;
    }
    setInterventionMediaSrcMap(interventionMediaSrcMap);
  }

  async function fetchRealisationMediasFileSrc() {
    if (!selectedIntervention.realisation_medias) {
      return;
    }

    const realisationSrcByFilePath = await Promise.all([
      ...selectedIntervention.realisation_medias.map(async (media) => {
        const realisationFileSrc = await getRealisationFileSrc(media.filepath);
        return {
          filepath: media.filepath,
          src: realisationFileSrc,
        };
      }),
    ]);

    const realisationSrcMap = realisationSrcByFilePath.reduce(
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
    if (!realisationSrcMap) {
      return;
    }
    setRealisationMediaSrcMap(realisationSrcMap);
  }

  async function fetchBillFileSrc() {
    if (!selectedIntervention.intervention_bill_path) {
      return;
    }

    console.log(
      'fetchBillFileSrc -> selectedIntervention.intervention_bill_path',
      selectedIntervention.intervention_bill_path,
    );

    const billFileSrc = await getBillFileSrc(
      selectedIntervention.intervention_bill_path,
    );

    console.log('fetchBillFileSrc -> billFileSrc', billFileSrc);

    // temp-error-type-fix?
    if (!billFileSrc) return;
    setBillSrcMap(billFileSrc);
  }

  async function fetchQuotationsFileSrc() {
    if (!selectedIntervention.quotations) {
      return;
    }

    const quotationsSrcByFilePath = await Promise.all([
      ...selectedIntervention.quotations.map(async (quotation) => {
        const quotationFileSrc = await getQuotationFileSrc(quotation?.filepath);
        return {
          filepath: quotation?.filepath,
          src: quotationFileSrc,
        };
      }),
    ]);

    const quotationsSrcMap = quotationsSrcByFilePath.reduce(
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
    if (!quotationsSrcMap) {
      return;
    }
    setQuotationsSrcMap(quotationsSrcMap);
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
  ) {
    try {
      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(selectedIntervention),
        quotation_owner_validation: quotationOwnerValidation,
      };

      const updatedIntervention = await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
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
        ...trimInterventionRelations(selectedIntervention),
        intervention_bill_owner_validation: interventionBillOwnerValidation,
      };

      await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      fetchUserInterventionById({
        userId: session?.user?.id,
        interventionId: Number(interventionId),
      });
    } catch (error) {
      console.error(error);
    }
  }

  async function handleQuotationsDelete(filepath: string) {
    try {
      // temp-error-type-fix?
      if (!selectedIntervention?.quotations) return;

      const _toDeleteQuotation = selectedIntervention.quotations.find(
        (quotation) => quotation?.filepath === filepath,
      ) as MediaWithDescription;

      // console.log({ _toDeleteQuotation });

      if (!_toDeleteQuotation) {
        return console.warn('No quotation found');
      }

      // temp-error-type-fix?
      if (!_toDeleteQuotation.filepath) return;

      await deleteQuotationFile(_toDeleteQuotation.filepath);

      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(selectedIntervention),
        quotations: selectedIntervention.quotations.filter(
          (quotation) => quotation?.filepath !== filepath,
        ),
      };

      await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      fetchUserInterventionById({
        userId: session?.user?.id,
        interventionId: Number(interventionId),
      });
    } catch (error) {
      console.error('handleQuotationsDelete error: ', error);
    }
  }

  async function handleMediasDelete(filepath: string) {
    try {
      // temp-error-type-fix?
      if (!selectedIntervention?.intervention_medias) return;

      const _toDeleteInterventionMedia =
        selectedIntervention.intervention_medias.find(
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
        ...trimInterventionRelations(selectedIntervention),
        intervention_medias: selectedIntervention.intervention_medias.filter(
          (media: MediaWithDescription) => media.filepath !== filepath,
        ),
      };

      await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      fetchUserInterventionById({
        userId: session?.user?.id,
        interventionId: Number(interventionId),
      });
    } catch (error) {
      console.error('handleMediasDelete error: ', error);
    }
  }

  async function handleRealisationMediasDelete(filepath: string) {
    try {
      // temp-error-type-fix?
      if (!selectedIntervention?.realisation_medias) return;

      const _toDeleteRealisationMedia =
        selectedIntervention.realisation_medias.find(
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
        ...trimInterventionRelations(selectedIntervention),
        realisation_medias: selectedIntervention.realisation_medias.filter(
          (realisation_media) => realisation_media.filepath !== filepath,
        ),
      };

      await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      fetchUserInterventionById({
        userId: session?.user?.id,
        interventionId: Number(interventionId),
      });
    } catch (error) {
      console.error('handleRealisationMediasDelete error: ', error);
    }
  }

  async function handleBillDelete(filepath: string) {
    try {
      // temp-error-type-fix?
      if (!selectedIntervention?.intervention_bill_path) return;

      await deleteBillFile(selectedIntervention.intervention_bill_path);

      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(selectedIntervention),
        intervention_bill_path: null,
      };

      await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      fetchUserInterventionById({
        userId: session?.user?.id,
        interventionId: Number(interventionId),
      });
    } catch (error) {
      console.error('handleBillDelete error: ', error);
    }
  }

  async function handleUpdateInterventionCause() {
    try {
      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(selectedIntervention),
        cause: tmpInterventionCause,
      };

      await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      toast.success("Description de l'intervention mise à jour");

      fetchUserInterventionById({
        userId: session?.user?.id,
        interventionId: Number(interventionId),
      });
      setShowUpdateInterventionCause(false);
    } catch (error) {
      toast.error(
        "Erreur lors de la mise à jour de la description de l'intervention",
      );
      console.error('handleUpdateInterventionCause error: ', error);
    }
  }

  async function handleDeleteIntervention() {
    try {
      // temp-error-type-fix?
      if (!selectedIntervention.intervention_medias) return;

      // delete all interventions medias
      await Promise.all(
        selectedIntervention.intervention_medias.map(
          async (media: MediaWithDescription) => {
            // temp-error-type-fix?
            if (!media.filepath) return;
            await deleteInterventionFile(media.filepath);
          },
        ),
      );

      await deleteInterventionById({
        interventionId: selectedIntervention.intervention_id,
      });
      toast.success('Intervention supprimée');
      router.push('/user/owner/interventions');
    } catch (error) {
      toast.error("Erreur lors de la suppression de l'intervention");
      console.error('handleDeleteIntervention error: ', error);
    }
  }

  async function handleQuotationsUpload(
    e: React.ChangeEvent<HTMLInputElement>,
  ) {
    // // console.log(e.target.files);
    if (!e.target.files) {
      return;
    }

    const files: File[] = Array.from(e.target.files);

    // console.log("handleMediasUpload -> files: ", files);

    // Upload files before insert new property
    const _newQuotations = await Promise.all(
      files.map(async (file, i) => {
        // catch error and output only uploaded files
        try {
          const uploadedFilePath = await uploadQuotationFiles(
            String(selectedIntervention.intervention_id),
            file,
            file.name,
          );

          // console.log("handleMediasUpload -> uploadedFilePath: ", uploadedFilePath);

          const _quotation = {
            filepath: uploadedFilePath,
            status: null,
            description: null,
          };

          return _quotation;
        } catch (error) {
          console.warn(`[${i}, ${file.name}] Image upload error: `, error);
          return null;
        }
      }),
    );

    console.log('handleMediasUpload -> _newQuotations: ', _newQuotations);

    try {
      let _quotations = [];
      if (selectedIntervention.quotations) {
        _quotations = [...selectedIntervention.quotations, ..._newQuotations];
      } else {
        _quotations = [..._newQuotations];
      }
      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(selectedIntervention),
        quotations: [..._quotations],
        quotation_status: _quotations.length > 0 ? true : null,
      };

      await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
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
              String(selectedIntervention.intervention_id),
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
      if (selectedIntervention.realisation_medias) {
        _realisationMedias = [
          ...selectedIntervention.realisation_medias,
          ..._newRealisationMedias,
        ];
      } else {
        _realisationMedias = [..._newRealisationMedias];
      }
      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(selectedIntervention),
        realisation_medias: [..._realisationMedias],
      };

      await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      fetchUserInterventionById({
        userId: session?.user?.id,
        interventionId: Number(interventionId),
      });
    } catch (error) {
      console.error('handleMediasUpload error: ', error);
    }
  }

  async function handleBillUpload(e: React.ChangeEvent<HTMLInputElement>) {
    // console.log(e.target.files);
    if (!e.target.files) {
      return;
    }

    const file: File = e.target.files[0];

    // console.log("handleMediasUpload -> files: ", files);

    // Upload files before insert new property
    const uploadedFilePath = await uploadBillFile(
      String(selectedIntervention.intervention_id),
      file,
      file.name,
    );

    // console.log("handleMediasUpload -> uploadedFilePath: ", uploadedFilePath);

    try {
      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(selectedIntervention),
        intervention_bill_path: uploadedFilePath,
      };

      await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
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

  async function handleAddInterventionDate() {
    // console.log("handleAddInterventionDate -> interventionDate", interventionDate);
    try {
      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(selectedIntervention),
        intervention_datetime: interventionDate,
      };
      await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });
      toast.success("Date de l'intervention ajoutée");
      fetchUserInterventionById({
        userId: session?.user?.id,
        interventionId: Number(interventionId),
      });
    } catch (error) {
      toast.error("Erreur lors de l'ajout de la date de l'intervention");
      console.error('handleAddInterventionDate error: ', error);
    }
  }

  async function startInterventionReview() {
    try {
      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(selectedIntervention),
        review_status: true,
      };

      await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      toast.success('Intervention en cours de traitement');

      fetchUserInterventionById({
        userId: session?.user?.id,
        interventionId: Number(interventionId),
      });

      router.refresh();
    } catch (error) {
      console.error(error);
    }
  }

  async function validateInterventionRealisation() {
    try {
      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(selectedIntervention),
        intervention_status: true,
      };

      await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      toast.success('Intervention réalisée');

      fetchUserInterventionById({
        userId: session?.user?.id,
        interventionId: Number(interventionId),
      });

      router.refresh();
    } catch (error) {
      console.error(error);
    }
  }

  async function validateInterventionBill() {
    try {
      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(selectedIntervention),
        intervention_bill_status: true,
      };

      await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      toast.success('Facture envoyée');

      fetchUserInterventionById({
        userId: session?.user?.id,
        interventionId: Number(interventionId),
      });

      router.refresh();
    } catch (error) {
      console.error(error);
    }
  }

  async function sendNewBill() {
    try {
      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(selectedIntervention),
        intervention_bill_owner_validation: null,
      };

      await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      toast.success('Nouvelle facture envoyée');

      fetchUserInterventionById({
        userId: session?.user?.id,
        interventionId: Number(interventionId),
      });

      router.refresh();
    } catch (error) {
      console.error(error);
    }
  }

  const handleDateChange = (event) => {
    const newDate = event.target.value;
    setPayment((prevPayment) => ({
      ...prevPayment,
      date: new Date(newDate).toISOString(),
    }));
  };

  async function handleCreatePayment() {
    try {
      const _payment = await createPaymentAdmin({
        payment: {
          ...payment,
          property_id: selectedIntervention.property_id,
          sender: selectedIntervention.properties.owner_id,
          receiver: null,
          beneficiary_account: {
            account_owner: 'DreamKeys',
            iban: 'FR7630004000031234567890143',
            bic: 'BNPAFRPPXXX',
          },
        },
      });

      console.log('handleCreatePayment: ', _payment);

      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(selectedIntervention),
        payment_id: _payment.payment_id,
        payment_status: true,
      };

      await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      // setPaymentsData((prevPayments) => [...prevPayments, _payment as Payments["Row"]]);

      toast.success('Paiement créé');

      setPayment(INITIAL_PAYMENT as Payments['Row']);

      setInterventionPayment(_payment as Payments['Row']);

      router.refresh();
    } catch (error) {
      console.error(error);

      toast.error('Erreur lors de la création du paiement');
    }
  }

  async function handleDeletePayment(paymentId: number) {
    try {
      const _trimmedSelectedIntervention: Intervention['Update'] = {
        ...trimInterventionRelations(selectedIntervention),
        payment_id: null,
        payment_status: null,
      };

      await updateInterventionById({
        intervention_id: selectedIntervention.intervention_id,
        intervention: _trimmedSelectedIntervention,
      });

      await deletePaymentAdmin({ paymentId });

      setInterventionPayment(null);

      // setPaymentsData((prevPayments) => prevPayments.filter((payment) => payment.payment_id !== paymentId));

      toast.success('Paiement supprimé');

      router.refresh();
    } catch (error) {
      console.error(error);

      toast.error('Erreur lors de la suppression du paiement');
    }
  }

  if (isSelectedInterventionLoading) {
    return <Loader />;
  }

  return selectedIntervention ? (
    <div className="flex flex-col justify-center p-4">
      <header className="mb-8 flex items-center justify-between">
        <h2 className="text-4xl">Détails de l'intervention</h2>

        {/* <div>
          <button className="flex justify-center items-center gap-1 hover:text-greenDK">
            <p>(Manager only)</p>
            <TrashIcon className="w-8 h-8 text-redDK" onClick={handleDeleteIntervention} />
          </button>
        </div> */}
      </header>

      <Link
        href="/admin/dashboard/interventions"
        className="text-grayDK hover:text-greenDK mb-6 flex -translate-x-1 items-center"
      >
        <ChevronLeftIcon className="w-6" />
        <p className="underline">Retour aux interventions</p>
      </Link>

      <div className="mb-8 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between">
          <div className="text-greenDK items-center gap-2 text-xl sm:flex sm:text-3xl">
            <p>{selectedIntervention.properties.address}</p>
            <span className="hidden sm:block">•</span>
            <div className="flex items-center gap-2">
              <p>{selectedIntervention.properties.surface}m² </p>
              <span className="bg-greenDK h-[3px] w-3 rounded" />{' '}
              {selectedIntervention.properties.rent}€
            </div>
          </div>
          <Link
            href={`/admin/dashboard/rental-files/${selectedIntervention.tenant_file_id}/applicants`}
            className="bg-greenDK w-fit rounded-full border px-4 py-2 text-lg text-white"
          >
            Voir le dossier locatif
          </Link>
        </div>
        <div className="items-center gap-2 text-xl sm:flex">
          <div className="flex items-center gap-2">
            <_IconByIncidentType
              incidentType={
                selectedIntervention.intervention_type as IncidentTypes
              }
              classNames="h-8"
            />
            {/* <p className="text-2xl">{t(selectedIntervention.intervention_type)}</p> */}
            <p className="text-2xl">
              {fromIncidentTypeToText(selectedIntervention.intervention_type)}
            </p>
          </div>
          <span className="bg-greenDK h-[3px] w-3 rounded"></span>

          {/* temp-error-type-fix? */}
          {selectedIntervention?.created_at && (
            <p className="translate-y-[1px]">
              Déclarer le{' '}
              <span>
                {format(
                  new Date(selectedIntervention?.created_at),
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
          {/* <button onClick={() => setShowUpdateInterventionCause((curr) => !curr)}>
            <PencilSquareIcon className="w-7 text-grayDK hover:text-greenDK" />
          </button> */}
        </header>

        {!showUpdateInterventionCause ? (
          <div className="">
            {selectedIntervention.cause.split('\n').map((line, i) => (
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
              rows={selectedIntervention.cause.split('\n').length}
              value={tmpInterventionCause || selectedIntervention.cause}
              onChange={(e) => setTmpInterventionCause(e.target.value)}
            />

            <footer className="flex w-full justify-end">
              <div className="flex gap-4">
                <button
                  className="bg-grayDK w-full rounded-md px-10 py-2 text-white"
                  onClick={() => {
                    setShowUpdateInterventionCause(false);
                    setTmpInterventionCause(selectedIntervention.cause);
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

      {selectedIntervention.intervention_bill_owner_validation && (
        <div className="border-greenDK shadow-shadowDK mb-8 flex flex-col justify-start gap-6 rounded-lg border-l-4 p-4">
          <header className="text-center">
            <h3 className="text-greenDK text-2xl">
              {interventionPayment
                ? 'Paiement enregistré'
                : 'La facture a bien été validée'}
            </h3>
            {!interventionPayment && (
              <p className="text-xl">
                Veuillez prendre contact avec le propriétaire pour le paiement.
              </p>
            )}
          </header>

          <div className="border-t pt-5">
            {!interventionPayment && (
              <h3 className="text-greenDK text-2xl">Enregistrer le paiement</h3>
            )}
            <div className="my-4 flex w-full flex-wrap items-end gap-4 border-b font-medium sm:border-b-0 md:my-5 md:gap-5">
              <div className="space-y-2">
                <p>Date</p>
                <input
                  type="date"
                  value={payment.date.split('T')[0]}
                  onChange={handleDateChange}
                  className="rounded-full"
                />
              </div>
              <div className="space-y-2">
                <p>Montant</p>
                <div className="relative flex w-[100px] items-center">
                  <input
                    className="border-grayDK w-full rounded-full px-5"
                    min="0"
                    type="number"
                    name="amount"
                    placeholder="1000"
                    value={payment.amount || ''}
                    onChange={(e) =>
                      setPayment((curr) => ({
                        ...curr,
                        amount: Number(e.target.value),
                      }))
                    }
                  />
                  <p className="absolute left-[60px]">€</p>
                </div>
              </div>

              <div className="space-y-2">
                <p>Note</p>
                <input
                  className="border-grayDK w-72 rounded-full px-5"
                  type="text"
                  name="note"
                  placeholder="Note..."
                  value={payment.note || ''}
                  onChange={(e) =>
                    setPayment((curr) => ({ ...curr, note: e.target.value }))
                  }
                />
              </div>

              <button
                onClick={handleCreatePayment}
                className="border-greenDK text-greenDK hover:bg-greenDK w-52 rounded-full border px-4 py-2 font-bold hover:text-white"
              >
                Ajouter un paiement
              </button>
            </div>
          </div>
          <div className="w-full">
            {!interventionPayment ? (
              <p>Aucun paiement.</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="border-grayDK border bg-[#E9ECEF]">
                    <TableHead className="text-sm font-semibold">
                      Date
                    </TableHead>
                    <TableHead className="text-sm font-semibold">
                      Montant
                    </TableHead>
                    <TableHead className="text-sm font-semibold">
                      Compte bénéficiaire
                    </TableHead>
                    <TableHead className="text-sm font-semibold">
                      Type
                    </TableHead>
                    <TableHead className="text-sm font-semibold">
                      Note
                    </TableHead>
                    <TableHead className="text-sm font-semibold">
                      Supprimer
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>
                      {formatDate(interventionPayment?.date)}
                    </TableCell>
                    <TableCell>{interventionPayment?.amount}€</TableCell>
                    <TableCell>
                      {interventionPayment?.beneficiary_account?.account_owner}
                    </TableCell>
                    <TableCell>{interventionPayment?.type}</TableCell>
                    <TableCell>{interventionPayment?.note}</TableCell>
                    <TableCell>
                      <button
                        onClick={() =>
                          handleDeletePayment(interventionPayment.payment_id)
                        }
                        className="rounded-full border border-red-500 px-4 py-2 font-bold text-red-500 hover:bg-red-500 hover:text-white"
                      >
                        Supprimer
                      </button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            )}
          </div>
        </div>
      )}

      {selectedIntervention.intervention_bill_owner_validation === false ? (
        <div className="border-orangeDK shadow-shadowDK mb-8 flex flex-col justify-start gap-6 rounded-lg border-l-4 p-4 text-center">
          <header className="border-b pb-5">
            <h3 className="text-orangeDK text-2xl">
              La facture a été refusé par le propriétaire
            </h3>
            <p className="text-xl">
              Veuillez prendre contact avec lui, puis lui soumettre une nouvelle
              facture si besoin.
            </p>
          </header>

          <div className="grid w-fit grid-cols-2 gap-4">
            <div className="group relative">
              <img
                src={selectedIntervention.intervention_bill_path && billSrcMap}
                alt={selectedIntervention.intervention_bill_path}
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

                <button
                  type="button"
                  onClick={() =>
                    handleBillDelete(
                      selectedIntervention.intervention_bill_path,
                    )
                  }
                >
                  <TrashIcon className="hover:text-greenDK w-7 text-white" />
                </button>
              </div>
            </div>

            <FsLightbox
              toggler={billLightboxController.toggler}
              sources={[
                selectedIntervention.intervention_bill_path && billSrcMap,
              ]}
              types={[...new Array(1).fill('image')]}
              slide={billLightboxController.slide}
            />

            <div className="hover:text-greenDK relative flex h-full w-full items-center justify-center border text-gray-500">
              <label
                className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 border p-2 text-center"
                htmlFor="type_update_input"
              >
                <PlusIcon className="w-7" />
                <span>Uploader la facture</span>
              </label>
              <input
                className="absolute left-0 top-0 z-10 h-full w-full cursor-pointer opacity-0"
                type="file"
                accept="image/*, application/pdf"
                id="update_input"
                multiple
                onChange={(e) => handleBillUpload(e)}
              />
            </div>
          </div>
          <button
            className="bg-greenDK mt-2 w-fit rounded-full px-5 py-2 text-white"
            onClick={sendNewBill}
          >
            Envoyer la nouvelle facture
          </button>
        </div>
      ) : (
        selectedIntervention.intervention_bill_path && (
          <div className="shadow-shadowDK mb-7 flex w-fit flex-col gap-4 rounded-lg p-6">
            <header className="text-greenDK">
              <h3 className="text-2xl">Facture</h3>
            </header>

            <div className="w-fit">
              <div className="flex flex-col items-center">
                {isPdf(selectedIntervention.intervention_bill_path) ? (
                  <>
                    <div className="group relative">
                      <iframe
                        src={
                          selectedIntervention.intervention_bill_path &&
                          billSrcMap
                        }
                        title="PDF Viewer"
                        className="aspect-square max-h-52 w-full"
                      />
                      <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                        <Dialog
                          open={openBillDialog}
                          onOpenChange={setOpenBillDialog}
                        >
                          <button
                            onClick={() => setOpenBillDialog(!openBillDialog)}
                          >
                            <MagnifyingGlassIcon className="hover:text-greenDK w-7 cursor-pointer text-white" />
                          </button>
                          <DialogContent className="flex flex-col items-center md:max-w-fit">
                            <iframe
                              src={
                                selectedIntervention.intervention_bill_path &&
                                billSrcMap
                              }
                              title="PDF Viewer"
                              className="mt-4 h-[400px] w-full border md:h-[700px] md:w-[700px]"
                            />
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                    <button
                      className="border-greenDK text-greenDK mt-4 rounded-full border px-5 py-2"
                      onClick={() => setOpenBillDialog(!openBillDialog)}
                    >
                      Voir la facture
                    </button>
                  </>
                ) : (
                  <>
                    <div className="group relative">
                      <img
                        src={
                          selectedIntervention.intervention_bill_path &&
                          billSrcMap
                        }
                        alt={selectedIntervention.intervention_bill_path}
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
                      sources={[
                        selectedIntervention.intervention_bill_path &&
                          billSrcMap,
                      ]}
                      types={[...new Array(1).fill('image')]}
                      slide={billLightboxController.slide}
                    />

                    <button
                      className="border-greenDK text-greenDK mt-4 rounded-full border px-5 py-2"
                      onClick={() =>
                        setBillLightboxController({
                          toggler: !billLightboxController.toggler,
                          slide: 1,
                        })
                      }
                    >
                      Voir la facture
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )
      )}

      <div>
        {isBillNeedValidation() && (
          <div className="border-greenDK shadow-shadowDK mb-8 flex flex-col items-center justify-start gap-6 rounded-lg border-l-4 p-4 text-center">
            <header>
              <h3 className="text-greenDK text-2xl">
                La facture a bien été envoyée
              </h3>
              <p className="">
                Elle est en attente de validation par le propriétaire.
              </p>
            </header>
          </div>
        )}
      </div>

      {isInterventionBillComingSoon() && (
        <div className="border-greenDK shadow-shadowDK mb-8 flex flex-col justify-start gap-6 rounded-lg border-l-4 p-4">
          <header className="flex flex-col items-center">
            <h3 className="text-2xl">
              La réalisation de l'intervention le{' '}
              <span className="text-greenDK text-2xl font-semibold">
                {format(
                  new Date(selectedIntervention.intervention_datetime),
                  "dd/MM/yyyy 'à' HH:mm",
                )}
              </span>{' '}
              a été confirmée
            </h3>
          </header>

          <div className="flex flex-col items-center border-t pt-5">
            <h3 className="text-greenDK text-2xl">
              Le propriétaire est en attente de la facture
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {selectedIntervention.intervention_bill_path &&
              (isPdf(selectedIntervention.intervention_bill_path) ? (
                <div>
                  <div className="group relative">
                    <iframe
                      src={
                        selectedIntervention.intervention_bill_path &&
                        billSrcMap
                      }
                      title="PDF Viewer"
                      className="aspect-square max-h-52 w-full"
                    />
                    <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                      <Dialog
                        open={openBillDialog}
                        onOpenChange={setOpenBillDialog}
                      >
                        {/* <DialogTrigger asChild> */}
                        <button
                          onClick={() => setOpenBillDialog(!openBillDialog)}
                        >
                          <MagnifyingGlassIcon className="hover:text-greenDK w-7 cursor-pointer text-white" />
                        </button>
                        {/* </DialogTrigger> */}
                        <DialogContent className="flex flex-col items-center md:max-w-fit">
                          <iframe
                            src={
                              selectedIntervention.intervention_bill_path &&
                              billSrcMap
                            }
                            title="PDF Viewer"
                            className="mt-4 h-[400px] w-full border md:h-[700px] md:w-[700px]"
                          />
                          <div className="mt-2 flex items-center justify-center gap-10">
                            <button
                              onClick={() => setOpenBillDialog(false)}
                              className="border-orangeDK text-orangeDK rounded-full border px-5 py-2"
                            >
                              Fermer
                            </button>
                            <button
                              className="rounded-full bg-red-500 px-10 py-2 text-white"
                              onClick={() =>
                                handleBillDelete(
                                  selectedIntervention.intervention_bill_path,
                                )
                              }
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
                        onClick={() =>
                          handleBillDelete(
                            selectedIntervention.intervention_bill_path,
                          )
                        }
                      >
                        <TrashIcon className="hover:text-greenDK w-7 text-white" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="group relative">
                  <img
                    src={
                      selectedIntervention.intervention_bill_path && billSrcMap
                    }
                    alt={selectedIntervention.intervention_bill_path}
                    className="aspect-square max-h-52 w-full"
                  />
                  <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={() => toggleLightboxOnSlide(0)}
                    >
                      <MagnifyingGlassIcon className="hover:text-greenDK w-7 text-white" />
                    </button>

                    {/* // temp-error-type-fix? */}
                    <button
                      type="button"
                      onClick={() =>
                        handleBillDelete(
                          selectedIntervention.intervention_bill_path,
                        )
                      }
                    >
                      <TrashIcon className="hover:text-greenDK w-7 text-white" />
                    </button>
                  </div>
                </div>
              ))}

            {selectedIntervention.intervention_bill_path && (
              <FsLightbox
                toggler={lightboxController.toggler}
                sources={[
                  selectedIntervention.intervention_bill_path && billSrcMap,
                ]}
                types={[...new Array(1).fill('image')]}
                slide={lightboxController.slide}
              />
            )}

            <div className="hover:text-greenDK relative flex h-full w-full items-center justify-center border text-gray-500">
              <label
                className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 border p-2 text-center"
                htmlFor="type_update_input"
              >
                <PlusIcon className="w-7" />
                <span>Uploader la facture</span>
              </label>
              <input
                className="absolute left-0 top-0 z-10 h-full w-full cursor-pointer opacity-0"
                type="file"
                accept="image/*, application/pdf"
                id="update_input"
                multiple
                onChange={(e) => handleBillUpload(e)}
              />
            </div>
          </div>
          <button
            className="bg-greenDK mt-2 w-fit rounded-full px-5 py-2 text-white"
            onClick={validateInterventionBill}
          >
            Envoyer
          </button>
        </div>
      )}

      {isInterventionNeedValidation() && (
        <div className="border-greenDK shadow-shadowDK mb-8 flex flex-col justify-start gap-6 rounded-lg border-l-4 p-4">
          <header className="flex flex-col items-center">
            <h3 className="text-greenDK text-2xl">
              {selectedIntervention.tenant_file_id
                ? "Date d'intervention proposée par le locataire"
                : "La date de l'intervention a été communiqué"}
            </h3>

            <p className="text-lg">Vous pouvez la modifier si nécessaire</p>
            <div className="mt-2 flex items-center gap-2">
              <input
                type="datetime-local"
                name="intervention_date"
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

          {selectedIntervention.tenant_file_id ? (
            <div className="flex flex-col items-center border-t pt-5">
              <h3 className="text-greenDK text-2xl">
                Le locataire validera la fin de l'intervention, et pourra
                partager des photos
              </h3>
              <p className="text-lg">
                Vous pourrez vous en occuper si nécessaire
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center border-t pt-5">
              <h3 className="text-greenDK text-2xl">
                Confirmer la réalisation et envoyer des photos
              </h3>
            </div>
          )}
          <h3 className="text-greenDK text-2xl">Visuels de la réalisation</h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {/* // temp-error-type-fix? */}
            {selectedIntervention.realisation_medias &&
              selectedIntervention.realisation_medias.map(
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
                          onClick={() => toggleLightboxOnSlide(index)}
                        >
                          <MagnifyingGlassIcon className="hover:text-greenDK w-7 text-white" />
                        </button>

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
                  ),
              )}

            {/* // temp-error-type-fix? */}
            {selectedIntervention.realisation_medias && (
              <FsLightbox
                toggler={lightboxController.toggler}
                sources={[
                  ...selectedIntervention.realisation_medias.map(
                    (media: MediaWithDescription) =>
                      media.filepath && realisationMediaSrcMap[media.filepath],
                  ),
                ]}
                types={[
                  ...new Array(
                    selectedIntervention.realisation_medias.length,
                  ).fill('image'),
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

      {isInterventionComingSoon() && (
        <div className="border-greenDK shadow-shadowDK mb-8 flex flex-col items-center justify-start gap-6 rounded-lg border-l-4 p-4 text-center">
          {selectedIntervention.tenant_file_id ? (
            <header className="flex flex-col gap-2">
              <h3 className="text-greenDK text-2xl">
                En attente d'une proposition de date par le locataire
              </h3>
            </header>
          ) : (
            <header className="flex flex-col gap-2">
              <h3 className="text-greenDK text-2xl">
                Veuillez communiquez la date de l'intervention
              </h3>

              <div className="mt-2 flex items-center gap-2">
                <input
                  type="datetime-local"
                  name="intervention_date"
                  value={formatDateTimeFromDbToInput(
                    selectedIntervention.intervention_datetime
                      ? selectedIntervention.intervention_datetime
                      : interventionDate,
                  )}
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
          )}
        </div>
      )}

      {isQuotationNeedValidation() && (
        <div className="border-greenDK shadow-shadowDK mb-8  flex flex-col justify-start gap-6 rounded-lg border-l-4 p-4 text-center">
          <header>
            <h3 className="text-greenDK text-2xl">
              Ces devis ont bien été envoyés au propriétaire
            </h3>
          </header>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {selectedIntervention.quotations &&
              selectedIntervention.quotations.map((quotation, index: number) =>
                isPdf(quotation?.filepath) ? (
                  <div>
                    <div
                      key={`intervention_quotations-${quotation?.description}-${quotation?.filepath}`}
                      className="group relative"
                    >
                      <iframe
                        src={
                          quotation?.filepath &&
                          quotationsSrcMap[quotation?.filepath]
                        }
                        title="PDF Viewer"
                        className="aspect-square max-h-52 w-full"
                      />
                      <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                        <Dialog
                          open={openQuotationDialog === index}
                          onOpenChange={() => setOpenQuotationDialog(null)}
                        >
                          <button onClick={() => setOpenQuotationDialog(index)}>
                            <MagnifyingGlassIcon className="hover:text-greenDK w-7 cursor-pointer text-white" />
                          </button>
                          <DialogContent className="flex flex-col items-center md:max-w-fit">
                            <iframe
                              src={
                                quotation?.filepath &&
                                quotationsSrcMap[quotation?.filepath]
                              }
                              title="PDF Viewer"
                              className="mt-4 h-[400px] w-full border md:h-[700px] md:w-[700px]"
                            />
                            <div className="mt-2 flex items-center justify-center gap-10">
                              <button
                                onClick={() => setOpenQuotationDialog(null)}
                                className="border-orangeDK text-orangeDK rounded-full border px-5 py-2"
                              >
                                Fermer
                              </button>
                              <button
                                className="rounded-full bg-red-500 px-10 py-2 text-white"
                                onClick={() =>
                                  handleQuotationsDelete(quotation?.filepath)
                                }
                              >
                                Supprimer
                              </button>
                            </div>
                          </DialogContent>
                        </Dialog>

                        <button
                          type="button"
                          onClick={() => {
                            quotation?.filepath
                              ? handleQuotationsDelete(quotation?.filepath)
                              : null;
                          }}
                        >
                          <TrashIcon className="hover:text-greenDK w-7 text-white" />
                        </button>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap justify-between gap-4">
                      <button
                        onClick={() => setOpenQuotationDialog(index)}
                        className="border-greenDK text-greenDK rounded-full border px-5 py-2"
                      >
                        Voir
                      </button>
                      <button
                        className="rounded-full bg-red-500 px-10 py-2 text-white"
                        onClick={() =>
                          handleQuotationsDelete(quotation?.filepath)
                        }
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div
                      key={`intervention_quotations-${quotation?.description}-${quotation?.filepath}`}
                      className="group relative"
                    >
                      <img
                        src={
                          quotation?.filepath &&
                          quotationsSrcMap[quotation?.filepath]
                        }
                        alt={quotation?.filepath}
                        className="aspect-square max-h-52 w-full"
                      />
                      <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                        <button
                          type="button"
                          onClick={() =>
                            setQuotationLightboxController({
                              toggler: !quotationLightboxController.toggler,
                              slide: index + 1,
                            })
                          }
                        >
                          <MagnifyingGlassIcon className="hover:text-greenDK w-7 text-white" />
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            quotation?.filepath
                              ? handleQuotationsDelete(quotation?.filepath)
                              : null;
                          }}
                        >
                          <TrashIcon className="hover:text-greenDK w-7 text-white" />
                        </button>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap justify-between gap-4">
                      <button
                        className="border-greenDK text-greenDK rounded-full border px-5 py-2"
                        onClick={() =>
                          setQuotationLightboxController({
                            toggler: !quotationLightboxController.toggler,
                            slide: index + 1,
                          })
                        }
                      >
                        Voir
                      </button>
                      <button
                        className="rounded-full bg-red-500 px-10 py-2 text-white"
                        onClick={() =>
                          handleQuotationsDelete(quotation?.filepath)
                        }
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                ),
              )}

            {selectedIntervention.quotations && (
              <FsLightbox
                toggler={quotationLightboxController.toggler}
                sources={[
                  ...selectedIntervention.quotations.map(
                    (quotation) =>
                      quotation?.filepath &&
                      quotationsSrcMap[quotation?.filepath],
                  ),
                ]}
                types={[
                  ...new Array(selectedIntervention.quotations.length).fill(
                    'image',
                  ),
                ]}
                slide={quotationLightboxController.slide}
              />
            )}

            <div className="hover:text-greenDK relative flex h-full w-full items-center justify-center border text-gray-500">
              <label
                className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 border p-2 text-center"
                htmlFor="type_update_input"
              >
                <PlusIcon className="w-7" />
                <span>Soumettre un devis</span>
              </label>
              <input
                className="absolute left-0 top-0 z-10 h-full w-full cursor-pointer opacity-0"
                type="file"
                accept="image/*, application/pdf"
                id="update_input"
                multiple
                onChange={(e) => handleQuotationsUpload(e)}
              />
            </div>
          </div>
        </div>
      )}

      {isQuotationComingSoon() && (
        <div className="border-greenDK shadow-shadowDK mb-8  flex flex-col justify-start gap-6 rounded-lg border-l-4 p-4 text-center">
          <header>
            <h3 className="text-greenDK text-2xl">
              Veuillez soumettre des devis au propriétaire
            </h3>
          </header>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {selectedIntervention.quotations &&
              selectedIntervention.quotations.map(
                (quotation, index: number) => (
                  <div
                    key={`intervention_quotations-${quotation?.description}-${quotation?.filepath}`}
                    className="group relative"
                  >
                    <img
                      src={
                        quotation?.filepath &&
                        quotationsSrcMap[quotation?.filepath]
                      }
                      alt={quotation?.filepath}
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
                          quotation?.filepath
                            ? handleQuotationsDelete(quotation?.filepath)
                            : null;
                        }}
                      >
                        <TrashIcon className="hover:text-greenDK w-7 text-white" />
                      </button>
                    </div>
                  </div>
                ),
              )}

            {selectedIntervention.quotations && (
              <FsLightbox
                toggler={lightboxController.toggler}
                sources={[
                  ...selectedIntervention.quotations.map(
                    (quotation) =>
                      quotation?.filepath &&
                      quotationsSrcMap[quotation?.filepath],
                  ),
                ]}
                types={[
                  ...new Array(selectedIntervention.quotations.length).fill(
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
                <span>Soumettre un devis</span>
              </label>
              <input
                className="absolute left-0 top-0 z-10 h-full w-full cursor-pointer opacity-0"
                type="file"
                accept="image/*, application/pdf"
                id="update_input"
                multiple
                onChange={(e) => handleQuotationsUpload(e)}
              />
            </div>
          </div>
        </div>
      )}

      {selectedIntervention.intervention_bill_status &&
        selectedIntervention.intervention_bill_owner_validation === null && (
          <div className="shadow-shadowDK mb-7 flex w-fit flex-col gap-4 rounded-lg p-6">
            <header className="text-greenDK">
              <h3 className="text-2xl">Facture</h3>
            </header>

            <div className="grid w-fit grid-cols-2 gap-4">
              {selectedIntervention.intervention_bill_path &&
                (isPdf(selectedIntervention.intervention_bill_path) ? (
                  <div>
                    <div className="group relative">
                      <iframe
                        src={
                          selectedIntervention.intervention_bill_path &&
                          billSrcMap
                        }
                        title="PDF Viewer"
                        className="aspect-square max-h-52 w-full"
                      />
                      <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                        <Dialog
                          open={openBillDialog}
                          onOpenChange={setOpenBillDialog}
                        >
                          <button
                            onClick={() => setOpenBillDialog(!openBillDialog)}
                          >
                            <MagnifyingGlassIcon className="hover:text-greenDK w-7 cursor-pointer text-white" />
                          </button>
                          <DialogContent className="flex flex-col items-center md:max-w-fit">
                            <iframe
                              src={
                                selectedIntervention.intervention_bill_path &&
                                billSrcMap
                              }
                              title="PDF Viewer"
                              className="mt-4 h-[400px] w-full border md:h-[700px] md:w-[700px]"
                            />
                            <div className="mt-2 flex items-center justify-center gap-10">
                              <button
                                onClick={() => setOpenBillDialog(false)}
                                className="border-orangeDK text-orangeDK rounded-full border px-5 py-2"
                              >
                                Fermer
                              </button>
                              <button
                                className="rounded-full bg-red-500 px-10 py-2 text-white"
                                onClick={() =>
                                  handleBillDelete(
                                    selectedIntervention.intervention_bill_path,
                                  )
                                }
                              >
                                Supprimer
                              </button>
                            </div>
                          </DialogContent>
                        </Dialog>

                        <button
                          type="button"
                          onClick={() =>
                            handleBillDelete(
                              selectedIntervention.intervention_bill_path,
                            )
                          }
                        >
                          <TrashIcon className="hover:text-greenDK w-7 text-white" />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="group relative">
                    <img
                      src={
                        selectedIntervention.intervention_bill_path &&
                        billSrcMap
                      }
                      alt={selectedIntervention.intervention_bill_path}
                      className="aspect-square max-h-52 w-full"
                    />
                    <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                      <button
                        type="button"
                        onClick={() => toggleLightboxOnSlide(0)}
                      >
                        <MagnifyingGlassIcon className="hover:text-greenDK w-7 text-white" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleBillDelete(
                            selectedIntervention.intervention_bill_path,
                          )
                        }
                      >
                        <TrashIcon className="hover:text-greenDK w-7 text-white" />
                      </button>
                    </div>
                  </div>
                ))}

              {selectedIntervention.intervention_bill_path && (
                <FsLightbox
                  toggler={lightboxController.toggler}
                  sources={[
                    selectedIntervention.intervention_bill_path && billSrcMap,
                  ]}
                  types={[...new Array(1).fill('image')]}
                  slide={lightboxController.slide}
                />
              )}

              <div className="hover:text-greenDK relative flex h-full w-full items-center justify-center border text-gray-500">
                <label
                  className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 border p-2 text-center"
                  htmlFor="type_update_input"
                >
                  <PlusIcon className="w-7" />
                  <span>Uploader la facture</span>
                </label>
                <input
                  className="absolute left-0 top-0 z-10 h-full w-full cursor-pointer opacity-0"
                  type="file"
                  accept="image/*, application/pdf"
                  id="update_input"
                  multiple
                  onChange={(e) => handleBillUpload(e)}
                />
              </div>
            </div>
          </div>
        )}

      {selectedIntervention.intervention_status && (
        <div className="shadow-shadowDK mb-7 flex flex-col gap-4 rounded-lg p-6">
          <header className="text-greenDK">
            <h3 className="text-2xl">Visuels de la réalisation</h3>
          </header>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {selectedIntervention.realisation_medias &&
              selectedIntervention.realisation_medias.map(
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

            {selectedIntervention.realisation_medias && (
              <FsLightbox
                toggler={lightboxController.toggler}
                sources={[
                  ...selectedIntervention.realisation_medias.map(
                    (media: MediaWithDescription) =>
                      media.filepath && realisationMediaSrcMap[media.filepath],
                  ),
                ]}
                types={[
                  ...new Array(
                    selectedIntervention.realisation_medias.length,
                  ).fill('image'),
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
        </div>
      )}

      {selectedIntervention.quotation_owner_validation && (
        <div className="shadow-shadowDK mb-7 flex w-fit flex-col gap-4 rounded-lg p-6">
          <header className="text-greenDK">
            <h3 className="text-2xl">Devis</h3>
          </header>

          <div className="w-fit">
            {selectedIntervention.quotations
              .filter((quotation) => quotation.status === true)
              .map((quotation, index) =>
                isPdf(quotation?.filepath) ? (
                  <div
                    key={`intervention_quotations-${quotation?.description}-${quotation?.filepath}`}
                    className="flex flex-col items-center justify-center"
                  >
                    <div className="group relative">
                      <iframe
                        src={
                          quotation?.filepath &&
                          quotationsSrcMap[quotation?.filepath]
                        }
                        title="PDF Viewer"
                        className="aspect-square max-h-52 w-full"
                      />
                      <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                        <Dialog
                          open={openQuotationDialog}
                          onOpenChange={setOpenQuotationDialog}
                        >
                          <button onClick={() => setOpenQuotationDialog(index)}>
                            <MagnifyingGlassIcon className="hover:text-greenDK w-7 cursor-pointer text-white" />
                          </button>
                          <DialogContent className="flex flex-col items-center md:max-w-fit">
                            <iframe
                              src={
                                quotation?.filepath &&
                                quotationsSrcMap[quotation?.filepath]
                              }
                              title="PDF Viewer"
                              className="mt-4 h-[400px] w-full border md:h-[700px] md:w-[700px]"
                            />
                          </DialogContent>
                        </Dialog>
                      </div>
                      <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                        <button onClick={() => setOpenQuotationDialog(true)}>
                          <MagnifyingGlassIcon className="hover:text-greenDK w-7 text-white" />
                        </button>
                      </div>
                    </div>

                    <button
                      className="border-greenDK text-greenDK mt-4 rounded-full border px-5 py-2"
                      onClick={() => setOpenQuotationDialog(true)}
                    >
                      Voir le devis sélectionné
                    </button>
                  </div>
                ) : (
                  <div
                    key={`intervention_quotations-${quotation?.description}-${quotation?.filepath}`}
                  >
                    <div className="group relative">
                      <img
                        src={
                          quotation?.filepath &&
                          quotationsSrcMap[quotation?.filepath]
                        }
                        alt={quotation?.filepath}
                        className="aspect-square max-h-52 w-full"
                      />
                      <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedQuotationLightboxController({
                              toggler:
                                !selectedQuotationLightboxController.toggler,
                              slide: index + 1,
                            })
                          }
                        >
                          <MagnifyingGlassIcon className="hover:text-greenDK w-7 text-white" />
                        </button>
                      </div>
                    </div>

                    <button
                      className="border-greenDK text-greenDK mt-4 rounded-full border px-5 py-2"
                      onClick={() =>
                        setSelectedQuotationLightboxController({
                          toggler: !selectedQuotationLightboxController.toggler,
                          slide: 1,
                        })
                      }
                    >
                      Voir le devis sélectionné
                    </button>
                  </div>
                ),
              )}

            {selectedIntervention.quotations && (
              <FsLightbox
                toggler={selectedQuotationLightboxController.toggler}
                sources={[
                  ...selectedIntervention.quotations
                    .filter((quotation) => quotation.status === true)
                    .map(
                      (quotation) =>
                        quotation?.filepath &&
                        quotationsSrcMap[quotation?.filepath],
                    ),
                ]}
                types={[
                  ...new Array(
                    selectedIntervention.quotations.filter(
                      (quotation) => quotation.status === true,
                    ).length,
                  ).fill('image'),
                ]}
                slide={selectedQuotationLightboxController.slide}
              />
            )}
          </div>
        </div>
      )}

      <div className="shadow-shadowDK flex flex-col gap-4 rounded-lg p-6">
        <header className="text-greenDK">
          <h3 className="text-2xl">Visuels de l'incidents</h3>
        </header>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {selectedIntervention.intervention_medias &&
            selectedIntervention.intervention_medias.map(
              (media: MediaWithDescription, index: number) => (
                <div
                  key={`intervention_medias-${media.description}-${media.filepath}`}
                  className="group relative"
                >
                  <img
                    src={
                      media.filepath && interventionMediaSrcMap[media.filepath]
                    }
                    alt={media.filepath}
                    className="aspect-square max-h-52 w-full"
                  />
                  <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={() =>
                        setInterventionLightboxController({
                          toggler: !interventionLightboxController.toggler,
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

          {selectedIntervention.intervention_medias && (
            <FsLightbox
              toggler={interventionLightboxController.toggler}
              sources={[
                ...selectedIntervention.intervention_medias.map(
                  (media: MediaWithDescription) =>
                    media.filepath && interventionMediaSrcMap[media.filepath],
                ),
              ]}
              types={[
                ...new Array(
                  selectedIntervention.intervention_medias.length,
                ).fill('image'),
              ]}
              slide={interventionLightboxController.slide}
            />
          )}
        </div>
      </div>
      {selectedIntervention.review_status === null ||
      selectedIntervention.review_status === false ? (
        <button
          className="bg-greenDK mt-4 w-fit rounded-full px-4 py-2 text-white"
          onClick={startInterventionReview}
        >
          Commencer le traitement de l'intervention
        </button>
      ) : null}
    </div>
  ) : (
    <div>{t('Loading intervention...')}</div>
  );
};
