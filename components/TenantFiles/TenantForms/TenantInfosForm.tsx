import { SelectableCard } from "@/components/UI/SelectableCard";
import { PhysicalPersonTenantForm } from "./PhysicalPersonTenantForm";
import { CompanyTenantForm } from "./CompanyTenantForm";

export function TenantInfosForm({
  formDataPhysicalPerson,
  formDataCompany,
  flatTenantTypes,
  flatTenantSituations,
  flatTenantNationalities,
  tenantResidencePermitDurations,
  handleChange,
  handleOnSelectableCardClick,
  handleSubmit,
}) {
  return (
    <form onSubmit={handleSubmit} className="shadow-shadowDK rounded-[8px]">
      <div className="p-10 space-y-5">
        <p className="font-semibold leading-none">Quelle est la nature de ce locataire ?</p>
        <div className="grid grid-cols-2 gap-10">
          {flatTenantTypes.map((flatTenantType) => (
            <SelectableCard
              key={flatTenantType.id}
              handleOnCardClick={() => handleOnSelectableCardClick("flatTenantType", flatTenantType.id)}
              name={flatTenantType.name}
              selected={flatTenantType.selected}
              SVGWidth={flatTenantType.SVGWidth}
            >
              {flatTenantType.selected ? flatTenantType.selectedSVG : flatTenantType.SVG}
            </SelectableCard>
          ))}
        </div>
      </div>

      {flatTenantTypes[0].selected && (
        <PhysicalPersonTenantForm
          formData={formDataPhysicalPerson}
          flatTenantSituations={flatTenantSituations}
          flatTenantNationalities={flatTenantNationalities}
          tenantResidencePermitDurations={tenantResidencePermitDurations}
          handleChange={(e) => handleChange(e, "physicalPerson")}
          handleOnSelectableCardClick={handleOnSelectableCardClick}
        />
      )}
      {flatTenantTypes[1].selected && (
        <CompanyTenantForm formData={formDataCompany} handleChange={(e) => handleChange(e, "company")} />
      )}
    </form>
  );
}
