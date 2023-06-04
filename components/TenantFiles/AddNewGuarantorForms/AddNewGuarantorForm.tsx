import { SelectableCard } from "@/components/UI/SelectableCard";
import { AddNewPhysicalPersonGuarantorForm } from "./AddNewPhysicalPersonGuarantorForm";
import { AddNewCompanyGuarantorForm } from "./AddNewCompanyGuarantorCard";
import { AddNewThirdPartyGuarantorForm } from "./AddNewThirdPartyGuarantor";

export function AddNewGuarantorForm({
  formDataPhysicalPerson,
  formDataCompany,
  formDataThirdParty,
  flatGuarantorTypes,
  flatGuarantorSituations,
  flatGuarantorNationalities,
  guarantorResidencePermitDurations,
  tenants,
  handleOnSelectableCardClick,
  handleChange,
  handleSubmit,
}) {
  return (
    <form onSubmit={handleSubmit} className="shadow-shadowDK rounded-[8px]">
      <div className="p-10 space-y-5">
        <p className="font-semibold leading-none">Quelle est la nature de ce garant ?</p>
        <div className="grid grid-cols-3 gap-10">
          {flatGuarantorTypes.map((flatGuarantorType) => (
            <SelectableCard
              key={flatGuarantorType.id}
              handleOnCardClick={() => handleOnSelectableCardClick("flatGuarantorType", flatGuarantorType.id)}
              name={flatGuarantorType.name}
              selected={flatGuarantorType.selected}
              SVGWidth={flatGuarantorType.SVGWidth}
            >
              {flatGuarantorType.selected ? flatGuarantorType.selectedSVG : flatGuarantorType.SVG}
            </SelectableCard>
          ))}
        </div>
      </div>
      {flatGuarantorTypes[0].selected && (
        <AddNewPhysicalPersonGuarantorForm
          formData={formDataPhysicalPerson}
          handleChange={(e) => handleChange(e, "physicalPerson")}
          flatGuarantorSituations={flatGuarantorSituations}
          handleOnSelectableCardClick={handleOnSelectableCardClick}
          flatGuarantorNationalities={flatGuarantorNationalities}
          guarantorResidencePermitDurations={guarantorResidencePermitDurations}
          tenants={tenants}
        />
      )}
      {flatGuarantorTypes[1].selected && (
        <AddNewCompanyGuarantorForm
          formData={formDataCompany}
          handleChange={(e) => handleChange(e, "company")}
          handleOnSelectableCardClick={handleOnSelectableCardClick}
          tenants={tenants}
        />
      )}
      {flatGuarantorTypes[2].selected && (
        <AddNewThirdPartyGuarantorForm
          formData={formDataThirdParty}
          handleChange={(e) => handleChange(e, "thirdParty")}
          handleOnSelectableCardClick={handleOnSelectableCardClick}
          tenants={tenants}
        />
      )}
    </form>
  );
}
