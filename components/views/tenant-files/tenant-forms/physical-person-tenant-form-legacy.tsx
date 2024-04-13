import { SelectableCard } from '@/components/ui/custom/selectable-card-legacy';
import { ProfessionalSituationForm } from './professional-situation-form';

import { formatDateFromDbToInput } from '@/lib/utils';
import { useTranslation } from 'react-i18next';

type Props = {
  formData: any;
  tenantSituations: any;
  tenantNationalities: any;
  tenantResidencePermitDurations: any;
  handleTenantChange: any;
  handleOnSelectableTenantCardClick: any;
};

export function PhysicalPersonTenantForm({
  formData,
  tenantSituations,
  tenantNationalities,
  tenantResidencePermitDurations,
  handleTenantChange,
  handleOnSelectableTenantCardClick,
}: Props) {
  const { t } = useTranslation()

  return (
    <>
      <div className="space-y-5 px-10 pb-10">
        <div className="item-center flex flex-col gap-5 sm:flex-row sm:gap-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Prénom</label>
            <input
              type="text"
              name="firstname"
              placeholder="Paul"
              value={formData?.firstname}
              onChange={handleTenantChange}
              className="border-grayDK w-full rounded-full border"
            />
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Nom</label>
            <input
              type="text"
              name="lastname"
              placeholder="Dupont"
              value={formData?.lastname}
              onChange={handleTenantChange}
              className="border-grayDK w-full rounded-full border"
            />
          </div>
        </div>
        <div className="item-center flex flex-col gap-5 sm:flex-row sm:gap-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Adresse e-mail</label>
            <input
              type="email"
              name="email"
              placeholder="paul.dupont@mail.com"
              value={formData?.email}
              onChange={handleTenantChange}
              className="border-grayDK w-full rounded-full border"
            />
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Numéro de téléphone</label>
            <input
              type="tel"
              name="phone_number"
              placeholder="0605040302"
              value={formData?.phone_number}
              onChange={handleTenantChange}
              className="border-grayDK w-full rounded-full border"
            />
          </div>
        </div>
        <div className="item-center flex flex-col gap-5 sm:flex-row sm:gap-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Lieu de naissance</label>
            <input
              type="text"
              name="place_of_birth"
              value={formData?.place_of_birth}
              onChange={handleTenantChange}
              className="border-grayDK w-full rounded-full border"
            />
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Date de naissance</label>
            <input
              type="date"
              name="date_of_birth"
              value={
                formData?.date_of_birth
                  ? formatDateFromDbToInput(formData.date_of_birth)
                  : ''
              }
              onChange={handleTenantChange}
              className="border-grayDK w-full rounded-full border"
            />
          </div>
        </div>
      </div>

      <hr />
      <div className="space-y-5 p-10">
        <ProfessionalSituationForm
          formData={formData}
          handleChange={handleTenantChange}
        />
      </div>
      <hr />
      <div className="space-y-5 p-10">
        <div className="item-center flex space-x-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">
              Informations supplémentaires
            </label>
            <textarea
              name="additional_informations"
              rows={5}
              value={formData?.additional_informations}
              onChange={handleTenantChange}
              className="border-grayDK w-full rounded-[8px] border"
              placeholder="Présentez-nous ce locataire et son projet de location ! (activité professionnelle, raisons de l’emménagement, etc.) DreamKeys accorde une grande importance au projet de vie de ses locataires."
            />
          </div>
        </div>
      </div>
      <hr />
      <div className="space-y-5 p-10">
        <p className="font-semibold sm:leading-none">
          Quelle est la situation du locataire ?
        </p>
        <div className="grid gap-5 pb-5 sm:grid-cols-3 sm:gap-10">
          {tenantSituations.map((flatTenantSituation) => (
            <SelectableCard
              key={flatTenantSituation?.id}
              handleOnCardClick={() =>
                handleOnSelectableTenantCardClick(
                  'tenantSituation',
                  flatTenantSituation.id,
                )
              }
              name={t('_TenantSituations_' + flatTenantSituation?.name)}
              selected={flatTenantSituation?.selected}
              SVGWidth={flatTenantSituation?.SVGWidth}
              useTailwind={flatTenantSituation.useTailwind}
            >
              {flatTenantSituation?.selected
                ? flatTenantSituation?.selectedSVG
                : flatTenantSituation?.SVG}
            </SelectableCard>
          ))}
        </div>
        <p className="font-semibold sm:leading-none">
          Quelle est la nationalité du locataire ?
        </p>
        <div className="grid gap-5 pb-5 sm:grid-cols-3 sm:gap-10">
          {tenantNationalities.map((flatTenantNationality) => (
            <SelectableCard
              key={flatTenantNationality.id}
              handleOnCardClick={() =>
                handleOnSelectableTenantCardClick(
                  'tenantNationality',
                  flatTenantNationality.id,
                )
              }
              name={flatTenantNationality.name}
              selected={flatTenantNationality.selected}
              SVGWidth={flatTenantNationality.SVGWidth}
            >
              {flatTenantNationality.selected
                ? flatTenantNationality.selectedSVG
                : flatTenantNationality.SVG}
            </SelectableCard>
          ))}
        </div>
        {tenantNationalities[1].selected === true ? (
          <>
            <p className="font-semibold sm:leading-none">
              Quelle est la durée de validité restante du titre de séjour du
              locataire ?
            </p>
            <div className="grid gap-5 pb-5 sm:grid-cols-3 sm:gap-10">
              {tenantResidencePermitDurations.map(
                (tenantResidencePermitDuration) => (
                  <SelectableCard
                    key={tenantResidencePermitDuration.id}
                    handleOnCardClick={() =>
                      handleOnSelectableTenantCardClick(
                        'tenantResidencePermitDuration',
                        tenantResidencePermitDuration.id,
                      )
                    }
                    name={tenantResidencePermitDuration.name}
                    selected={tenantResidencePermitDuration.selected}
                    SVGWidth={tenantResidencePermitDuration.SVGWidth}
                  >
                    {tenantResidencePermitDuration.selected
                      ? tenantResidencePermitDuration.selectedSVG
                      : tenantResidencePermitDuration.SVG}
                  </SelectableCard>
                ),
              )}
            </div>
          </>
        ) : null}
      </div>
    </>
  );
}
