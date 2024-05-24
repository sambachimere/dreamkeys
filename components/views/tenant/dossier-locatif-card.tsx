import { useEffect, useState } from "react";
import Link from "next/link";

import { PencilIcon, TrashIcon, ExclamationCircleIcon, CheckIcon, ClockIcon } from "@heroicons/react/24/outline";
import {
  SVGAttestationEmploi,
  SVGAutreDocument,
  SVGAvisImpot,
  SVGBulletinPaie,
  SVGPasseport,
  SVGQuittanceLoyer,
} from "@/components/ui/custom/svgs/svg-icons";
import { Tenants } from "@/services/client/tenant-service";
import { Guarantors } from "@/services/client/guarantor-service";
import { TenantTypes } from "@/types/database/tenant/tenant-types";
import { GuarantorTypes } from "@/types/database/guarantor/guarantor-types";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

type Props = {
  //? Not detecting applicant.guarantor_id
  // applicant: Tenants["Row"] | Guarantors["Row"];
  applicant: any;
  isGuarantor?: boolean;
  displayDeleteApplicantModal: () => void;
};

export function DossierLocatifCard({ applicant, isGuarantor = false, displayDeleteApplicantModal }: Props) {
  const { t } = useTranslation();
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
      return <ExclamationCircleIcon className="h-6 w-6 text-orangeDK" aria-hidden="true" />;
    } else if (status === null && medias === null) {
      return <ExclamationCircleIcon className="h-6 w-6 text-orangeDK" aria-hidden="true" />;
    } else if (status === null && medias?.length !== 0) {
      return <ClockIcon className="h-6 w-6 text-blue-500" aria-hidden="true" />;
    } else if (status === true) {
      return <CheckIcon className="h-6 w-6 text-greenDK" aria-hidden="true" />;
    } else if (status === false) {
      return <ExclamationCircleIcon className="h-6  w-6 text-orangeDK" aria-hidden="true" />;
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
    if (applicant.guarantor_type === GuarantorTypes.PRIVATE) {
      return applicant.warranty_certificate_status && applicant.other_document_status;
    }
  }

  return (
    <div className="flex h-full flex-col rounded-[8px] shadow-shadowDK">
      <div className="space-y-3 p-5">
        {!isGuarantor ? (
          <p className="text-pinkDK">
            {applicant.tenant_type === TenantTypes.PERSON
              ? `${applicant?.firstname} ${applicant?.lastname}`
              : `${applicant?.company_name}`}
          </p>
        ) : (
          <p className="text-pinkDK">
            {applicant.guarantor_type === GuarantorTypes.PERSON
              ? `${applicant?.firstname} ${applicant?.lastname}`
              : applicant.guarantor_type === GuarantorTypes.COMPANY
                ? `${applicant?.company_name}`
                : `${applicant?.thirdparty_name}`}
          </p>
        )}
        <div className="flex items-center space-x-2">
          <p>{!isGuarantor ? "Locataire" : "Garant"}</p>
          <div className={cn(applicant.professional_situation ? "flex items-center space-x-2" : "hidden")}>
            <div className="h-1 w-1 rounded-full bg-pinkDK" />
            {!isGuarantor ? (
              <p>
                {applicant.tenant_type === TenantTypes.PERSON
                  ? t("_ProfessionalSituations_" + applicant.professional_situation)
                  : "Société"}
              </p>
            ) : (
              <p>
                {applicant.guarantor_type === GuarantorTypes.PERSON
                  ? t("_ProfessionalSituations_" + applicant.professional_situation)
                  : "Société"}
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center space-x-5">
          <Link
            href={{
              pathname: `/user/tenant/applicants/${isGuarantor ? applicant.guarantor_id : applicant.tenant_id}`,
              query: { guarantor: isGuarantor },
            }}
          >
            <PencilIcon className="h-6 w-6 text-grayDK hover:text-pinkDK" aria-hidden="true" />
          </Link>
          <button onClick={displayDeleteApplicantModal}>
            <TrashIcon className="h-6 w-6 text-grayDK hover:text-pinkDK" aria-hidden="true" />
          </button>
        </div>
      </div>

      <hr />

      <div className="mb-2 flex h-full flex-col justify-between space-y-3 py-5">
        <div className="flex h-full items-center justify-center">
          {!isGuarantor ? (
            applicant.tenant_type === TenantTypes.PERSON ? (
              <div className="flex items-center justify-around">
                <div className="flex w-full flex-col items-center">
                  <SVGPasseport />
                  {getDocumentStatus(applicant.identity_card_status, applicant.identity_card_medias)}
                </div>
                <div className="flex w-full flex-col items-center">
                  <SVGQuittanceLoyer />
                  {getDocumentStatus(applicant.proof_of_residence_status, applicant.proof_of_residence_medias)}
                </div>
                <div className="flex w-full flex-col items-center">
                  <SVGAttestationEmploi />
                  {getDocumentStatus(applicant.work_certificate_status, applicant.work_certificate_medias)}
                </div>
                <div className="flex w-full flex-col items-center">
                  <SVGBulletinPaie />
                  {getDocumentStatus(applicant.proof_of_income_status, applicant.proof_of_income_medias)}
                </div>
                <div className="flex w-full flex-col items-center">
                  <SVGAvisImpot />
                  {getDocumentStatus(applicant.tax_notice_status, applicant.tax_notice_medias)}
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-center">
                  <div className="flex w-[90px] flex-col items-center">
                    <SVGPasseport />
                    {getDocumentStatus(applicant.identity_card_status, applicant.identity_card_medias)}
                  </div>
                  <div className="flex w-[90px] flex-col items-center">
                    <SVGAutreDocument />
                    {getDocumentStatus(applicant.other_document_status, applicant.other_document_medias)}
                  </div>
                </div>
              </>
            )
          ) : applicant.guarantor_type === TenantTypes.PERSON ? (
            <div className="flex items-center justify-around">
              <div className="flex w-full flex-col items-center">
                <SVGPasseport />
                {getDocumentStatus(applicant.identity_card_status, applicant.identity_card_medias)}
              </div>
              <div className="flex w-full flex-col items-center">
                <SVGQuittanceLoyer />
                {getDocumentStatus(applicant.proof_of_residence_status, applicant.proof_of_residence_medias)}
              </div>
              <div className="flex w-full flex-col items-center">
                <SVGAttestationEmploi />
                {getDocumentStatus(applicant.work_certificate_status, applicant.work_certificate_medias)}
              </div>
              <div className="flex w-full flex-col items-center">
                <SVGBulletinPaie />
                {getDocumentStatus(applicant.proof_of_income_status, applicant.proof_of_income_medias)}
              </div>
              <div className="flex w-full flex-col items-center">
                <SVGAvisImpot />
                {getDocumentStatus(applicant.tax_notice_status, applicant.tax_notice_medias)}
              </div>
            </div>
          ) : applicant.guarantor_type === TenantTypes.COMPANY ? (
            <>
              <div className="flex items-center justify-center">
                <div className="flex w-[90px] flex-col items-center">
                  <SVGPasseport />
                  {getDocumentStatus(applicant.identity_card_status, applicant.identity_card_medias)}
                </div>
                <div className="flex w-[90px] flex-col items-center">
                  <SVGAutreDocument />
                  {getDocumentStatus(applicant.other_document_status, applicant.other_document_medias)}
                </div>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center">
              <div className="flex w-[90px] flex-col items-center">
                <SVGAutreDocument />
                {getDocumentStatus(applicant.warranty_certificate_status, applicant.warranty_certificate_medias)}
              </div>
            </div>
          )}
        </div>

        <footer className="flex flex-col gap-4">
          {/* {applicantFileStatus ? ( */}
          {isGuarantor ? (
            guarantorFolderStatus() ? (
              <p className="text-center text-greenDK">Dossier complet</p>
            ) : (
              <p className="text-center text-orangeDK">Fiche incomplète</p>
            )
          ) : tenantFolderStatus() ? (
            <p className="text-center text-greenDK">Dossier complet</p>
          ) : (
            <p className="text-center text-orangeDK">Fiche incomplète</p>
          )}

          <div className="flex flex-col items-center text-center">
            {/* {applicantFileStatus ? ( */}
            {applicant.file_is_complete ? (
              <Link
                href={{
                  pathname: `/user/tenant/applicants/${isGuarantor ? applicant.guarantor_id : applicant.tenant_id}`,
                  query: { guarantor: isGuarantor },
                }}
              >
                <p className="mt-5 w-44 rounded-full bg-pinkDK px-4 py-2 text-white hover:bg-opacity-90">
                  Modifier le dossier
                </p>
              </Link>
            ) : (
              <Link
                href={{
                  pathname: `/user/tenant/applicants/${isGuarantor ? applicant.guarantor_id : applicant.tenant_id}`,
                  query: { guarantor: isGuarantor },
                }}
              >
                <p className="mt-5 w-44 rounded-full bg-pinkDK px-4 py-2 text-white hover:bg-opacity-90">
                  {isGuarantor
                    ? guarantorFolderStatus()
                      ? "Modifier la fiche"
                      : "Compléter la fiche"
                    : tenantFolderStatus()
                      ? "Modifier la fiche"
                      : "Compléter la fiche"}
                </p>
              </Link>
            )}
          </div>
        </footer>
      </div>
    </div>
  );
}
