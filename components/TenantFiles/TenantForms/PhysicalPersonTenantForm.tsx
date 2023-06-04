import { SelectableCard } from "../../UI/SelectableCard";
import { ProfessionalSituationForm } from "./ProfessionalSituationForm";

type Props = {
  formData: any;
  flatTenantSituations: any;
  flatTenantNationalities: any;
  tenantResidencePermitDurations: any;
  handleChange: any;
  handleOnSelectableCardClick: any;
};

export function PhysicalPersonTenantForm({
  formData,
  flatTenantSituations,
  flatTenantNationalities,
  tenantResidencePermitDurations,
  handleChange,
  handleOnSelectableCardClick,
}: Props) {
  return (
    <>
      <div className="px-10 pb-10 space-y-5">
        <div className="flex item-center space-x-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Prénom</label>
            <input
              type="text"
              name="firstName"
              placeholder="Paul"
              value={formData.firstName}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Nom</label>
            <input
              type="text"
              name="lastName"
              placeholder="Dupont"
              value={formData.lastName}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
        </div>
        <div className="flex item-center space-x-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Adresse e-mail</label>
            <input
              type="email"
              name="email"
              placeholder="paul.dupont@mail.com"
              value={formData.email}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Numéro de téléphone</label>
            <input
              type="tel"
              name="tel"
              placeholder="0605040302"
              value={formData.tel}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
        </div>
        <div className="flex item-center space-x-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Lieu de naissance</label>
            <input
              type="text"
              name="placeOfBirth"
              value={formData.placeOfBirth}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Date de naissance</label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
        </div>
      </div>

      <hr />
      <div className="p-10 space-y-5">
        <ProfessionalSituationForm formData={formData} handleChange={handleChange} />
      </div>
      <hr />
      <div className="p-10 space-y-5">
        <div className="flex item-center space-x-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Informations supplémentaires</label>
            <textarea
              name="moreInfos"
              rows={5}
              value={formData.moreInfos}
              onChange={handleChange}
              className="rounded-[8px] w-full border border-grayDK"
              placeholder="Présentez-nous ce locataire et son projet de location ! (activité professionnelle, raisons de l’emménagement, etc.) Flatlooker accorde une grande importance au projet de vie de ses locataires."
            />
          </div>
        </div>
      </div>
      <hr />
      <div className="p-10 space-y-5">
        <p className="font-semibold leading-none">Quelle est la situation du locataire ?</p>
        <div className="grid grid-cols-3 gap-10 pb-5">
          {flatTenantSituations.map((flatTenantSituation) => (
            <SelectableCard
              key={flatTenantSituation.id}
              handleOnCardClick={() => handleOnSelectableCardClick("flatTenantSituation", flatTenantSituation.id)}
              name={flatTenantSituation.name}
              selected={flatTenantSituation.selected}
              SVGWidth={flatTenantSituation.SVGWidth}
            >
              {flatTenantSituation.selected ? flatTenantSituation.selectedSVG : flatTenantSituation.SVG}
            </SelectableCard>
          ))}
        </div>
        <p className="font-semibold leading-none">Quelle est la nationalité du locataire ?</p>
        <div className="grid grid-cols-3 gap-10 pb-5">
          {flatTenantNationalities.map((flatTenantNationality) => (
            <SelectableCard
              key={flatTenantNationality.id}
              handleOnCardClick={() => handleOnSelectableCardClick("flatTenantNationality", flatTenantNationality.id)}
              name={flatTenantNationality.name}
              selected={flatTenantNationality.selected}
              SVGWidth={flatTenantNationality.SVGWidth}
            >
              {flatTenantNationality.selected ? flatTenantNationality.selectedSVG : flatTenantNationality.SVG}
            </SelectableCard>
          ))}
        </div>
        {flatTenantNationalities[1].selected === true ? (
          <>
            <p className="font-semibold leading-none">
              Quelle est la durée de validité restante du titre de séjour du locataire ?
            </p>
            <div className="grid grid-cols-3 gap-10 pb-5">
              {tenantResidencePermitDurations.map((tenantResidencePermitDuration) => (
                <SelectableCard
                  key={tenantResidencePermitDuration.id}
                  handleOnCardClick={() =>
                    handleOnSelectableCardClick("tenantResidencePermitDuration", tenantResidencePermitDuration.id)
                  }
                  name={tenantResidencePermitDuration.name}
                  selected={tenantResidencePermitDuration.selected}
                  SVGWidth={tenantResidencePermitDuration.SVGWidth}
                >
                  {tenantResidencePermitDuration.selected
                    ? tenantResidencePermitDuration.selectedSVG
                    : tenantResidencePermitDuration.SVG}
                </SelectableCard>
              ))}
            </div>
          </>
        ) : null}
      </div>
    </>
  );
}
