'use client';

import { ReactElement, useEffect, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

import {
  Tenants,
  deleteTenantDocumentMediaFile,
  downloadTenantDocumentMediaFile,
  getTenant,
  updateTenant,
  uploadTenantDocumentMediaFiles,
} from '@/services/client/tenant-service';
import { TenantInfosForm } from '@/components/views/tenant-files/tenant-forms/tenant-infos-form';
import { TenantTypes } from '@/types/database/tenant/tenant-types';
import { TenantNationalities } from '@/types/database/tenant/tenant-nationalities';
import {
  Guarantors,
  getGuarantor,
  updateGuarantor,
  uploadGuarantorDocumentMediaFiles,
  deleteGuarantorDocumentMediaFile,
  downloadGuarantorDocumentMediaFile,
} from '@/services/client/guarantor-service';
import {
  INITIAL_TENANT_FORM,
  TENANT_DOCUMENTS_MEDIAS_STATIC_DATA,
  tenantNationalitiesData,
  tenantResidencePermitDurationsData,
  tenantSituationsData,
  tenantTypesData,
} from '@/lib/TenantUtils';
import {
  GUARANTOR_DOCUMENTS_MEDIAS_STATIC_DATA,
  INITIAL_GUARANTOR_FORM,
  guarantorNationalitiesData,
  guarantorResidencePermitDurationsData,
  guarantorSituationsData,
  guarantorTypesData,
} from '@/lib/GuarantorUtils';
import { GuarantorInfosForm } from '@/components/views/tenant-files/guarantor-forms/guarantor-infos-form';
import { GuarantorNationalities } from '@/types/database/guarantor/guarantor-nationalities';
import { GuarantorTypes } from '@/types/database/guarantor/guarantor-types';

import { MediaWithDescription } from '@/types/database/MediaWithDescription';
import { ApplicantDocumentMediaFile } from '@/components/views/tenant-files/applicant-document-media';
import { TenantDocumentsFolders } from '@/types/database/tenant/tenant-documents-folders';
import { GuarantorDocumentsFolders } from '@/types/database/guarantor/guarantor-documents-folders';
import { LeaveCurrentPageModal } from '@/components/ui/custom/modals/leave-current-page-modal';

export const ApplicantInfosDetailsPage = () => {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const guarantor = searchParams?.get('guarantor');

  // Applicant forms
  // const [currentTenantForm, setCurrentTenantForm] = useState<Tenants["Insert"]>({
  //   ...INITIAL_TENANT_FORM,
  // });
  const [currentTenantForm, setCurrentTenantForm] = useState<any>({
    ...INITIAL_TENANT_FORM,
  });
  // const [currentGuarantorForm, setCurrentGuarantorForm] = useState<Guarantors["Insert"]>({
  //   ...INITIAL_GUARANTOR_FORM,
  // });
  const [currentGuarantorForm, setCurrentGuarantorForm] = useState<any>({
    ...INITIAL_GUARANTOR_FORM,
  });

  // Applicant selectable cards data
  const [tenantTypes, setTenantTypes] = useState(tenantTypesData);
  const [tenantSituations, setTenantSituations] =
    useState(tenantSituationsData);
  const [tenantNationalities, setTenantNationalities] = useState(
    tenantNationalitiesData,
  );
  const [tenantResidencePermitDurations, setTenantResidencePermitDurations] =
    useState(tenantResidencePermitDurationsData);
  const [guarantorTypes, setGuarantorTypes] = useState(guarantorTypesData);
  const [guarantorSituations, setGuarantorSituations] = useState(
    guarantorSituationsData,
  );
  const [guarantorNationalities, setGuarantorNationalities] = useState(
    guarantorNationalitiesData,
  );
  const [
    guarantorResidencePermitDurations,
    setGuarantorResidencePermitDurations,
  ] = useState(guarantorResidencePermitDurationsData);

  // Applicant documents medias displaying
  const [identityCardMediaSrcMap, setIdentityCardMediaSrcMap] = useState<{
    [filepath: string]: string;
  }>({});
  const [proofOfResidenceMediaSrcMap, setProofOfResidenceMediaSrcMap] =
    useState<{ [filepath: string]: string }>({});
  const [workCertificateMediaSrcMap, setWorkCertificateMediaSrcMap] = useState<{
    [filepath: string]: string;
  }>({});
  const [proofOfIncomeMediaSrcMap, setProofOfIncomeMediaSrcMap] = useState<{
    [filepath: string]: string;
  }>({});
  const [taxNoticeMediaSrcMap, setTaxNoticeMediaSrcMap] = useState<{
    [filepath: string]: string;
  }>({});
  const [otherDocumentMediaSrcMap, setOtherDocumentMediaSrcMap] = useState<{
    [filepath: string]: string;
  }>({});
  const [warrantyCertificateMediaSrcMap, setWarrantyCertificateMediaSrcMap] =
    useState<{ [filepath: string]: string }>({});

  // Tenant documents medias missing
  const [missingTenantDocuments, setMissingTenantDocuments] = useState({
    showIdentityCardInput: false,
    identityCardInput: currentTenantForm.identity_card_medias_missing,
    showProofOfResidenceInput: false,
    proofOfResidenceInput: currentTenantForm.proof_of_residence_medias_missing,
    showWorkCertificateInput: false,
    workCertificateInput: currentTenantForm.work_certificate_medias_missing,
    showProofOfIncomeInput: false,
    proofOfIncomeInput: currentTenantForm.proof_of_income_medias_missing,
    showTaxNoticeInput: false,
    taxNoticeInput: currentTenantForm.tax_notice_medias_missing,
    showOtherDocumentInput: false,
    otherDocumentInput: currentTenantForm.other_document_medias_missing,
  });

  // Guarantor documents medias missing
  const [missingGuarantorDocuments, setMissingGuarantorDocuments] = useState({
    showIdentityCardInput: false,
    identityCardInput: currentGuarantorForm.identity_card_medias_missing,
    showProofOfResidenceInput: false,
    proofOfResidenceInput:
      currentGuarantorForm.proof_of_residence_medias_missing,
    showWorkCertificateInput: false,
    workCertificateInput: currentGuarantorForm.work_certificate_medias_missing,
    showProofOfIncomeInput: false,
    proofOfIncomeInput: currentGuarantorForm.proof_of_income_medias_missing,
    showTaxNoticeInput: false,
    taxNoticeInput: currentGuarantorForm.tax_notice_medias_missing,
    showOtherDocumentInput: false,
    otherDocumentInput: currentGuarantorForm.other_document_medias_missing,
    showWarrantyCertificateInput: false,
    warrantyCertificateInput:
      currentGuarantorForm.warranty_certificate_medias_missing,
  });

  // Others
  const [triggerUpdate, setTriggerUpdate] = useState(false);
  const [numberOfIncompleteDocuments, setNumberOfIncompleteDocuments] =
    useState(0);
  const [applicantFileIsComplete, setApplicantFileIsComplete] = useState(false);
  const [leaveCurrentPageModal, setLeaveCurrentPageModal] = useState({
    displayModal: false,
  });

  useEffect(() => {
    if (!params?.applicantId) {
      return;
    }

    _initialLoad(guarantor, params.applicantId);
  }, [params?.applicantId]);

  useEffect(() => {
    if (guarantor !== 'false') {
      return;
    }

    // Set selectable cards data
    setTenantTypes((prevState) =>
      prevState.map((tenantType) => ({
        ...tenantType,
        selected: tenantType.name === currentTenantForm.tenant_type,
      })),
    );
    setTenantSituations((prevState) =>
      prevState.map((tenantSituation) => ({
        ...tenantSituation,
        selected: tenantSituation.name === currentTenantForm.tenant_situation,
      })),
    );
    setTenantNationalities((prevState) =>
      prevState.map((tenantNationality) => ({
        ...tenantNationality,
        selected: tenantNationality.name === currentTenantForm.nationality,
      })),
    );
    setTenantResidencePermitDurations((prevState) =>
      prevState.map((tenantResidencePermitDuration) => ({
        ...tenantResidencePermitDuration,
        selected:
          tenantResidencePermitDuration.name ===
          currentTenantForm.residence_permit_duration,
      })),
    );

    // Fetch documents medias files src
    if (
      currentTenantForm.identity_card_medias &&
      currentTenantForm.identity_card_medias.length > 0
    ) {
      fetchDocumentMediasFileSrc(
        currentTenantForm.identity_card_medias,
        TenantDocumentsFolders.IDENTITY_CARD,
      );
    } else if (
      currentTenantForm.proof_of_residence_medias &&
      currentTenantForm.proof_of_residence_medias.length > 0
    ) {
      fetchDocumentMediasFileSrc(
        currentTenantForm.proof_of_residence_medias,
        TenantDocumentsFolders.PROOF_OF_RESIDENCE,
      );
    } else if (
      currentTenantForm.work_certificate_medias &&
      currentTenantForm.work_certificate_medias.length > 0
    ) {
      fetchDocumentMediasFileSrc(
        currentTenantForm.work_certificate_medias,
        TenantDocumentsFolders.WORK_CERTIFICATE,
      );
    } else if (
      currentTenantForm.proof_of_income_medias &&
      currentTenantForm.proof_of_income_medias.length > 0
    ) {
      fetchDocumentMediasFileSrc(
        currentTenantForm.proof_of_income_medias,
        TenantDocumentsFolders.PROOF_OF_INCOME,
      );
    } else if (
      currentTenantForm.tax_notice_medias &&
      currentTenantForm.tax_notice_medias.length > 0
    ) {
      fetchDocumentMediasFileSrc(
        currentTenantForm.tax_notice_medias,
        TenantDocumentsFolders.TAX_NOTICE,
      );
    } else if (
      currentTenantForm.other_document_medias &&
      currentTenantForm.other_document_medias.length > 0
    ) {
      fetchDocumentMediasFileSrc(
        currentTenantForm.other_document_medias,
        TenantDocumentsFolders.OTHER_DOCUMENT,
      );
    }

    // Set number of incomplete documents
    let _numberOfIncompleteDocuments = 0;

    if (currentTenantForm.tenant_type === TenantTypes.PERSON) {
      for (const attribute in currentTenantForm) {
        switch (attribute) {
          case 'identity_card_status':
            if (
              currentTenantForm[attribute] === false ||
              currentTenantForm[attribute] === null
            ) {
              _numberOfIncompleteDocuments++;
            }
            break;

          case 'proof_of_residence_status':
            if (
              currentTenantForm[attribute] === false ||
              currentTenantForm[attribute] === null
            ) {
              _numberOfIncompleteDocuments++;
            }
            break;

          case 'work_certificate_status':
            if (
              currentTenantForm[attribute] === false ||
              currentTenantForm[attribute] === null
            ) {
              _numberOfIncompleteDocuments++;
            }
            break;

          case 'proof_of_income_status':
            if (
              currentTenantForm[attribute] === false ||
              currentTenantForm[attribute] === null
            ) {
              _numberOfIncompleteDocuments++;
            }
            break;

          case 'tax_notice_status':
            if (
              currentTenantForm[attribute] === false ||
              currentTenantForm[attribute] === null
            ) {
              _numberOfIncompleteDocuments++;
            }
            break;

          default:
            break;
        }
      }
    } else if (currentTenantForm.tenant_type === TenantTypes.COMPANY) {
      for (const attribute in currentTenantForm) {
        switch (attribute) {
          case 'identity_card_status':
            if (
              currentTenantForm[attribute] === false ||
              currentTenantForm[attribute] === null
            ) {
              _numberOfIncompleteDocuments++;
            }
            break;

          case 'other_document_status':
            if (
              currentTenantForm[attribute] === false ||
              currentTenantForm[attribute] === null
            ) {
              _numberOfIncompleteDocuments++;
            }
            break;

          default:
            break;
        }
      }
    }
    // // console.log("numberOfIncompleteDocuments", _numberOfIncompleteDocuments);
    setNumberOfIncompleteDocuments(_numberOfIncompleteDocuments);

    handleApplicantFileStatus();
  }, [currentTenantForm]);

  useEffect(() => {
    if (guarantor !== 'true') {
      return;
    }

    // Set selectable cards data
    setGuarantorTypes((prevState) =>
      prevState.map((guarantorType) => ({
        ...guarantorType,
        selected: guarantorType.name === currentGuarantorForm.guarantor_type,
      })),
    );
    setGuarantorSituations((prevState) =>
      prevState.map((guarantorSituation) => ({
        ...guarantorSituation,
        selected:
          guarantorSituation.name === currentGuarantorForm.guarantor_situation,
      })),
    );
    setGuarantorNationalities((prevState) =>
      prevState.map((guarantorNationality) => ({
        ...guarantorNationality,
        selected:
          guarantorNationality.name === currentGuarantorForm.nationality,
      })),
    );
    setGuarantorResidencePermitDurations((prevState) =>
      prevState.map((guarantorResidencePermitDuration) => ({
        ...guarantorResidencePermitDuration,
        selected:
          guarantorResidencePermitDuration.name ===
          currentGuarantorForm.residence_permit_duration,
      })),
    );

    // Fetch documents medias files src
    if (
      currentGuarantorForm.identity_card_medias &&
      currentGuarantorForm.identity_card_medias.length > 0
    ) {
      fetchGuarantorDocumentMediasFileSrc(
        currentGuarantorForm.identity_card_medias,
        GuarantorDocumentsFolders.IDENTITY_CARD,
      );
    } else if (
      currentGuarantorForm.proof_of_residence_medias &&
      currentGuarantorForm.proof_of_residence_medias.length > 0
    ) {
      fetchGuarantorDocumentMediasFileSrc(
        currentGuarantorForm.proof_of_residence_medias,
        GuarantorDocumentsFolders.PROOF_OF_RESIDENCE,
      );
    } else if (
      currentGuarantorForm.work_certificate_medias &&
      currentGuarantorForm.work_certificate_medias.length > 0
    ) {
      fetchGuarantorDocumentMediasFileSrc(
        currentGuarantorForm.work_certificate_medias,
        GuarantorDocumentsFolders.WORK_CERTIFICATE,
      );
    } else if (
      currentGuarantorForm.proof_of_income_medias &&
      currentGuarantorForm.proof_of_income_medias.length > 0
    ) {
      fetchGuarantorDocumentMediasFileSrc(
        currentGuarantorForm.proof_of_income_medias,
        GuarantorDocumentsFolders.PROOF_OF_INCOME,
      );
    } else if (
      currentGuarantorForm.tax_notice_medias &&
      currentGuarantorForm.tax_notice_medias.length > 0
    ) {
      fetchGuarantorDocumentMediasFileSrc(
        currentGuarantorForm.tax_notice_medias,
        GuarantorDocumentsFolders.TAX_NOTICE,
      );
    } else if (
      currentGuarantorForm.other_document_medias &&
      currentGuarantorForm.other_document_medias.length > 0
    ) {
      fetchGuarantorDocumentMediasFileSrc(
        currentGuarantorForm.other_document_medias,
        GuarantorDocumentsFolders.OTHER_DOCUMENT,
      );
    } else if (
      currentGuarantorForm.warranty_certificate_medias &&
      currentGuarantorForm.warranty_certificate_medias.length > 0
    ) {
      fetchGuarantorDocumentMediasFileSrc(
        currentGuarantorForm.warranty_certificate_medias,
        GuarantorDocumentsFolders.WARRANTY_CERTIFICATE,
      );
    }

    // Set number of incomplete documents
    let _numberOfIncompleteDocuments = 0;

    if (currentGuarantorForm.guarantor_type === GuarantorTypes.PERSON) {
      for (const attribute in currentGuarantorForm) {
        switch (attribute) {
          case 'identity_card_status':
            if (
              currentGuarantorForm[attribute] === false ||
              currentGuarantorForm[attribute] === null
            ) {
              _numberOfIncompleteDocuments++;
            }
            break;

          case 'proof_of_residence_status':
            if (
              currentGuarantorForm[attribute] === false ||
              currentGuarantorForm[attribute] === null
            ) {
              _numberOfIncompleteDocuments++;
            }
            break;

          case 'work_certificate_status':
            if (
              currentGuarantorForm[attribute] === false ||
              currentGuarantorForm[attribute] === null
            ) {
              _numberOfIncompleteDocuments++;
            }
            break;

          case 'proof_of_income_status':
            if (
              currentGuarantorForm[attribute] === false ||
              currentGuarantorForm[attribute] === null
            ) {
              _numberOfIncompleteDocuments++;
            }
            break;

          case 'tax_notice_status':
            if (
              currentGuarantorForm[attribute] === false ||
              currentGuarantorForm[attribute] === null
            ) {
              _numberOfIncompleteDocuments++;
            }
            break;

          default:
            break;
        }
      }
    } else if (currentGuarantorForm.guarantor_type === GuarantorTypes.COMPANY) {
      for (const attribute in currentGuarantorForm) {
        switch (attribute) {
          case 'identity_card_status':
            if (
              currentGuarantorForm[attribute] === false ||
              currentGuarantorForm[attribute] === null
            ) {
              _numberOfIncompleteDocuments++;
            }
            break;

          case 'other_document_status':
            if (
              currentGuarantorForm[attribute] === false ||
              currentGuarantorForm[attribute] === null
            ) {
              _numberOfIncompleteDocuments++;
            }
            break;

          default:
            break;
        }
      }
    } else {
      for (const attribute in currentGuarantorForm) {
        switch (attribute) {
          case 'warranty_certificate_status':
            if (
              currentGuarantorForm[attribute] === false ||
              currentGuarantorForm[attribute] === null
            ) {
              _numberOfIncompleteDocuments++;
            }
            break;

          default:
            break;
        }
      }
    }

    // // console.log("numberOfIncompleteDocuments", _numberOfIncompleteDocuments);
    setNumberOfIncompleteDocuments(_numberOfIncompleteDocuments);

    handleApplicantFileStatus();
  }, [currentGuarantorForm]);

  useEffect(() => {
    if (guarantor === 'false' && triggerUpdate === true) {
      updateCurrentTenant();
      setTriggerUpdate(false);
    }
    if (guarantor === 'true' && triggerUpdate === true) {
      updateCurrentGuarantor();
      setTriggerUpdate(false);
    }
  }, [triggerUpdate, setTriggerUpdate]);

  async function _initialLoad(guarantor, applicantId) {
    if (guarantor === 'false') {
      getCurrentTenant(applicantId);
    } else {
      getCurrentGuarantor(applicantId);
    }
  }

  // Get current applicant
  async function getCurrentTenant(applicantId) {
    if (!params?.applicantId) {
      // // console.log("No applicantId");
      return;
    }

    const tenant = await getTenant({ tenantId: applicantId as string });

    if (!tenant) return;
    setCurrentTenantForm(tenant);
  }
  async function getCurrentGuarantor(applicantId) {
    if (!params?.applicantId) {
      // // console.log("No applicantId");
      return;
    }

    const guarantor = await getGuarantor({
      guarantorId: applicantId as string,
    });

    if (!guarantor) return;
    setCurrentGuarantorForm(guarantor);
  }

  // Fetch applicant document medias file src
  async function fetchDocumentMediasFileSrc(documentMedias, documentMediaName) {
    const documentMediasSrcByFilePath = await Promise.all([
      ...documentMedias.map(async (media: MediaWithDescription) => {
        if (!media.filepath) return;
        const mediaFileSrc = await getTenantDocumentMediaFileSrc(
          media.filepath,
        );
        return {
          filepath: media.filepath,
          src: mediaFileSrc,
        };
      }),
    ]);

    const documentMediasSrcMap = documentMediasSrcByFilePath.reduce(
      (acc, curr) => {
        return {
          ...acc,
          [curr.filepath]: curr.src,
        };
      },
      {} as { [filepath: string]: string },
    );

    if (documentMediaName === TenantDocumentsFolders.IDENTITY_CARD) {
      setIdentityCardMediaSrcMap(documentMediasSrcMap);
    } else if (
      documentMediaName === TenantDocumentsFolders.PROOF_OF_RESIDENCE
    ) {
      setProofOfResidenceMediaSrcMap(documentMediasSrcMap);
    } else if (documentMediaName === TenantDocumentsFolders.WORK_CERTIFICATE) {
      setWorkCertificateMediaSrcMap(documentMediasSrcMap);
    } else if (documentMediaName === TenantDocumentsFolders.PROOF_OF_INCOME) {
      setProofOfIncomeMediaSrcMap(documentMediasSrcMap);
    } else if (documentMediaName === TenantDocumentsFolders.TAX_NOTICE) {
      setTaxNoticeMediaSrcMap(documentMediasSrcMap);
    } else if (documentMediaName === TenantDocumentsFolders.OTHER_DOCUMENT) {
      setOtherDocumentMediaSrcMap(documentMediasSrcMap);
    }
  }
  async function fetchGuarantorDocumentMediasFileSrc(
    documentMedias,
    documentMediaName,
  ) {
    const documentMediasSrcByFilePath = await Promise.all([
      ...documentMedias.map(async (media: MediaWithDescription) => {
        if (!media.filepath) return;
        const mediaFileSrc = await getGuarantorDocumentMediaFileSrc(
          media.filepath,
        );
        return {
          filepath: media.filepath,
          src: mediaFileSrc,
        };
      }),
    ]);

    const documentMediasSrcMap = documentMediasSrcByFilePath.reduce(
      (acc, curr) => {
        return {
          ...acc,
          [curr.filepath]: curr.src,
        };
      },
      {} as { [filepath: string]: string },
    );

    if (documentMediaName === GuarantorDocumentsFolders.IDENTITY_CARD) {
      setIdentityCardMediaSrcMap(documentMediasSrcMap);
    } else if (
      documentMediaName === GuarantorDocumentsFolders.PROOF_OF_RESIDENCE
    ) {
      setProofOfResidenceMediaSrcMap(documentMediasSrcMap);
    } else if (
      documentMediaName === GuarantorDocumentsFolders.WORK_CERTIFICATE
    ) {
      setWorkCertificateMediaSrcMap(documentMediasSrcMap);
    } else if (
      documentMediaName === GuarantorDocumentsFolders.PROOF_OF_INCOME
    ) {
      setProofOfIncomeMediaSrcMap(documentMediasSrcMap);
    } else if (documentMediaName === GuarantorDocumentsFolders.TAX_NOTICE) {
      setTaxNoticeMediaSrcMap(documentMediasSrcMap);
    } else if (documentMediaName === GuarantorDocumentsFolders.OTHER_DOCUMENT) {
      setOtherDocumentMediaSrcMap(documentMediasSrcMap);
    } else if (
      documentMediaName === GuarantorDocumentsFolders.WARRANTY_CERTIFICATE
    ) {
      setWarrantyCertificateMediaSrcMap(documentMediasSrcMap);
    }
  }

  // Get applicant document media file
  async function getTenantDocumentMediaFileSrc(filepath: string) {
    const blob = await downloadTenantDocumentMediaFile(filepath).catch(
      () => new Blob(),
    );
    if (!blob) return;
    const file = new Blob([blob], { type: 'application/pdf' });
    const fileURL = URL.createObjectURL(file);

    return fileURL;
  }
  async function getGuarantorDocumentMediaFileSrc(filepath: string) {
    const blob = await downloadGuarantorDocumentMediaFile(filepath).catch(
      () => new Blob(),
    );
    if (!blob) return;
    const file = new Blob([blob], { type: 'application/pdf' });
    const fileURL = URL.createObjectURL(file);

    return fileURL;
  }

  // Handle applicant change
  function handleTenantChange(e) {
    const { name, value, id } = e.target;

    if (id === 'trial_period') {
      return setCurrentTenantForm((prevformDataPhysicalPerson) => ({
        ...prevformDataPhysicalPerson,
        trial_period: !prevformDataPhysicalPerson.trial_period,
      }));
    }
    setCurrentTenantForm((prevformData) => ({
      ...prevformData,
      [name]: value,
    }));
  }
  function handleGuarantorChange(e) {
    const { name, value, id } = e.target;

    if (id === 'trial_period') {
      return setCurrentGuarantorForm((prevformDataPhysicalPerson) => ({
        ...prevformDataPhysicalPerson,
        trial_period: !prevformDataPhysicalPerson.trial_period,
      }));
    }
    setCurrentGuarantorForm((prevformData) => ({
      ...prevformData,
      [name]: value,
    }));
  }

  // Handle selectable card
  function handleOnSelectableTenantCardClick(cardType, cardId) {
    switch (cardType) {
      case 'tenantType':
        setTenantTypes((prevState) => {
          const newState = prevState.map((tenantType) => {
            if (tenantType.id === cardId) {
              setCurrentTenantForm((prevForm) => ({
                ...prevForm,
                tenant_type: tenantType.name,
              }));
            }
            return {
              ...tenantType,
              selected: tenantType.id === cardId ? !tenantType.selected : false,
            };
          });
          return newState;
        });
        break;

      case 'tenantSituation':
        setTenantSituations((prevState) => {
          const newState = prevState.map((tenantSituation) => {
            if (tenantSituation.id === cardId) {
              setCurrentTenantForm((prevForm) => ({
                ...prevForm,
                tenant_situation: tenantSituation.name,
              }));
            }
            return {
              ...tenantSituation,
              selected:
                tenantSituation.id === cardId
                  ? !tenantSituation.selected
                  : false,
            };
          });
          return newState;
        });
        break;

      case 'tenantNationality':
        setTenantNationalities((prevState) => {
          const newState = prevState.map((tenantNationality) => {
            if (tenantNationality.id === cardId) {
              setCurrentTenantForm((prevForm) => ({
                ...prevForm,
                nationality: tenantNationality.name,
                residence_permit_duration:
                  tenantNationality.name === TenantNationalities.EU
                    ? null
                    : currentTenantForm.residence_permit_duration,
              }));
            }
            return {
              ...tenantNationality,
              selected:
                tenantNationality.id === cardId
                  ? !tenantNationality.selected
                  : false,
            };
          });
          return newState;
        });
        break;

      case 'tenantResidencePermitDuration':
        setTenantResidencePermitDurations((prevState) => {
          const newState = prevState.map((tenantResidencePermitDuration) => {
            if (tenantResidencePermitDuration.id === cardId) {
              setCurrentTenantForm((prevForm) => ({
                ...prevForm,
                residence_permit_duration: tenantResidencePermitDuration.name,
              }));
            }
            return {
              ...tenantResidencePermitDuration,
              selected:
                tenantResidencePermitDuration.id === cardId
                  ? !tenantResidencePermitDuration.selected
                  : false,
            };
          });
          return newState;
        });
        break;

      default:
        break;
    }
  }
  function handleOnSelectableGuarantorCardClick(cardType, cardId) {
    switch (cardType) {
      case 'guarantorType':
        setGuarantorTypes((prevState) => {
          const newState = prevState.map((guarantorType) => {
            if (guarantorType.id === cardId) {
              setCurrentGuarantorForm((prevForm) => ({
                ...prevForm,
                guarantor_type: guarantorType.name,
              }));
            }
            return {
              ...guarantorType,
              selected:
                guarantorType.id === cardId ? !guarantorType.selected : false,
            };
          });
          return newState;
        });
        break;

      case 'guarantorSituation':
        setGuarantorSituations((prevState) => {
          const newState = prevState.map((guarantorSituation) => {
            if (guarantorSituation.id === cardId) {
              setCurrentGuarantorForm((prevForm) => ({
                ...prevForm,
                guarantor_situation: guarantorSituation.name,
              }));
            }
            return {
              ...guarantorSituation,
              selected:
                guarantorSituation.id === cardId
                  ? !guarantorSituation.selected
                  : false,
            };
          });
          return newState;
        });
        break;

      case 'guarantorNationality':
        setGuarantorNationalities((prevState) => {
          const newState = prevState.map((guarantorNationality) => {
            if (guarantorNationality.id === cardId) {
              setCurrentGuarantorForm((prevForm) => ({
                ...prevForm,
                nationality: guarantorNationality.name,
                residence_permit_duration:
                  guarantorNationality.name === GuarantorNationalities.EU
                    ? null
                    : currentGuarantorForm.residence_permit_duration,
              }));
            }
            return {
              ...guarantorNationality,
              selected:
                guarantorNationality.id === cardId
                  ? !guarantorNationality.selected
                  : false,
            };
          });
          return newState;
        });
        break;

      case 'guarantorResidencePermitDuration':
        setGuarantorResidencePermitDurations((prevState) => {
          const newState = prevState.map((guarantorResidencePermitDuration) => {
            if (guarantorResidencePermitDuration.id === cardId) {
              setCurrentGuarantorForm((prevForm) => ({
                ...prevForm,
                residence_permit_duration:
                  guarantorResidencePermitDuration.name,
              }));
            }
            return {
              ...guarantorResidencePermitDuration,
              selected:
                guarantorResidencePermitDuration.id === cardId
                  ? !guarantorResidencePermitDuration.selected
                  : false,
            };
          });
          return newState;
        });
        break;

      default:
        break;
    }
  }

  // Handle Medias Upload
  async function handleTenantDocumentMediasUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    folderName,
  ) {
    if (!e.target.files) {
      return;
    }

    const files = Array.from(e.target.files);

    const _newDocumentMedias = await Promise.all(
      files.map(async (file, i) => {
        try {
          const uploadedFilePath = await uploadTenantDocumentMediaFiles(
            params?.applicantId as string,
            folderName,
            file,
          );

          return {
            filepath: uploadedFilePath,
            description: null,
          };
        } catch (error) {
          console.warn(`[${i}, ${file.name}] Image upload error: `, error);
          return null;
        }
      }),
    );

    const updateFormByFolderName = {
      [TenantDocumentsFolders.IDENTITY_CARD]: {
        identity_card_medias: [
          ...(currentTenantForm?.identity_card_medias || []),
          ..._newDocumentMedias,
        ],
        // identity_card_status: true,
        identity_card_medias_missing: null,
      },
      [TenantDocumentsFolders.PROOF_OF_RESIDENCE]: {
        proof_of_residence_medias: [
          ...(currentTenantForm?.proof_of_residence_medias || []),
          ..._newDocumentMedias,
        ],
        // proof_of_residence_status: true,
        proof_of_residence_medias_missing: null,
      },
      [TenantDocumentsFolders.WORK_CERTIFICATE]: {
        work_certificate_medias: [
          ...(currentTenantForm?.work_certificate_medias || []),
          ..._newDocumentMedias,
        ],
        // work_certificate_status: true,
        work_certificate_medias_missing: null,
      },
      [TenantDocumentsFolders.PROOF_OF_INCOME]: {
        proof_of_income_medias: [
          ...(currentTenantForm?.proof_of_income_medias || []),
          ..._newDocumentMedias,
        ],
        // proof_of_income_status: true,
        proof_of_income_medias_missing: null,
      },
      [TenantDocumentsFolders.TAX_NOTICE]: {
        tax_notice_medias: [
          ...(currentTenantForm?.tax_notice_medias || []),
          ..._newDocumentMedias,
        ],
        // tax_notice_status: true,
        tax_notice_medias_missing: null,
      },
      [TenantDocumentsFolders.OTHER_DOCUMENT]: {
        other_document_medias: [
          ...(currentTenantForm?.other_document_medias || []),
          ..._newDocumentMedias,
        ],
        // other_document_status: true,
        other_document_medias_missing: null,
      },
    };

    try {
      await updateTenant({
        tenantFileId: currentTenantForm.tenant_file_id,
        tenant: {
          ...currentTenantForm,
          ...updateFormByFolderName[folderName],
        },
      });

      getCurrentTenant(params?.applicantId);
    } catch (error) {
      console.error('handleTenantDocumentMediasUpload error: ', error);
    }
  }
  async function handleGuarantorDocumentMediasUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    folderName,
  ) {
    if (!e.target.files) {
      return;
    }

    const files = Array.from(e.target.files);

    const _newDocumentMedias = await Promise.all(
      files.map(async (file, i) => {
        try {
          const uploadedFilePath = await uploadGuarantorDocumentMediaFiles(
            params?.applicantId as string,
            folderName,
            file,
          );

          return {
            filepath: uploadedFilePath,
            description: null,
          };
        } catch (error) {
          console.warn(`[${i}, ${file.name}] Image upload error: `, error);
          return null;
        }
      }),
    );

    const updateFormByFolderName = {
      [GuarantorDocumentsFolders.IDENTITY_CARD]: {
        identity_card_medias: [
          ...(currentGuarantorForm?.identity_card_medias || []),
          ..._newDocumentMedias,
        ],
        // identity_card_status: true,
        identity_card_medias_missing: null,
      },
      [GuarantorDocumentsFolders.PROOF_OF_RESIDENCE]: {
        proof_of_residence_medias: [
          ...(currentGuarantorForm?.proof_of_residence_medias || []),
          ..._newDocumentMedias,
        ],
        // proof_of_residence_status: true,
        proof_of_residence_medias_missing: null,
      },
      [GuarantorDocumentsFolders.WORK_CERTIFICATE]: {
        work_certificate_medias: [
          ...(currentGuarantorForm?.work_certificate_medias || []),
          ..._newDocumentMedias,
        ],
        // work_certificate_status: true,
        work_certificate_medias_missing: null,
      },
      [GuarantorDocumentsFolders.PROOF_OF_INCOME]: {
        proof_of_income_medias: [
          ...(currentGuarantorForm?.proof_of_income_medias || []),
          ..._newDocumentMedias,
        ],
        // proof_of_income_status: true,
        proof_of_income_medias_missing: null,
      },
      [GuarantorDocumentsFolders.TAX_NOTICE]: {
        tax_notice_medias: [
          ...(currentGuarantorForm?.tax_notice_medias || []),
          ..._newDocumentMedias,
        ],
        // tax_notice_status: true,
        tax_notice_medias_missing: null,
      },
      [GuarantorDocumentsFolders.OTHER_DOCUMENT]: {
        other_document_medias: [
          ...(currentGuarantorForm?.other_document_medias || []),
          ..._newDocumentMedias,
        ],
        // other_document_status: true,
        other_document_medias_missing: null,
      },
      [GuarantorDocumentsFolders.WARRANTY_CERTIFICATE]: {
        warranty_certificate_medias: [
          ...(currentGuarantorForm?.warranty_certificate_medias || []),
          ..._newDocumentMedias,
        ],
        // warranty_certificate_status: true,
        warranty_certificate_medias_missing: null,
      },
    };

    try {
      await updateGuarantor({
        guarantor: {
          ...currentGuarantorForm,
          ...updateFormByFolderName[folderName],
        },
      });

      getCurrentGuarantor(params?.applicantId);
    } catch (error) {
      console.error('handleGuarantorDocumentMediasUpload error: ', error);
    }
  }

  // Handle Medias Delete

  async function handleGuarantorMediasDelete(
    filepath: string,
    documentMedias,
    documentMediasName,
  ) {
    try {
      const _toDeleteGuarantorDocumentMedia = documentMedias.find(
        (media: MediaWithDescription) => media.filepath === filepath,
      ) as MediaWithDescription;

      if (!_toDeleteGuarantorDocumentMedia) {
        return console.warn('No property media found');
      }

      if (!_toDeleteGuarantorDocumentMedia.filepath) return;
      await _toDeleteGuarantorDocumentMedia.filepath;

      if (documentMediasName === GuarantorDocumentsFolders.IDENTITY_CARD) {
        await updateGuarantor({
          guarantor: {
            ...currentGuarantorForm,
            identity_card_medias:
              currentGuarantorForm?.identity_card_medias?.filter(
                (media: MediaWithDescription) => media.filepath !== filepath,
              ),
            identity_card_status:
              currentGuarantorForm?.identity_card_medias?.filter(
                (media: MediaWithDescription) => media.filepath !== filepath,
              ).length === 0
                ? false
                : currentGuarantorForm.identity_card_status,
          },
        });
      } else if (
        documentMediasName === GuarantorDocumentsFolders.PROOF_OF_RESIDENCE
      ) {
        await updateGuarantor({
          guarantor: {
            ...currentGuarantorForm,
            proof_of_residence_medias:
              currentGuarantorForm?.proof_of_residence_medias?.filter(
                (media: MediaWithDescription) => media.filepath !== filepath,
              ),
            proof_of_residence_status:
              currentGuarantorForm?.proof_of_residence_medias?.filter(
                (media: MediaWithDescription) => media.filepath !== filepath,
              ).length === 0
                ? false
                : currentGuarantorForm.proof_of_residence_status,
          },
        });
      } else if (
        documentMediasName === GuarantorDocumentsFolders.WORK_CERTIFICATE
      ) {
        await updateGuarantor({
          guarantor: {
            ...currentGuarantorForm,
            work_certificate_medias:
              currentGuarantorForm?.work_certificate_medias?.filter(
                (media: MediaWithDescription) => media.filepath !== filepath,
              ),
            work_certificate_status:
              currentGuarantorForm?.work_certificate_medias?.filter(
                (media: MediaWithDescription) => media.filepath !== filepath,
              ).length === 0
                ? false
                : currentGuarantorForm.work_certificate_status,
          },
        });
      } else if (
        documentMediasName === GuarantorDocumentsFolders.PROOF_OF_INCOME
      ) {
        await updateGuarantor({
          guarantor: {
            ...currentGuarantorForm,
            proof_of_income_medias:
              currentGuarantorForm?.proof_of_income_medias?.filter(
                (media: MediaWithDescription) => media.filepath !== filepath,
              ),
            proof_of_income_status:
              currentGuarantorForm?.proof_of_income_medias?.filter(
                (media: MediaWithDescription) => media.filepath !== filepath,
              ).length === 0
                ? false
                : currentGuarantorForm.proof_of_income_status,
          },
        });
      } else if (documentMediasName === GuarantorDocumentsFolders.TAX_NOTICE) {
        await updateGuarantor({
          guarantor: {
            ...currentGuarantorForm,
            tax_notice_medias: currentGuarantorForm?.tax_notice_medias?.filter(
              (media: MediaWithDescription) => media.filepath !== filepath,
            ),
            tax_notice_status:
              currentGuarantorForm?.tax_notice_medias?.filter(
                (media: MediaWithDescription) => media.filepath !== filepath,
              ).length === 0
                ? false
                : currentGuarantorForm.tax_notice_status,
          },
        });
      } else if (
        documentMediasName === GuarantorDocumentsFolders.OTHER_DOCUMENT
      ) {
        await updateGuarantor({
          guarantor: {
            ...currentGuarantorForm,
            other_document_medias:
              currentGuarantorForm?.other_document_medias?.filter(
                (media: MediaWithDescription) => media.filepath !== filepath,
              ),
            other_document_status:
              currentGuarantorForm?.other_document_medias?.filter(
                (media: MediaWithDescription) => media.filepath !== filepath,
              ).length === 0
                ? false
                : currentGuarantorForm.other_document_status,
          },
        });
      } else if (
        documentMediasName === GuarantorDocumentsFolders.WARRANTY_CERTIFICATE
      ) {
        await updateGuarantor({
          guarantor: {
            ...currentGuarantorForm,
            warranty_certificate_medias:
              currentGuarantorForm?.warranty_certificate_medias?.filter(
                (media: MediaWithDescription) => media.filepath !== filepath,
              ),
            warranty_certificate_status:
              currentGuarantorForm?.warranty_certificate_medias?.filter(
                (media: MediaWithDescription) => media.filepath !== filepath,
              ).length === 0
                ? false
                : currentGuarantorForm.warranty_certificate_status,
          },
        });
      }

      getCurrentGuarantor(params?.applicantId);
    } catch (error) {
      console.error('handleGuarantorMediasDelete error: ', error);
    }
  }

  // Handle missing document delete
  function handleMissingDocumentDelete() {
    setMissingTenantDocuments({
      ...missingTenantDocuments,
      identityCardInput: null,
      proofOfResidenceInput: null,
      workCertificateInput: null,
      proofOfIncomeInput: null,
      taxNoticeInput: null,
      otherDocumentInput: null,
    });

    setCurrentTenantForm((prevState) => ({
      ...prevState,
      identity_card_medias_missing: null,
      identity_card_status: null,
      proof_of_residence_medias_missing: null,
      proof_of_residence_status: null,
      work_certificate_medias_missing: null,
      work_certificate_status: null,
      proof_of_income_medias_missing: null,
      proof_of_income_status: null,
      tax_notice_medias_missing: null,
      tax_notice_status: null,
      other_document_medias_missing: null,
      other_document_status: null,
    }));
    setTriggerUpdate(true);
  }
  function handleMissingGuarantorDocumentDelete() {
    setMissingGuarantorDocuments({
      ...missingGuarantorDocuments,
      identityCardInput: null,
      proofOfResidenceInput: null,
      workCertificateInput: null,
      proofOfIncomeInput: null,
      taxNoticeInput: null,
      otherDocumentInput: null,
      warrantyCertificateInput: null,
    });

    setCurrentGuarantorForm((prevState) => ({
      ...prevState,
      identity_card_medias_missing: null,
      identity_card_status: null,
      proof_of_residence_medias_missing: null,
      proof_of_residence_status: null,
      work_certificate_medias_missing: null,
      work_certificate_status: null,
      proof_of_income_medias_missing: null,
      proof_of_income_status: null,
      tax_notice_medias_missing: null,
      tax_notice_status: null,
      other_document_medias_missing: null,
      other_document_status: null,
      warranty_certificate_medias_missing: null,
      warranty_certificate_status: null,
    }));
    setTriggerUpdate(true);
  }

  // Update applicant
  async function updateCurrentTenant() {
    const _currentTenantForm = {
      ...currentTenantForm,
      identity_card_medias_missing: missingTenantDocuments.identityCardInput,
      proof_of_residence_medias_missing:
        missingTenantDocuments.proofOfResidenceInput,
      work_certificate_medias_missing:
        missingTenantDocuments.workCertificateInput,
      proof_of_income_medias_missing: missingTenantDocuments.proofOfIncomeInput,
      tax_notice_medias_missing: missingTenantDocuments.taxNoticeInput,
      other_document_medias_missing: missingTenantDocuments.otherDocumentInput,
      file_is_complete: applicantFileIsComplete,
      number_of_incomplete_documents: numberOfIncompleteDocuments,
    };

    await updateTenant({
      tenantFileId: currentTenantForm.tenant_file_id,
      tenant: _currentTenantForm,
    });

    setMissingTenantDocuments({
      ...missingTenantDocuments,
      showIdentityCardInput: false,
      showProofOfResidenceInput: false,
      showWorkCertificateInput: false,
      showProofOfIncomeInput: false,
      showTaxNoticeInput: false,
      showOtherDocumentInput: false,
    });

    _initialLoad(guarantor, params?.applicantId);

    setLeaveCurrentPageModal({ ...leaveCurrentPageModal, displayModal: true });

    router.refresh();
  }
  async function updateCurrentGuarantor() {
    const _currentGuarantorForm = {
      ...currentGuarantorForm,
      identity_card_medias_missing: missingGuarantorDocuments.identityCardInput,
      proof_of_residence_medias_missing:
        missingGuarantorDocuments.proofOfResidenceInput,
      work_certificate_medias_missing:
        missingGuarantorDocuments.workCertificateInput,
      proof_of_income_medias_missing:
        missingGuarantorDocuments.proofOfIncomeInput,
      tax_notice_medias_missing: missingGuarantorDocuments.taxNoticeInput,
      other_document_medias_missing:
        missingGuarantorDocuments.otherDocumentInput,
      warranty_certificate_medias_missing:
        missingGuarantorDocuments.warrantyCertificateInput,
      file_is_complete: applicantFileIsComplete,
      number_of_incomplete_documents: numberOfIncompleteDocuments,
    };

    await updateGuarantor({
      guarantor: _currentGuarantorForm,
    });

    setMissingGuarantorDocuments({
      ...missingGuarantorDocuments,
      showIdentityCardInput: false,
      showProofOfResidenceInput: false,
      showWorkCertificateInput: false,
      showProofOfIncomeInput: false,
      showTaxNoticeInput: false,
      showOtherDocumentInput: false,
    });

    _initialLoad(guarantor, params?.applicantId);

    setLeaveCurrentPageModal({ ...leaveCurrentPageModal, displayModal: true });

    router.refresh();
  }

  // Other
  function handleApplicantFileStatus() {
    // Applicant is a person
    if (
      guarantor === 'false' &&
      currentTenantForm.tenant_type === TenantTypes.PERSON
    ) {
      if (
        currentTenantForm.identity_card_status &&
        currentTenantForm.proof_of_residence_status &&
        currentTenantForm.work_certificate_status &&
        currentTenantForm.proof_of_income_status &&
        currentTenantForm.tax_notice_status
      ) {
        setApplicantFileIsComplete(true);
      } else {
        setApplicantFileIsComplete(false);
      }
    }
    if (
      guarantor === 'true' &&
      currentGuarantorForm.guarantor_type === GuarantorTypes.PERSON
    ) {
      if (
        currentGuarantorForm.identity_card_status &&
        currentGuarantorForm.proof_of_residence_status &&
        currentGuarantorForm.work_certificate_status &&
        currentGuarantorForm.proof_of_income_status &&
        currentGuarantorForm.tax_notice_status
      ) {
        setApplicantFileIsComplete(true);
      } else {
        setApplicantFileIsComplete(false);
      }
    }

    // Applicant is a company
    if (
      guarantor === 'false' &&
      currentTenantForm.tenant_type === TenantTypes.COMPANY
    ) {
      if (
        currentTenantForm.identity_card_status &&
        currentTenantForm.other_document_status
      ) {
        setApplicantFileIsComplete(true);
      } else {
        setApplicantFileIsComplete(false);
      }
    }
    if (
      guarantor === 'true' &&
      currentGuarantorForm.guarantor_type === GuarantorTypes.COMPANY
    ) {
      if (
        currentGuarantorForm.identity_card_status &&
        currentGuarantorForm.other_document_status
      ) {
        setApplicantFileIsComplete(true);
      } else {
        setApplicantFileIsComplete(false);
      }
    }

    // Guarantor is a third party
    if (
      guarantor === 'true' &&
      currentGuarantorForm.guarantor_type === GuarantorTypes.THIRDPARTY
    ) {
      if (currentGuarantorForm.warranty_certificate_status) {
        setApplicantFileIsComplete(true);
      } else {
        setApplicantFileIsComplete(false);
      }
    }
  }

  return (
    <>
      <div className="m-5 mb-36 space-y-10">
        <div className="space-y-3">
          <Link href="/user/tenant/applicants" className="text-black font-semibold hover:text-pinkDK">
            ← Revenir à mon dossier locatif
          </Link>
          <h1 className="text-3xl font-semibold sm:text-5xl">Informations</h1>
          <p className="text-greenDK text-2xl">Informations complémentaires</p>
        </div>

        {guarantor === 'false' ? (
          <TenantInfosForm
            currentTenantForm={currentTenantForm}
            tenantTypes={tenantTypes}
            tenantSituations={tenantSituations}
            tenantNationalities={tenantNationalities}
            tenantResidencePermitDurations={tenantResidencePermitDurations}
            handleTenantChange={handleTenantChange}
            handleOnSelectableTenantCardClick={
              handleOnSelectableTenantCardClick
            }
            handleSubmit={updateCurrentTenant}
          />
        ) : (
          <GuarantorInfosForm
            currentGuarantorForm={currentGuarantorForm}
            guarantorTypes={guarantorTypes}
            guarantorSituations={guarantorSituations}
            guarantorNationalities={guarantorNationalities}
            guarantorResidencePermitDurations={
              guarantorResidencePermitDurations
            }
            handleGuarantorChange={handleGuarantorChange}
            handleOnSelectableGuarantorCardClick={
              handleOnSelectableGuarantorCardClick
            }
            handleSubmit={updateCurrentGuarantor}
          />
        )}

        <div className="space-y-10">
          <div className="space-y-1">
            {numberOfIncompleteDocuments === 0 ? (
              <h3 className="text-greenDK text-2xl font-semibold">
                Tous vos documents ont été envoyés.
              </h3>
            ) : (
              <h3 className="text-orangeDK text-2xl font-semibold">
                Il vous reste {numberOfIncompleteDocuments} documents à nous
                fournir pour ce {guarantor === 'false' ? 'locataire' : 'garant'}
                .
              </h3>
            )}

            <p className="text-grayDK">
              Les fichiers doivent être au format JPG, PNG ou PDF et peser moins
              de 20 Mo.
            </p>
          </div>

          {guarantor === 'false' ? (
            currentTenantForm.tenant_type === TenantTypes.PERSON ? (
              <>
                <ApplicantDocumentMediaFile
                  staticData={TENANT_DOCUMENTS_MEDIAS_STATIC_DATA.identity_card}
                  documentStatus={currentTenantForm?.identity_card_status}
                  rejectsReasons={currentTenantForm?.documents_rejects_reasons}
                  applicantData={{
                    applicantType: 'tenant',
                    tenant_id: currentTenantForm?.tenant_id,
                    tenant_file_id: currentTenantForm?.tenant_file_id,
                    status: currentTenantForm?.identity_card_status,
                    medias: currentTenantForm?.identity_card_medias,
                    medias_missing:
                      currentTenantForm?.identity_card_medias_missing,
                  }}
                  handleDocumentMediasUpload={(e) =>
                    handleTenantDocumentMediasUpload(
                      e,
                      TenantDocumentsFolders.IDENTITY_CARD,
                    )
                  }
                  handleMissingDocumentDelete={() =>
                    handleMissingDocumentDelete()
                  }
                  documentMediasSrcMap={identityCardMediaSrcMap}
                  missingDocumentMediaFileInput={
                    missingTenantDocuments.identityCardInput
                  }
                  setMissingDocumentMediaFileInput={(e) =>
                    setMissingTenantDocuments({
                      ...missingTenantDocuments,
                      identityCardInput: e.target.value,
                    })
                  }
                  displayMissingDocumentMediaFileInput={
                    missingTenantDocuments.showIdentityCardInput
                  }
                  setDisplayMissingDocumentMediaFileInput={() =>
                    setMissingTenantDocuments({
                      ...missingTenantDocuments,
                      showIdentityCardInput:
                        !missingTenantDocuments.showIdentityCardInput,
                    })
                  }
                />
                <ApplicantDocumentMediaFile
                  staticData={
                    TENANT_DOCUMENTS_MEDIAS_STATIC_DATA.proof_of_residence
                  }
                  documentStatus={currentTenantForm?.proof_of_residence_status}
                  rejectsReasons={currentTenantForm?.documents_rejects_reasons}
                  applicantData={{
                    applicantType: 'tenant',
                    tenant_id: currentTenantForm?.tenant_id,
                    tenant_file_id: currentTenantForm?.tenant_file_id,
                    status: currentTenantForm?.proof_of_residence_status,
                    medias: currentTenantForm?.proof_of_residence_medias,
                    medias_missing:
                      currentTenantForm?.proof_of_residence_medias_missing,
                  }}
                  handleDocumentMediasUpload={(e) =>
                    handleTenantDocumentMediasUpload(
                      e,
                      TenantDocumentsFolders.PROOF_OF_RESIDENCE,
                    )
                  }
                  handleMissingDocumentDelete={() =>
                    handleMissingDocumentDelete()
                  }
                  documentMediasSrcMap={proofOfResidenceMediaSrcMap}
                  missingDocumentMediaFileInput={
                    missingTenantDocuments.proofOfResidenceInput
                  }
                  setMissingDocumentMediaFileInput={(e) =>
                    setMissingTenantDocuments({
                      ...missingTenantDocuments,
                      proofOfResidenceInput: e.target.value,
                    })
                  }
                  displayMissingDocumentMediaFileInput={
                    missingTenantDocuments.showProofOfResidenceInput
                  }
                  setDisplayMissingDocumentMediaFileInput={() =>
                    setMissingTenantDocuments({
                      ...missingTenantDocuments,
                      showProofOfResidenceInput:
                        !missingTenantDocuments.showProofOfResidenceInput,
                    })
                  }
                />
                <ApplicantDocumentMediaFile
                  staticData={
                    TENANT_DOCUMENTS_MEDIAS_STATIC_DATA.work_certificate
                  }
                  documentStatus={currentTenantForm?.work_certificate_status}
                  rejectsReasons={currentTenantForm?.documents_rejects_reasons}
                  applicantData={{
                    applicantType: 'tenant',
                    tenant_id: currentTenantForm?.tenant_id,
                    tenant_file_id: currentTenantForm?.tenant_file_id,
                    status: currentTenantForm?.work_certificate_status,
                    medias: currentTenantForm?.work_certificate_medias,
                    medias_missing:
                      currentTenantForm?.work_certificate_medias_missing,
                  }}
                  handleDocumentMediasUpload={(e) =>
                    handleTenantDocumentMediasUpload(
                      e,
                      TenantDocumentsFolders.WORK_CERTIFICATE,
                    )
                  }
                  handleMissingDocumentDelete={() =>
                    handleMissingDocumentDelete()
                  }
                  documentMediasSrcMap={workCertificateMediaSrcMap}
                  missingDocumentMediaFileInput={
                    missingTenantDocuments.workCertificateInput
                  }
                  setMissingDocumentMediaFileInput={(e) =>
                    setMissingTenantDocuments({
                      ...missingTenantDocuments,
                      workCertificateInput: e.target.value,
                    })
                  }
                  displayMissingDocumentMediaFileInput={
                    missingTenantDocuments.showWorkCertificateInput
                  }
                  setDisplayMissingDocumentMediaFileInput={() =>
                    setMissingTenantDocuments({
                      ...missingTenantDocuments,
                      showWorkCertificateInput:
                        !missingTenantDocuments.showWorkCertificateInput,
                    })
                  }
                />
                <ApplicantDocumentMediaFile
                  staticData={
                    TENANT_DOCUMENTS_MEDIAS_STATIC_DATA.proof_of_income
                  }
                  documentStatus={currentTenantForm?.proof_of_income_status}
                  rejectsReasons={currentTenantForm?.documents_rejects_reasons}
                  applicantData={{
                    applicantType: 'tenant',
                    tenant_id: currentTenantForm?.tenant_id,
                    tenant_file_id: currentTenantForm?.tenant_file_id,
                    status: currentTenantForm?.proof_of_income_status,
                    medias: currentTenantForm?.proof_of_income_medias,
                    medias_missing:
                      currentTenantForm?.proof_of_income_medias_missing,
                  }}
                  handleDocumentMediasUpload={(e) =>
                    handleTenantDocumentMediasUpload(
                      e,
                      TenantDocumentsFolders.PROOF_OF_INCOME,
                    )
                  }
                  handleMissingDocumentDelete={() =>
                    handleMissingDocumentDelete()
                  }
                  documentMediasSrcMap={proofOfIncomeMediaSrcMap}
                  missingDocumentMediaFileInput={
                    missingTenantDocuments.proofOfIncomeInput
                  }
                  setMissingDocumentMediaFileInput={(e) =>
                    setMissingTenantDocuments({
                      ...missingTenantDocuments,
                      proofOfIncomeInput: e.target.value,
                    })
                  }
                  displayMissingDocumentMediaFileInput={
                    missingTenantDocuments.showProofOfIncomeInput
                  }
                  setDisplayMissingDocumentMediaFileInput={() =>
                    setMissingTenantDocuments({
                      ...missingTenantDocuments,
                      showProofOfIncomeInput:
                        !missingTenantDocuments.showProofOfIncomeInput,
                    })
                  }
                />
                <ApplicantDocumentMediaFile
                  staticData={TENANT_DOCUMENTS_MEDIAS_STATIC_DATA.tax_notice}
                  documentStatus={currentTenantForm?.tax_notice_status}
                  rejectsReasons={currentTenantForm?.documents_rejects_reasons}
                  applicantData={{
                    applicantType: 'tenant',
                    tenant_id: currentTenantForm?.tenant_id,
                    tenant_file_id: currentTenantForm?.tenant_file_id,
                    status: currentTenantForm?.tax_notice_status,
                    medias: currentTenantForm?.tax_notice_medias,
                    medias_missing:
                      currentTenantForm?.tax_notice_medias_missing,
                  }}
                  handleDocumentMediasUpload={(e) =>
                    handleTenantDocumentMediasUpload(
                      e,
                      TenantDocumentsFolders.TAX_NOTICE,
                    )
                  }
                  handleMissingDocumentDelete={() =>
                    handleMissingDocumentDelete()
                  }
                  documentMediasSrcMap={taxNoticeMediaSrcMap}
                  missingDocumentMediaFileInput={
                    missingTenantDocuments.taxNoticeInput
                  }
                  setMissingDocumentMediaFileInput={(e) =>
                    setMissingTenantDocuments({
                      ...missingTenantDocuments,
                      taxNoticeInput: e.target.value,
                    })
                  }
                  displayMissingDocumentMediaFileInput={
                    missingTenantDocuments.showTaxNoticeInput
                  }
                  setDisplayMissingDocumentMediaFileInput={() =>
                    setMissingTenantDocuments({
                      ...missingTenantDocuments,
                      showTaxNoticeInput:
                        !missingTenantDocuments.showTaxNoticeInput,
                    })
                  }
                />
              </>
            ) : (
              <>
                <ApplicantDocumentMediaFile
                  staticData={TENANT_DOCUMENTS_MEDIAS_STATIC_DATA.identity_card}
                  documentStatus={currentTenantForm?.identity_card_status}
                  rejectsReasons={currentTenantForm?.documents_rejects_reasons}
                  applicantData={{
                    applicantType: 'tenant',
                    tenant_id: currentTenantForm?.tenant_id,
                    tenant_file_id: currentTenantForm?.tenant_file_id,
                    status: currentTenantForm?.identity_card_status,
                    medias: currentTenantForm?.identity_card_medias,
                    medias_missing:
                      currentTenantForm?.identity_card_medias_missing,
                  }}
                  handleDocumentMediasUpload={(e) =>
                    handleTenantDocumentMediasUpload(
                      e,
                      TenantDocumentsFolders.IDENTITY_CARD,
                    )
                  }
                  handleMissingDocumentDelete={() =>
                    handleMissingDocumentDelete()
                  }
                  documentMediasSrcMap={identityCardMediaSrcMap}
                  missingDocumentMediaFileInput={
                    missingTenantDocuments.identityCardInput
                  }
                  setMissingDocumentMediaFileInput={(e) =>
                    setMissingTenantDocuments({
                      ...missingTenantDocuments,
                      identityCardInput: e.target.value,
                    })
                  }
                  displayMissingDocumentMediaFileInput={
                    missingTenantDocuments.showIdentityCardInput
                  }
                  setDisplayMissingDocumentMediaFileInput={() =>
                    setMissingTenantDocuments({
                      ...missingTenantDocuments,
                      showIdentityCardInput:
                        !missingTenantDocuments.showIdentityCardInput,
                    })
                  }
                />
                <ApplicantDocumentMediaFile
                  staticData={
                    TENANT_DOCUMENTS_MEDIAS_STATIC_DATA.other_document
                  }
                  documentStatus={currentTenantForm?.other_document_status}
                  rejectsReasons={currentTenantForm?.documents_rejects_reasons}
                  applicantData={{
                    applicantType: 'tenant',
                    tenant_id: currentTenantForm?.tenant_id,
                    tenant_file_id: currentTenantForm?.tenant_file_id,
                    status: currentTenantForm?.other_document_status,
                    medias: currentTenantForm?.other_document_medias,
                    medias_missing:
                      currentTenantForm?.other_document_medias_missing,
                  }}
                  handleDocumentMediasUpload={(e) =>
                    handleTenantDocumentMediasUpload(
                      e,
                      TenantDocumentsFolders.OTHER_DOCUMENT,
                    )
                  }
                  handleMissingDocumentDelete={() =>
                    handleMissingDocumentDelete()
                  }
                  documentMediasSrcMap={otherDocumentMediaSrcMap}
                  missingDocumentMediaFileInput={
                    missingTenantDocuments.otherDocumentInput
                  }
                  setMissingDocumentMediaFileInput={(e) =>
                    setMissingTenantDocuments({
                      ...missingTenantDocuments,
                      otherDocumentInput: e.target.value,
                    })
                  }
                  displayMissingDocumentMediaFileInput={
                    missingTenantDocuments.showOtherDocumentInput
                  }
                  setDisplayMissingDocumentMediaFileInput={() =>
                    setMissingTenantDocuments({
                      ...missingTenantDocuments,
                      showOtherDocumentInput:
                        !missingTenantDocuments.showOtherDocumentInput,
                    })
                  }
                />
              </>
            )
          ) : currentGuarantorForm.guarantor_type === GuarantorTypes.PERSON ? (
            <>
              <ApplicantDocumentMediaFile
                staticData={
                  GUARANTOR_DOCUMENTS_MEDIAS_STATIC_DATA.identity_card
                }
                documentStatus={currentGuarantorForm?.identity_card_status}
                rejectsReasons={currentGuarantorForm?.documents_rejects_reasons}
                applicantData={{
                  applicantType: 'guarantor',
                  guarantor_id: currentGuarantorForm?.guarantor_id,
                  status: currentGuarantorForm?.identity_card_status,
                  medias: currentGuarantorForm?.identity_card_medias,
                  medias_missing:
                    currentGuarantorForm?.identity_card_medias_missing,
                }}
                handleDocumentMediasUpload={(e) =>
                  handleGuarantorDocumentMediasUpload(
                    e,
                    GuarantorDocumentsFolders.IDENTITY_CARD,
                  )
                }
                handleMissingDocumentDelete={() =>
                  handleMissingGuarantorDocumentDelete()
                }
                documentMediasSrcMap={identityCardMediaSrcMap}
                missingDocumentMediaFileInput={
                  missingGuarantorDocuments.identityCardInput
                }
                setMissingDocumentMediaFileInput={(e) =>
                  setMissingGuarantorDocuments({
                    ...missingGuarantorDocuments,
                    identityCardInput: e.target.value,
                  })
                }
                displayMissingDocumentMediaFileInput={
                  missingGuarantorDocuments.showIdentityCardInput
                }
                setDisplayMissingDocumentMediaFileInput={() =>
                  setMissingGuarantorDocuments({
                    ...missingGuarantorDocuments,
                    showIdentityCardInput:
                      !missingGuarantorDocuments.showIdentityCardInput,
                  })
                }
              />
              <ApplicantDocumentMediaFile
                staticData={
                  GUARANTOR_DOCUMENTS_MEDIAS_STATIC_DATA.proof_of_residence
                }
                documentStatus={currentGuarantorForm?.proof_of_residence_status}
                rejectsReasons={currentGuarantorForm?.documents_rejects_reasons}
                applicantData={{
                  applicantType: 'guarantor',
                  guarantor_id: currentGuarantorForm?.guarantor_id,
                  status: currentGuarantorForm?.proof_of_residence_status,
                  medias: currentGuarantorForm?.proof_of_residence_medias,
                  medias_missing:
                    currentGuarantorForm?.proof_of_residence_medias_missing,
                }}
                handleDocumentMediasUpload={(e) =>
                  handleGuarantorDocumentMediasUpload(
                    e,
                    GuarantorDocumentsFolders.PROOF_OF_RESIDENCE,
                  )
                }
                handleMissingDocumentDelete={() =>
                  handleMissingGuarantorDocumentDelete()
                }
                documentMediasSrcMap={proofOfResidenceMediaSrcMap}
                missingDocumentMediaFileInput={
                  missingGuarantorDocuments.proofOfResidenceInput
                }
                setMissingDocumentMediaFileInput={(e) =>
                  setMissingGuarantorDocuments({
                    ...missingGuarantorDocuments,
                    proofOfResidenceInput: e.target.value,
                  })
                }
                displayMissingDocumentMediaFileInput={
                  missingGuarantorDocuments.showProofOfResidenceInput
                }
                setDisplayMissingDocumentMediaFileInput={() =>
                  setMissingGuarantorDocuments({
                    ...missingGuarantorDocuments,
                    showProofOfResidenceInput:
                      !missingGuarantorDocuments.showProofOfResidenceInput,
                  })
                }
              />
              <ApplicantDocumentMediaFile
                staticData={
                  GUARANTOR_DOCUMENTS_MEDIAS_STATIC_DATA.work_certificate
                }
                documentStatus={currentGuarantorForm?.work_certificate_status}
                rejectsReasons={currentGuarantorForm?.documents_rejects_reasons}
                applicantData={{
                  applicantType: 'guarantor',
                  guarantor_id: currentGuarantorForm?.guarantor_id,
                  status: currentGuarantorForm?.work_certificate_status,
                  medias: currentGuarantorForm?.work_certificate_medias,
                  medias_missing:
                    currentGuarantorForm?.work_certificate_medias_missing,
                }}
                handleDocumentMediasUpload={(e) =>
                  handleGuarantorDocumentMediasUpload(
                    e,
                    GuarantorDocumentsFolders.WORK_CERTIFICATE,
                  )
                }
                handleMissingDocumentDelete={() =>
                  handleMissingGuarantorDocumentDelete()
                }
                documentMediasSrcMap={workCertificateMediaSrcMap}
                missingDocumentMediaFileInput={
                  missingGuarantorDocuments.workCertificateInput
                }
                setMissingDocumentMediaFileInput={(e) =>
                  setMissingGuarantorDocuments({
                    ...missingGuarantorDocuments,
                    workCertificateInput: e.target.value,
                  })
                }
                displayMissingDocumentMediaFileInput={
                  missingGuarantorDocuments.showWorkCertificateInput
                }
                setDisplayMissingDocumentMediaFileInput={() =>
                  setMissingGuarantorDocuments({
                    ...missingGuarantorDocuments,
                    showWorkCertificateInput:
                      !missingGuarantorDocuments.showWorkCertificateInput,
                  })
                }
              />
              <ApplicantDocumentMediaFile
                staticData={
                  GUARANTOR_DOCUMENTS_MEDIAS_STATIC_DATA.proof_of_income
                }
                documentStatus={currentGuarantorForm?.proof_of_income_status}
                rejectsReasons={currentGuarantorForm?.documents_rejects_reasons}
                applicantData={{
                  applicantType: 'guarantor',
                  guarantor_id: currentGuarantorForm?.guarantor_id,
                  status: currentGuarantorForm?.proof_of_income_status,
                  medias: currentGuarantorForm?.proof_of_income_medias,
                  medias_missing:
                    currentGuarantorForm?.proof_of_income_medias_missing,
                }}
                handleDocumentMediasUpload={(e) =>
                  handleGuarantorDocumentMediasUpload(
                    e,
                    GuarantorDocumentsFolders.PROOF_OF_INCOME,
                  )
                }
                handleMissingDocumentDelete={() =>
                  handleMissingGuarantorDocumentDelete()
                }
                documentMediasSrcMap={proofOfIncomeMediaSrcMap}
                missingDocumentMediaFileInput={
                  missingGuarantorDocuments.proofOfIncomeInput
                }
                setMissingDocumentMediaFileInput={(e) =>
                  setMissingGuarantorDocuments({
                    ...missingGuarantorDocuments,
                    proofOfIncomeInput: e.target.value,
                  })
                }
                displayMissingDocumentMediaFileInput={
                  missingGuarantorDocuments.showProofOfIncomeInput
                }
                setDisplayMissingDocumentMediaFileInput={() =>
                  setMissingGuarantorDocuments({
                    ...missingGuarantorDocuments,
                    showProofOfIncomeInput:
                      !missingGuarantorDocuments.showProofOfIncomeInput,
                  })
                }
              />
              <ApplicantDocumentMediaFile
                staticData={GUARANTOR_DOCUMENTS_MEDIAS_STATIC_DATA.tax_notice}
                documentStatus={currentGuarantorForm?.tax_notice_status}
                rejectsReasons={currentGuarantorForm?.documents_rejects_reasons}
                applicantData={{
                  applicantType: 'guarantor',
                  guarantor_id: currentGuarantorForm?.guarantor_id,
                  status: currentGuarantorForm?.tax_notice_status,
                  medias: currentGuarantorForm?.tax_notice_medias,
                  medias_missing:
                    currentGuarantorForm?.tax_notice_medias_missing,
                }}
                handleDocumentMediasUpload={(e) =>
                  handleGuarantorDocumentMediasUpload(
                    e,
                    GuarantorDocumentsFolders.TAX_NOTICE,
                  )
                }
                handleMissingDocumentDelete={() =>
                  handleMissingGuarantorDocumentDelete()
                }
                documentMediasSrcMap={taxNoticeMediaSrcMap}
                missingDocumentMediaFileInput={
                  missingGuarantorDocuments.taxNoticeInput
                }
                setMissingDocumentMediaFileInput={(e) =>
                  setMissingGuarantorDocuments({
                    ...missingGuarantorDocuments,
                    taxNoticeInput: e.target.value,
                  })
                }
                displayMissingDocumentMediaFileInput={
                  missingGuarantorDocuments.showTaxNoticeInput
                }
                setDisplayMissingDocumentMediaFileInput={() =>
                  setMissingGuarantorDocuments({
                    ...missingGuarantorDocuments,
                    showTaxNoticeInput:
                      !missingGuarantorDocuments.showTaxNoticeInput,
                  })
                }
              />
            </>
          ) : currentGuarantorForm.guarantor_type === GuarantorTypes.COMPANY ? (
            <>
              <ApplicantDocumentMediaFile
                staticData={
                  GUARANTOR_DOCUMENTS_MEDIAS_STATIC_DATA.identity_card
                }
                documentStatus={currentGuarantorForm?.identity_card_status}
                rejectsReasons={currentGuarantorForm?.documents_rejects_reasons}
                applicantData={{
                  applicantType: 'guarantor',
                  guarantor_id: currentGuarantorForm?.guarantor_id,
                  status: currentGuarantorForm?.identity_card_status,
                  medias: currentGuarantorForm?.identity_card_medias,
                  medias_missing:
                    currentGuarantorForm?.identity_card_medias_missing,
                }}
                handleDocumentMediasUpload={(e) =>
                  handleGuarantorDocumentMediasUpload(
                    e,
                    GuarantorDocumentsFolders.IDENTITY_CARD,
                  )
                }
                handleMissingDocumentDelete={() =>
                  handleMissingGuarantorDocumentDelete()
                }
                documentMediasSrcMap={identityCardMediaSrcMap}
                missingDocumentMediaFileInput={
                  missingGuarantorDocuments.identityCardInput
                }
                setMissingDocumentMediaFileInput={(e) =>
                  setMissingGuarantorDocuments({
                    ...missingGuarantorDocuments,
                    identityCardInput: e.target.value,
                  })
                }
                displayMissingDocumentMediaFileInput={
                  missingGuarantorDocuments.showIdentityCardInput
                }
                setDisplayMissingDocumentMediaFileInput={() =>
                  setMissingGuarantorDocuments({
                    ...missingGuarantorDocuments,
                    showIdentityCardInput:
                      !missingGuarantorDocuments.showIdentityCardInput,
                  })
                }
              />
              <ApplicantDocumentMediaFile
                staticData={
                  GUARANTOR_DOCUMENTS_MEDIAS_STATIC_DATA.other_document
                }
                documentStatus={currentGuarantorForm?.other_document_status}
                rejectsReasons={currentGuarantorForm?.documents_rejects_reasons}
                applicantData={{
                  applicantType: 'guarantor',
                  guarantor_id: currentGuarantorForm?.guarantor_id,
                  status: currentGuarantorForm?.other_document_status,
                  medias: currentGuarantorForm?.other_document_medias,
                  medias_missing:
                    currentGuarantorForm?.other_document_medias_missing,
                }}
                handleDocumentMediasUpload={(e) =>
                  handleGuarantorDocumentMediasUpload(
                    e,
                    GuarantorDocumentsFolders.OTHER_DOCUMENT,
                  )
                }
                handleMissingDocumentDelete={() =>
                  handleMissingGuarantorDocumentDelete()
                }
                documentMediasSrcMap={otherDocumentMediaSrcMap}
                missingDocumentMediaFileInput={
                  missingGuarantorDocuments.otherDocumentInput
                }
                setMissingDocumentMediaFileInput={(e) =>
                  setMissingGuarantorDocuments({
                    ...missingGuarantorDocuments,
                    otherDocumentInput: e.target.value,
                  })
                }
                displayMissingDocumentMediaFileInput={
                  missingGuarantorDocuments.showOtherDocumentInput
                }
                setDisplayMissingDocumentMediaFileInput={() =>
                  setMissingGuarantorDocuments({
                    ...missingGuarantorDocuments,
                    showOtherDocumentInput:
                      !missingGuarantorDocuments.showOtherDocumentInput,
                  })
                }
              />
            </>
          ) : (
            <ApplicantDocumentMediaFile
              staticData={
                GUARANTOR_DOCUMENTS_MEDIAS_STATIC_DATA.warranty_certificate
              }
              documentStatus={currentGuarantorForm?.warranty_certificate_status}
              rejectsReasons={currentGuarantorForm?.documents_rejects_reasons}
              applicantData={{
                applicantType: 'guarantor',
                guarantor_id: currentGuarantorForm?.guarantor_id,
                status: currentGuarantorForm?.warranty_certificate_status,
                medias: currentGuarantorForm?.warranty_certificate_medias,
                medias_missing:
                  currentGuarantorForm?.warranty_certificate_medias_missing,
              }}
              handleDocumentMediasUpload={(e) =>
                handleGuarantorDocumentMediasUpload(
                  e,
                  GuarantorDocumentsFolders.WARRANTY_CERTIFICATE,
                )
              }
              handleMissingDocumentDelete={() =>
                handleMissingGuarantorDocumentDelete()
              }
              documentMediasSrcMap={warrantyCertificateMediaSrcMap}
              missingDocumentMediaFileInput={
                missingGuarantorDocuments.warrantyCertificateInput
              }
              setMissingDocumentMediaFileInput={(e) =>
                setMissingGuarantorDocuments({
                  ...missingGuarantorDocuments,
                  warrantyCertificateInput: e.target.value,
                })
              }
              displayMissingDocumentMediaFileInput={
                missingGuarantorDocuments.showWarrantyCertificateInput
              }
              setDisplayMissingDocumentMediaFileInput={() =>
                setMissingGuarantorDocuments({
                  ...missingGuarantorDocuments,
                  showWarrantyCertificateInput:
                    !missingGuarantorDocuments.showWarrantyCertificateInput,
                })
              }
            />
          )}
        </div>

        <div className="fixed bottom-0 left-0 z-50 flex h-20 w-full items-center border-t bg-white pl-5 sm:h-28 sm:pl-10 lg:left-60">
          <button
            onClick={
              guarantor === 'false'
                ? updateCurrentTenant
                : updateCurrentGuarantor
            }
            className="bg-greenDK rounded-full px-4 py-2 text-white"
          >
            Enregistrer mes informations
          </button>
        </div>
      </div>
      {leaveCurrentPageModal.displayModal && (
        <LeaveCurrentPageModal
          mainText="Souhaitez-vous rester sur cette page ?"
          subText="Vos modifications ont été sauvegardées"
          openModal={leaveCurrentPageModal.displayModal}
          onXMarkIconClick={() =>
            setLeaveCurrentPageModal({
              ...leaveCurrentPageModal,
              displayModal: false,
            })
          }
          setOpenModal={() =>
            setLeaveCurrentPageModal({
              ...leaveCurrentPageModal,
              displayModal: !leaveCurrentPageModal.displayModal,
            })
          }
          handleLeave={() => router.push('/user/tenant/applicants')}
        />
      )}
    </>
  );
};
