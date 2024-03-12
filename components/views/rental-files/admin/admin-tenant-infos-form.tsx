import { AdminPhysicalPersonTenantForm } from '@/components/views/rental-files/admin/admin-physical-person-tenant-form';
import { AdminCompanyTenantForm } from '@/components/views/rental-files/admin/admin-company-tenant-form';

import { TenantTypes } from '@/types/database/tenant/tenant-types';

export function AdminTenantInfosForm({
  currentTenantForm,
  tenantSituations,
  tenantNationalities,
  tenantResidencePermitDurations,
  handleTenantChange,
  handleOnSelectableTenantCardClick,
  handleSubmit,
}) {
  return (
    <form onSubmit={handleSubmit} className="shadow-shadowDK rounded-[8px]">
      <div className="space-y-5 p-10">
        <p className="font-semibold sm:leading-none">
          Quelle est la nature de ce locataire ?
        </p>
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
        <AdminCompanyTenantForm
          formData={currentTenantForm}
          handleTenantChange={(e) => handleTenantChange(e)}
        />
      )}
    </form>
  );
}
