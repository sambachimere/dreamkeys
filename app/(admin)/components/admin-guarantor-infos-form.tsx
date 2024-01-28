import { SelectableCard } from "@/components/UI/SelectableCard";
import { PhysicalPersonGuarantorForm } from "../../../components/views/tenant-files/guarantor-forms/physical-person-guarantor-form";
import { CompanyGuarantorForm } from "../../../components/views/tenant-files/guarantor-forms/company-guarantor-form";
import { GuarantorTypes } from "@/types/database/Guarantor/GuarantorTypes";
import { useEffect } from "react";
import { ThirdPartyGuarantorForm } from "../../../components/views/tenant-files/guarantor-forms/third-party-guarantor-form";
import { AdminPhysicalPersonGuarantorForm } from "./admin-physical-person-guarantor-form";
import { AdminCompanyGuarantorForm } from "./admin-company-guarantor-form";
import { AdminThirdPartyGuarantorForm } from "./admin-third-party-guarantor-form";

export function AdminGuarantorInfosForm({
  currentGuarantorForm,
  guarantorTypes,
  guarantorSituations,
  guarantorNationalities,
  guarantorResidencePermitDurations,
  handleGuarantorChange,
  handleOnSelectableGuarantorCardClick,
  handleSubmit,
}) {
  return (
    <form onSubmit={handleSubmit} className="shadow-shadowDK rounded-[8px]">
      <div className="p-10 space-y-5">
        <p className="font-semibold sm:leading-none">Quelle est la nature de ce garant ?</p>
        <p>{currentGuarantorForm.guarantor_type}</p>
      </div>

      {currentGuarantorForm.guarantor_type === GuarantorTypes.PERSON && (
        <AdminPhysicalPersonGuarantorForm
          formData={currentGuarantorForm}
          guarantorSituations={guarantorSituations}
          guarantorNationalities={guarantorNationalities}
          guarantorResidencePermitDurations={guarantorResidencePermitDurations}
          handleGuarantorChange={(e) => handleGuarantorChange(e, GuarantorTypes.PERSON)}
          handleOnSelectableGuarantorCardClick={handleOnSelectableGuarantorCardClick}
        />
      )}
      {currentGuarantorForm.guarantor_type === GuarantorTypes.COMPANY && (
        <AdminCompanyGuarantorForm
          formData={currentGuarantorForm}
          handleGuarantorChange={(e) => handleGuarantorChange(e, GuarantorTypes.COMPANY)}
        />
      )}
      {currentGuarantorForm.guarantor_type === GuarantorTypes.THIRDPARTY && (
        <AdminThirdPartyGuarantorForm
          formData={currentGuarantorForm}
          handleGuarantorChange={(e) => handleGuarantorChange(e, GuarantorTypes.THIRDPARTY)}
        />
      )}
    </form>
  );
}
