import { SelectableCard } from "@/components/ui/custom/selectable-card-legacy";
import { PhysicalPersonTenantForm } from "./physical-person-tenant-form-legacy";
import { CompanyTenantForm } from "./company-tenant-form-legacy";
import { TenantTypes } from "@/types/database/tenant/tenant-types";
import { useTranslation } from "react-i18next";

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
  const { t } = useTranslation();

  return (
    <form onSubmit={handleSubmit} className="rounded-[8px] shadow-shadowDK">
      <div className="space-y-5 p-5 md:p-10">
        <p className="font-semibold sm:leading-none">Quelle est la nature de ce locataire ?</p>
        <div className="grid gap-5 sm:grid-cols-2 sm:gap-10">
          {tenantTypes.map((tenantType) => (
            <SelectableCard
              key={tenantType.id}
              handleOnCardClick={() => handleOnSelectableTenantCardClick("tenantType", tenantType.id)}
              name={t("_TenantTypes_" + tenantType.name)}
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
