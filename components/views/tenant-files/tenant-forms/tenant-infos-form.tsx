import { SelectableCard } from "@/components/UI/SelectableCard";
import { PhysicalPersonTenantForm } from "./physical-person-tenant-form";
import { CompanyTenantForm } from "./company-tenant-form";
import { TenantTypes } from "@/types/database/Tenant/TenantTypes";

export function TenantInfosForm({
  currentTenantForm,
  tenantTypes,
  tenantSituations,
  tenantNationalities,
  tenantResidencePermitDurations,
  handleTenantChange,
  handleOnSelectableTenantCardClick,
  handleSubmit,
}) {
  return (
    <form onSubmit={handleSubmit} className="shadow-shadowDK rounded-[8px]">
      <div className="p-10 space-y-5">
        <p className="font-semibold sm:leading-none">Quelle est la nature de ce locataire ?</p>
        <div className="grid sm:grid-cols-2 gap-5 sm:gap-10">
          {tenantTypes.map((tenantType) => (
            <SelectableCard
              key={tenantType.id}
              handleOnCardClick={() => handleOnSelectableTenantCardClick("tenantType", tenantType.id)}
              name={tenantType.name}
              selected={tenantType.selected}
              SVGWidth={tenantType.SVGWidth}
            >
              {tenantType.selected ? tenantType.selectedSVG : tenantType.SVG}
            </SelectableCard>
          ))}
        </div>
      </div>

      {currentTenantForm.tenant_type === TenantTypes.PERSON && (
        <PhysicalPersonTenantForm
          formData={currentTenantForm}
          tenantSituations={tenantSituations}
          tenantNationalities={tenantNationalities}
          tenantResidencePermitDurations={tenantResidencePermitDurations}
          handleTenantChange={(e) => handleTenantChange(e)}
          handleOnSelectableTenantCardClick={handleOnSelectableTenantCardClick}
        />
      )}
      {currentTenantForm.tenant_type === TenantTypes.COMPANY && (
        <CompanyTenantForm formData={currentTenantForm} handleTenantChange={(e) => handleTenantChange(e)} />
      )}
    </form>
  );
}
