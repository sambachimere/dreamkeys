import { SelectableCard } from "@/components/UI/SelectableCard";
import { PhysicalPersonGuarantorForm } from "../GuarantorForms/PhysicalPersonGuarantorForm";
import { CompanyGuarantorForm } from "../GuarantorForms/CompanyGuarantorForm";
import { GuarantorTypes } from "@/types/database/Guarantor/GuarantorTypes";
import { useEffect } from "react";
import { ThirdPartyGuarantorForm } from "./ThirdPartyGuarantorForm";

export function GuarantorInfosForm({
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
        <div className="grid sm:grid-cols-3 gap-5 sm:gap-10">
          {guarantorTypes.map((guarantorType) => (
            <SelectableCard
              key={guarantorType.id}
              handleOnCardClick={() => handleOnSelectableGuarantorCardClick("guarantorType", guarantorType.id)}
              name={guarantorType.name}
              selected={guarantorType.selected}
              SVGWidth={guarantorType.SVGWidth}
              useTailwind={guarantorType.useTailwind}
            >
              {guarantorType.selected ? guarantorType.selectedSVG : guarantorType.SVG}
            </SelectableCard>
          ))}
        </div>
      </div>

      {currentGuarantorForm.guarantor_type === GuarantorTypes.PERSON && (
        <PhysicalPersonGuarantorForm
          formData={currentGuarantorForm}
          guarantorSituations={guarantorSituations}
          guarantorNationalities={guarantorNationalities}
          guarantorResidencePermitDurations={guarantorResidencePermitDurations}
          handleGuarantorChange={(e) => handleGuarantorChange(e, GuarantorTypes.PERSON)}
          handleOnSelectableGuarantorCardClick={handleOnSelectableGuarantorCardClick}
        />
      )}
      {currentGuarantorForm.guarantor_type === GuarantorTypes.COMPANY && (
        <CompanyGuarantorForm
          formData={currentGuarantorForm}
          handleGuarantorChange={(e) => handleGuarantorChange(e, GuarantorTypes.COMPANY)}
        />
      )}
      {currentGuarantorForm.guarantor_type === GuarantorTypes.THIRDPARTY && (
        <ThirdPartyGuarantorForm
          formData={currentGuarantorForm}
          handleGuarantorChange={(e) => handleGuarantorChange(e, GuarantorTypes.THIRDPARTY)}
        />
      )}
    </form>
  );
}
