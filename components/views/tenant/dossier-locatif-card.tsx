import { useEffect, useState } from 'react';
import Link from 'next/link';

import {
  PencilIcon,
  TrashIcon,
  ExclamationCircleIcon,
  CheckIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';
import {
  SVGAttestationEmploi,
  SVGAutreDocument,
  SVGAvisImpot,
  SVGBulletinPaie,
  SVGPasseport,
  SVGQuittanceLoyer,
} from '@/components/ui/custom/svgs/svg-icons';
import { Tenants } from '@/services/client/tenant-service';
import { Guarantors } from '@/services/client/guarantor-service';
import { TenantTypes } from '@/types/database/tenant/tenant-types';
import { GuarantorTypes } from '@/types/database/guarantor/guarantor-types';

type Props = {
  //? Not detecting applicant.guarantor_id
  // applicant: Tenants["Row"] | Guarantors["Row"];
  applicant: any;
  isGuarantor?: boolean;
  displayDeleteApplicantModal: () => void;
};

export function DossierLocatifCard({
  applicant,
  isGuarantor = false,
  displayDeleteApplicantModal,
}: Props) {
  const [applicantFileStatus, setApplicantFileStatus] = useState(false);

  useEffect(() => {
    // // console.log("applicant: ", applicant);
    handleApplicantFileStatus();
  }, [applicant]);

  function handleApplicantFileStatus() {
    if (!isGuarantor && applicant.tenant_type === TenantTypes.PERSON) {
      if (
        applicant.identity_card_status &&
        applicant.proof_of_residence_status &&
        applicant.work_certificate_status &&
        applicant.proof_of_income_status &&
        applicant.tax_notice_status
      ) {
        setApplicantFileStatus(true);
      }
    }
    if (!isGuarantor && applicant.tenant_type === TenantTypes.COMPANY) {
      if (applicant.identity_card_status && applicant.other_document_status) {
        setApplicantFileStatus(true);
      }
    }
  }

  function getDocumentStatus(status, medias) {
    // console.log("getDocumentStatus -> status", status);
    // console.log("getDocumentStatus -> medias", medias);
    if (status === null && medias?.length === 0) {
      return (
        <ExclamationCircleIcon
          className="text-orangeDK h-6 w-6"
          aria-hidden="true"
        />
      );
    } else if (status === null && medias === null) {
      return (
        <ExclamationCircleIcon
          className="text-orangeDK h-6 w-6"
          aria-hidden="true"
        />
      );
    } else if (status === null && medias?.length !== 0) {
      return <ClockIcon className="h-6 w-6 text-blue-500" aria-hidden="true" />;
    } else if (status === true) {
      return <CheckIcon className="text-greenDK h-6 w-6" aria-hidden="true" />;
    } else if (status === false) {
      return (
        <ExclamationCircleIcon
          className="text-orangeDK  h-6 w-6"
          aria-hidden="true"
        />
      );
    }
  }

  function tenantFolderStatus() {
    if (applicant.tenant_type === TenantTypes.PERSON) {
      return (
        applicant.identity_card_status &&
        applicant.proof_of_residence_status &&
        applicant.work_certificate_status &&
        applicant.proof_of_income_status &&
        applicant.tax_notice_status
      );
    }
    if (applicant.tenant_type === TenantTypes.COMPANY) {
      return applicant.identity_card_status && applicant.other_document_status;
    }
  }

  function guarantorFolderStatus() {
    if (applicant.guarantor_type === GuarantorTypes.PERSON) {
      return (
        applicant.identity_card_status &&
        applicant.proof_of_residence_status &&
        applicant.work_certificate_status &&
        applicant.proof_of_income_status &&
        applicant.tax_notice_status
      );
    }
    if (applicant.guarantor_type === GuarantorTypes.COMPANY) {
      return applicant.identity_card_status && applicant.other_document_status;
    }
    if (applicant.guarantor_type === GuarantorTypes.THIRDPARTY) {
      return (
        applicant.warranty_certificate_status && applicant.other_document_status
      );
    }
  }

  return (
    <div className="shadow-shadowDK h-full rounded-[8px]">
      <div className="space-y-3 p-5">
        {!isGuarantor ? (
          <p className="text-greenDK">
            {applicant.tenant_type === TenantTypes.PERSON
              ? `${applicant?.firstname} ${applicant?.lastname}`
              : `${applicant?.company_name}`}
          </p>
        ) : (
          <p className="text-greenDK">
            {applicant.guarantor_type === GuarantorTypes.PERSON
              ? `${applicant?.firstname} ${applicant?.lastname}`
              : applicant.guarantor_type === GuarantorTypes.COMPANY
                ? `${applicant?.company_name}`
                : `${applicant?.thirdparty_name}`}
          </p>
        )}
        <div className="flex items-center space-x-2">
          <p>{!isGuarantor ? 'Locataire' : 'Garant'}</p>
          <div className="bg-greenDK h-1 w-1 rounded-full" />
          {!isGuarantor ? (
            <p>
              {applicant.tenant_type === TenantTypes.PERSON
                ? applicant.professional_situation
                : 'Société'}
            </p>
          ) : (
            <p>
              {applicant.guarantor_type === GuarantorTypes.PERSON
                ? applicant.professional_situation
                : 'Société'}
            </p>
          )}
        </div>
        <div className="flex items-center space-x-5">
          <Link
            href={{
              pathname: `/user/tenant/applicants/${isGuarantor ? applicant.guarantor_id : applicant.tenant_id}`,
              query: { guarantor: isGuarantor },
            }}
          >
            <PencilIcon className="text-grayDK h-6 w-6" aria-hidden="true" />
          </Link>
          <button onClick={displayDeleteApplicantModal}>
            <TrashIcon className="text-grayDK h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </div>
      <hr />
      <div className="mb-2 space-y-3 py-5">
        {!isGuarantor ? (
          applicant.tenant_type === TenantTypes.PERSON ? (
            <div className="flex items-center justify-around">
              <div className="flex w-full flex-col items-center">
                <SVGPasseport />
                {getDocumentStatus(
                  applicant.identity_card_status,
                  applicant.identity_card_medias,
                )}
              </div>
              <div className="flex w-full flex-col items-center">
                <SVGQuittanceLoyer />
                {getDocumentStatus(
                  applicant.proof_of_residence_status,
                  applicant.proof_of_residence_medias,
                )}
              </div>
              <div className="flex w-full flex-col items-center">
                <SVGAttestationEmploi />
                {getDocumentStatus(
                  applicant.work_certificate_status,
                  applicant.work_certificate_medias,
                )}
              </div>
              <div className="flex w-full flex-col items-center">
                <SVGBulletinPaie />
                {getDocumentStatus(
                  applicant.proof_of_income_status,
                  applicant.proof_of_income_medias,
                )}
              </div>
              <div className="flex w-full flex-col items-center">
                <SVGAvisImpot />
                {getDocumentStatus(
                  applicant.tax_notice_status,
                  applicant.tax_notice_medias,
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-center">
                <div className="flex w-[90px] flex-col items-center">
                  <SVGPasseport />
                  {getDocumentStatus(
                    applicant.identity_card_status,
                    applicant.identity_card_medias,
                  )}
                </div>
                <div className="flex w-[90px] flex-col items-center">
                  <SVGAutreDocument />
                  {getDocumentStatus(
                    applicant.other_document_status,
                    applicant.other_document_medias,
                  )}
                </div>
              </div>
            </>
          )
        ) : applicant.guarantor_type === TenantTypes.PERSON ? (
          <div className="flex items-center justify-around">
            <div className="flex w-full flex-col items-center">
              <SVGPasseport />
              {getDocumentStatus(
                applicant.identity_card_status,
                applicant.identity_card_medias,
              )}
            </div>
            <div className="flex w-full flex-col items-center">
              <SVGQuittanceLoyer />
              {getDocumentStatus(
                applicant.proof_of_residence_status,
                applicant.proof_of_residence_medias,
              )}
            </div>
            <div className="flex w-full flex-col items-center">
              <SVGAttestationEmploi />
              {getDocumentStatus(
                applicant.work_certificate_status,
                applicant.work_certificate_medias,
              )}
            </div>
            <div className="flex w-full flex-col items-center">
              <SVGBulletinPaie />
              {getDocumentStatus(
                applicant.proof_of_income_status,
                applicant.proof_of_income_medias,
              )}
            </div>
            <div className="flex w-full flex-col items-center">
              <SVGAvisImpot />
              {getDocumentStatus(
                applicant.tax_notice_status,
                applicant.tax_notice_medias,
              )}
            </div>
          </div>
        ) : applicant.guarantor_type === TenantTypes.COMPANY ? (
          <>
            <div className="flex items-center justify-center">
              <div className="flex w-[90px] flex-col items-center">
                <SVGPasseport />
                {getDocumentStatus(
                  applicant.identity_card_status,
                  applicant.identity_card_medias,
                )}
              </div>
              <div className="flex w-[90px] flex-col items-center">
                <SVGAutreDocument />
                {getDocumentStatus(
                  applicant.other_document_status,
                  applicant.other_document_medias,
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center">
            <div className="flex w-[90px] flex-col items-center">
              <SVGAutreDocument />
              {getDocumentStatus(
                applicant.warranty_certificate_status,
                applicant.warranty_certificate_medias,
              )}
            </div>
          </div>
        )}

        {/* {applicantFileStatus ? ( */}
        {isGuarantor ? (
          guarantorFolderStatus() ? (
            <p className="text-greenDK text-center">Dossier complet</p>
          ) : (
            <p className="text-orangeDK text-center">Fiche incomplète</p>
          )
        ) : tenantFolderStatus() ? (
          <p className="text-greenDK text-center">Dossier complet</p>
        ) : (
          <p className="text-orangeDK text-center">Fiche incomplète</p>
        )}

        <div className="text-center">
          {/* {applicantFileStatus ? ( */}
          {applicant.file_is_complete ? (
            <Link
              href={{
                pathname: `/user/tenant/applicants/${isGuarantor ? applicant.guarantor_id : applicant.tenant_id}`,
                query: { guarantor: isGuarantor },
              }}
              className="bg-greenDK mt-5 rounded-full px-4 py-2 text-white"
            >
              Modifier le dossier
            </Link>
          ) : (
            <Link
              href={{
                pathname: `/user/tenant/applicants/${isGuarantor ? applicant.guarantor_id : applicant.tenant_id}`,
                query: { guarantor: isGuarantor },
              }}
              className="bg-orangeDK mt-5 rounded-full px-4 py-2 text-white"
            >
              {isGuarantor
                ? guarantorFolderStatus()
                  ? 'Modifier la fiche'
                  : 'Compléter la fiche'
                : tenantFolderStatus()
                  ? 'Modifier la fiche'
                  : 'Compléter la fiche'}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
