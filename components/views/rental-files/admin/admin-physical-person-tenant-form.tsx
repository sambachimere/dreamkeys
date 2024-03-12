import { AdminProfessionalSituationForm } from '@/components/views/rental-files/admin/admin-professional-situation-form';

import { TenantNationalities } from '@/types/database/tenant/tenant-nationalities';

import { formatDate } from '@/lib/utils';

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
  handleTenantChange,
}: Props) {
  return (
    <>
      <div className="space-y-5 px-10 pb-10">
        <div className="item-center flex flex-col gap-5 sm:flex-row sm:gap-10">
          <div className="w-full space-y-2">
            <p className="font-semibold">Prénom</p>
            <p>{formData?.firstname}</p>
          </div>
          <div className="w-full space-y-2">
            <p className="font-semibold">Nom</p>
            <p>{formData?.lastname}</p>
          </div>
        </div>
        <div className="item-center flex flex-col gap-5 sm:flex-row sm:gap-10">
          <div className="w-full space-y-2">
            <p className="font-semibold">Adresse e-mail</p>
            <p>{formData?.email}</p>
          </div>
          <div className="w-full space-y-2">
            <p className="font-semibold">Numéro de téléphone</p>
            <p>{formData?.phone_number}</p>
          </div>
        </div>
        <div className="item-center flex flex-col gap-5 sm:flex-row sm:gap-10">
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
      <div className="space-y-5 p-10">
        <AdminProfessionalSituationForm formData={formData} />
      </div>
      <hr />
      {formData?.additional_informations ? (
        <>
          <div className="space-y-5 p-10">
            <div className="item-center flex space-x-10">
              <div className="w-full space-y-2">
                <p className="font-semibold">Informations supplémentaires</p>
                <p>{formData?.additional_informations}</p>
              </div>
            </div>
          </div>
          <hr />
        </>
      ) : null}

      <div className="space-y-5 p-10">
        <p className="font-semibold sm:leading-none">
          Quelle est la situation du locataire ?
        </p>
        <p>{formData?.tenant_situation}</p>
        <p className="font-semibold sm:leading-none">
          Quelle est la nationalité du locataire ?
        </p>
        <p>{formData?.nationality} </p>
        {formData.nationality === TenantNationalities.OTHER ? (
          <>
            <p className="font-semibold sm:leading-none">
              Quelle est la durée de validité restante du titre de séjour du
              locataire ?
            </p>

            <p>{formData.residence_permit_duration}</p>
          </>
        ) : null}
      </div>
    </>
  );
}
