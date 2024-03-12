import { AdminPhysicalPersonGuarantorForm } from '@/components/views/rental-files/admin/admin-physical-person-guarantor-form';
import { AdminCompanyGuarantorForm } from '@/components/views/rental-files/admin/admin-company-guarantor-form';
import { AdminThirdPartyGuarantorForm } from '@/components/views/rental-files/admin/admin-third-party-guarantor-form';

import { GuarantorTypes } from '@/types/database/guarantor/guarantor-types';

export function AdminGuarantorInfosForm({
  currentGuarantorForm,
  guarantorSituations,
  guarantorNationalities,
  guarantorResidencePermitDurations,
  handleGuarantorChange,
  handleOnSelectableGuarantorCardClick,
  handleSubmit,
}) {
  return (
    <form onSubmit={handleSubmit} className="shadow-shadowDK rounded-[8px]">
      <div className="space-y-5 p-10">
        <p className="font-semibold sm:leading-none">
          Quelle est la nature de ce garant ?
        </p>
        <p>{currentGuarantorForm.guarantor_type}</p>
      </div>

      {currentGuarantorForm.guarantor_type === GuarantorTypes.PERSON && (
        <AdminPhysicalPersonGuarantorForm
          formData={currentGuarantorForm}
          guarantorSituations={guarantorSituations}
          guarantorNationalities={guarantorNationalities}
          guarantorResidencePermitDurations={guarantorResidencePermitDurations}
          handleGuarantorChange={(e) =>
            handleGuarantorChange(e, GuarantorTypes.PERSON)
          }
          handleOnSelectableGuarantorCardClick={
            handleOnSelectableGuarantorCardClick
          }
        />
      )}
      {currentGuarantorForm.guarantor_type === GuarantorTypes.COMPANY && (
        <AdminCompanyGuarantorForm
          formData={currentGuarantorForm}
          handleGuarantorChange={(e) =>
            handleGuarantorChange(e, GuarantorTypes.COMPANY)
          }
        />
      )}
      {currentGuarantorForm.guarantor_type === GuarantorTypes.THIRDPARTY && (
        <AdminThirdPartyGuarantorForm
          formData={currentGuarantorForm}
          handleGuarantorChange={(e) =>
            handleGuarantorChange(e, GuarantorTypes.THIRDPARTY)
          }
        />
      )}
    </form>
  );
}
