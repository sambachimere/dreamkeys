import { SelectableCard } from "@/components/ui/custom/selectable-card-legacy";
import { GuarantorTypes } from "@/types/database/guarantor/guarantor-types";
import { ThirdPartyGuarantorForm } from "./third-party-guarantor-form";
import { CompanyGuarantorForm } from "./company-guarantor-form";
import { PhysicalPersonGuarantorForm } from "./physical-person-guarantor-form";
import { useTranslation } from "react-i18next";

export type GuarantorInfosFormProps = {
  currentGuarantorForm: any;
  guarantorTypes: any;
  guarantorSituations: any;
  guarantorNationalities: any;
  guarantorResidencePermitDurations: any;
  handleGuarantorChange: any;
  handleOnSelectableGuarantorCardClick: any;
  handleSubmit: any;
};
export function GuarantorInfosForm({
  currentGuarantorForm,
  guarantorTypes,
  guarantorSituations,
  guarantorNationalities,
  guarantorResidencePermitDurations,
  handleGuarantorChange,
  handleOnSelectableGuarantorCardClick,
  handleSubmit,
}: GuarantorInfosFormProps) {
  const { t } = useTranslation();

  return (
    <form onSubmit={handleSubmit} className="rounded-[8px] shadow-shadowDK">
      <div className="space-y-5 p-5 md:p-10">
        <p className="font-semibold sm:leading-none">Quelle est la nature de ce garant ?</p>
        <div className="grid gap-5 sm:grid-cols-3 sm:gap-10">
          {guarantorTypes.map((guarantorType) => (
            <SelectableCard
              key={guarantorType.id}
              handleOnCardClick={() => handleOnSelectableGuarantorCardClick("guarantorType", guarantorType.id)}
              name={t("_GuarantorTypes_" + guarantorType.name)}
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
      {currentGuarantorForm.guarantor_type === GuarantorTypes.PRIVATE && (
        <ThirdPartyGuarantorForm
          formData={currentGuarantorForm}
          handleGuarantorChange={(e) => handleGuarantorChange(e, GuarantorTypes.PRIVATE)}
        />
      )}
    </form>
  );
}
