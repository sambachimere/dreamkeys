import { SelectableCard } from "@/components/UI/SelectableCard";
import { PhysicalPersonTenantForm } from "../../../components/views/tenant-files/tenant-forms/physical-person-tenant-form";
import { AdminPhysicalPersonTenantForm } from "@/app/(admin)/components/admin-physical-person-tenant-form";
import { AdminCompanyTenantForm } from "@/app/(admin)/components/admin-company-tenant-form";
import { CompanyTenantForm } from "../../../components/views/tenant-files/tenant-forms/company-tenant-form";
import { TenantTypes } from "@/types/database/Tenant/TenantTypes";

export function AdminTenantInfosForm({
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
        <p>{currentTenantForm.tenant_type}</p>
      </div>

      {currentTenantForm.tenant_type === TenantTypes.PERSON && (
        <AdminPhysicalPersonTenantForm
          formData={currentTenantForm}
          tenantSituations={tenantSituations}
          tenantNationalities={tenantNationalities}
          tenantResidencePermitDurations={tenantResidencePermitDurations}
          handleTenantChange={(e) => handleTenantChange(e)}
          handleOnSelectableTenantCardClick={handleOnSelectableTenantCardClick}
        />
      )}
      {currentTenantForm.tenant_type === TenantTypes.COMPANY && (
        <AdminCompanyTenantForm formData={currentTenantForm} handleTenantChange={(e) => handleTenantChange(e)} />
      )}
    </form>
  );
}
