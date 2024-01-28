import { SelectableCard } from "../../../components/UI/SelectableCard";
import { ProfessionalSituationForm } from "../../../components/views/tenant-files/tenant-forms/professional-situation-form";
import { AdminProfessionalSituationForm } from "./admin-professional-situation-form";
import { TenantNationalities } from "@/types/database/Tenant/TenantNationalities";
import { formatDate } from "@/lib/utils";

type Props = {
  formData: any;
  tenantSituations: any;
  tenantNationalities: any;
  tenantResidencePermitDurations: any;
  handleTenantChange: any;
  handleOnSelectableTenantCardClick: any;
};

export function AdminPhysicalPersonTenantForm({
  formData,
  tenantSituations,
  tenantNationalities,
  tenantResidencePermitDurations,
  handleTenantChange,
  handleOnSelectableTenantCardClick,
}: Props) {
  return (
    <>
      <div className="px-10 pb-10 space-y-5">
        <div className="flex flex-col sm:flex-row item-center gap-5 sm:gap-10">
          <div className="w-full space-y-2">
            <p className="font-semibold">Prénom</p>
            <p>{formData?.firstname}</p>
          </div>
          <div className="w-full space-y-2">
            <p className="font-semibold">Nom</p>
            <p>{formData?.lastname}</p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row item-center gap-5 sm:gap-10">
          <div className="w-full space-y-2">
            <p className="font-semibold">Adresse e-mail</p>
            <p>{formData?.email}</p>
          </div>
          <div className="w-full space-y-2">
            <p className="font-semibold">Numéro de téléphone</p>
            <p>{formData?.phone_number}</p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row item-center gap-5 sm:gap-10">
          <div className="w-full space-y-2">
            <p className="font-semibold">Lieu de naissance</p>
            <p>{formData?.place_of_birth}</p>
          </div>
          <div className="w-full space-y-2">
            <p className="font-semibold">Date de naissance</p>
            <p>{formatDate(formData?.date_of_birth)}</p>
          </div>
        </div>
      </div>

      <hr />
      <div className="p-10 space-y-5">
        <AdminProfessionalSituationForm formData={formData} handleChange={handleTenantChange} />
      </div>
      <hr />
      {formData?.additional_informations ? (
        <>
          <div className="p-10 space-y-5">
            <div className="flex item-center space-x-10">
              <div className="w-full space-y-2">
                <p className="font-semibold">Informations supplémentaires</p>
                <p>{formData?.additional_informations}</p>
              </div>
            </div>
          </div>
          <hr />
        </>
      ) : null}

      <div className="p-10 space-y-5">
        <p className="font-semibold sm:leading-none">Quelle est la situation du locataire ?</p>
        <p>{formData?.tenant_situation}</p>
        <p className="font-semibold sm:leading-none">Quelle est la nationalité du locataire ?</p>
        <p>{formData?.nationality} </p>
        {formData.nationality === TenantNationalities.OTHER ? (
          <>
            <p className="font-semibold sm:leading-none">
              Quelle est la durée de validité restante du titre de séjour du locataire ?
            </p>

            <p>{formData.residence_permit_duration}</p>
          </>
        ) : null}
      </div>
    </>
  );
}
