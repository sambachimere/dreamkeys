import { useEffect, useState } from "react";
import Link from "next/link";

import { PencilIcon, TrashIcon, ExclamationCircleIcon, CheckIcon } from "@heroicons/react/24/outline";
import {
  SVGAttestationEmploi,
  SVGAutreDocument,
  SVGAvisImpot,
  SVGBulletinPaie,
  SVGPasseport,
  SVGQuittanceLoyer,
} from "@/public/SVGIcons";
import { Tenants } from "@/services/TenantService";
import { Guarantors } from "@/services/GuarantorService";
import { TenantTypes } from "@/types/database/Tenant/TenantTypes";
import { GuarantorTypes } from "@/types/database/Guarantor/GuarantorTypes";

type Props = {
  //? Not detecting applicant.guarantor_id
  // applicant: Tenants["Row"] | Guarantors["Row"];
  applicant: any;
  isGuarantor?: boolean;
  displayDeleteApplicantModal: () => void;
};

export function DossierLocatifCard({ applicant, isGuarantor = false, displayDeleteApplicantModal }: Props) {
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

  return (
    <div className="shadow-shadowDK rounded-[8px] h-full">
      <div className="p-5 space-y-3">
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
          <p>{!isGuarantor ? "Locataire" : "Garant"}</p>
          <div className="w-1 h-1 bg-greenDK rounded-full" />
          {!isGuarantor ? (
            <p>{applicant.tenant_type === TenantTypes.PERSON ? applicant.professional_situation : "Société"}</p>
          ) : (
            <p>{applicant.guarantor_type === GuarantorTypes.PERSON ? applicant.professional_situation : "Société"}</p>
          )}
        </div>
        <div className="flex items-center space-x-5">
          <Link
            href={{
              pathname: "/user/tenant/applicants/[applicantId]",
              query: { applicantId: `${isGuarantor ? applicant.guarantor_id : applicant.tenant_id}`, guarantor: isGuarantor },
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
      <div className="py-5 space-y-3 mb-2">
        {!isGuarantor ? (
          applicant.tenant_type === TenantTypes.PERSON ? (
            <div className="flex items-center justify-around">
              <div className="w-full flex flex-col items-center">
                <SVGPasseport />
                {applicant.identity_card_status ? (
                  <CheckIcon className="text-greenDK h-6 w-6" aria-hidden="true" />
                ) : (
                  <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
                )}
              </div>
              <div className="w-full flex flex-col items-center">
                <SVGQuittanceLoyer />
                {applicant.proof_of_residence_status ? (
                  <CheckIcon className="text-greenDK h-6 w-6" aria-hidden="true" />
                ) : (
                  <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
                )}
              </div>
              <div className="w-full flex flex-col items-center">
                <SVGAttestationEmploi />
                {applicant.work_certificate_status ? (
                  <CheckIcon className="text-greenDK h-6 w-6" aria-hidden="true" />
                ) : (
                  <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
                )}
              </div>
              <div className="w-full flex flex-col items-center">
                <SVGBulletinPaie />
                {applicant.proof_of_income_status ? (
                  <CheckIcon className="text-greenDK h-6 w-6" aria-hidden="true" />
                ) : (
                  <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
                )}
              </div>
              <div className="w-full flex flex-col items-center">
                <SVGAvisImpot />
                {applicant.tax_notice_status ? (
                  <CheckIcon className="text-greenDK h-6 w-6" aria-hidden="true" />
                ) : (
                  <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
                )}
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-center">
                <div className="w-[90px] flex flex-col items-center">
                  <SVGPasseport />
                  {applicant.identity_card_status ? (
                    <CheckIcon className="text-greenDK h-6 w-6" aria-hidden="true" />
                  ) : (
                    <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
                  )}
                </div>
                <div className="w-[90px] flex flex-col items-center">
                  <SVGAutreDocument />
                  {applicant.other_document_status ? (
                    <CheckIcon className="text-greenDK h-6 w-6" aria-hidden="true" />
                  ) : (
                    <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
                  )}
                </div>
              </div>
            </>
          )
        ) : applicant.guarantor_type === TenantTypes.PERSON ? (
          <div className="flex items-center justify-around">
            <div className="w-full flex flex-col items-center">
              <SVGPasseport />
              {applicant.identity_card_status ? (
                <CheckIcon className="text-greenDK h-6 w-6" aria-hidden="true" />
              ) : (
                <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
              )}
            </div>
            <div className="w-full flex flex-col items-center">
              <SVGQuittanceLoyer />
              {applicant.proof_of_residence_status ? (
                <CheckIcon className="text-greenDK h-6 w-6" aria-hidden="true" />
              ) : (
                <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
              )}
            </div>
            <div className="w-full flex flex-col items-center">
              <SVGAttestationEmploi />
              {applicant.work_certificate_status ? (
                <CheckIcon className="text-greenDK h-6 w-6" aria-hidden="true" />
              ) : (
                <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
              )}
            </div>
            <div className="w-full flex flex-col items-center">
              <SVGBulletinPaie />
              {applicant.proof_of_income_status ? (
                <CheckIcon className="text-greenDK h-6 w-6" aria-hidden="true" />
              ) : (
                <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
              )}
            </div>
            <div className="w-full flex flex-col items-center">
              <SVGAvisImpot />
              {applicant.tax_notice_status ? (
                <CheckIcon className="text-greenDK h-6 w-6" aria-hidden="true" />
              ) : (
                <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
              )}
            </div>
          </div>
        ) : applicant.guarantor_type === TenantTypes.COMPANY ? (
          <>
            <div className="flex items-center justify-center">
              <div className="w-[90px] flex flex-col items-center">
                <SVGPasseport />
                {applicant.identity_card_status ? (
                  <CheckIcon className="text-greenDK h-6 w-6" aria-hidden="true" />
                ) : (
                  <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
                )}
              </div>
              <div className="w-[90px] flex flex-col items-center">
                <SVGAutreDocument />
                {applicant.other_document_status ? (
                  <CheckIcon className="text-greenDK h-6 w-6" aria-hidden="true" />
                ) : (
                  <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center">
            <div className="w-[90px] flex flex-col items-center">
              <SVGAutreDocument />
              {applicant.warranty_certificate_status ? (
                <CheckIcon className="text-greenDK h-6 w-6" aria-hidden="true" />
              ) : (
                <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
              )}
            </div>
          </div>
        )}

        {/* {applicantFileStatus ? ( */}
        {applicant.file_is_complete ? (
          <p className="text-greenDK text-center">Dossier complet, en cours de validation</p>
        ) : (
          <p className="text-orangeDK text-center">Fiche incomplète</p>
        )}

        <div className="text-center">
          {/* {applicantFileStatus ? ( */}
          {applicant.file_is_complete ? (
            <Link
              href={{
                pathname: "/user/tenant/applicants/[applicantId]",
                query: { applicantId: `${isGuarantor ? applicant.guarantor_id : applicant.tenant_id}`, guarantor: isGuarantor },
              }}
              className="px-4 py-2 bg-greenDK text-white rounded-full mt-5"
            >
              Modifier le dossier
            </Link>
          ) : (
            <Link
              href={{
                pathname: "/user/tenant/applicants/[applicantId]",
                query: { applicantId: `${isGuarantor ? applicant.guarantor_id : applicant.tenant_id}`, guarantor: isGuarantor },
              }}
              className="px-4 py-2 bg-orangeDK text-white rounded-full mt-5"
            >
              Compléter la fiche
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
