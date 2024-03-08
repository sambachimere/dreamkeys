import { formatDateFromDbToInput } from '@/lib/utils';
import { SelectableCard } from '@/components/ui/custom/selectable-card-legacy';
import { ProfessionalSituationForm } from '../tenant-forms/professional-situation-form';

type Props = {
  formData: any;
  guarantorSituations: any;
  guarantorNationalities: any;
  guarantorResidencePermitDurations: any;
  handleGuarantorChange: any;
  handleOnSelectableGuarantorCardClick: any;
};

export function PhysicalPersonGuarantorForm({
  formData,
  guarantorSituations,
  guarantorNationalities,
  guarantorResidencePermitDurations,
  handleGuarantorChange,
  handleOnSelectableGuarantorCardClick,
}: Props) {
  // useEffect(() => {
  //   // console.log("formData", formData);
  // }, [formData]);

  return (
    <>
      <div className="space-y-5 px-10 pb-10">
        <div className="item-center flex space-x-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Prénom</label>
            <input
              type="text"
              name="firstname"
              placeholder="Paul"
              value={formData?.firstname}
              onChange={handleGuarantorChange}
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
              onChange={handleGuarantorChange}
              className="border-grayDK w-full rounded-full border"
            />
          </div>
        </div>
        <div className="item-center flex space-x-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Adresse e-mail</label>
            <input
              type="email"
              name="email"
              placeholder="paul.dupont@mail.com"
              value={formData?.email}
              onChange={handleGuarantorChange}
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
              onChange={handleGuarantorChange}
              className="border-grayDK w-full rounded-full border"
            />
          </div>
        </div>
        <div className="item-center flex space-x-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Lieu de naissance</label>
            <input
              type="text"
              name="place_of_birth"
              value={formData?.place_of_birth}
              onChange={handleGuarantorChange}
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
              onChange={handleGuarantorChange}
              className="border-grayDK w-full rounded-full border"
            />
          </div>
        </div>
      </div>

      <hr />
      <div className="space-y-5 p-10">
        <ProfessionalSituationForm
          formData={formData}
          handleChange={handleGuarantorChange}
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
              onChange={handleGuarantorChange}
              className="border-grayDK w-full rounded-[8px] border"
              placeholder="Présentez-nous ce locataire et son projet de location ! (activité professionnelle, raisons de l’emménagement, etc.) DreamKeys accorde une grande importance au projet de vie de ses locataires."
            />
          </div>
        </div>
      </div>
      <hr />
      <div className="space-y-5 p-10">
        <p className="font-semibold leading-none">
          Quelle est la situation du garant ?
        </p>
        <div className="grid grid-cols-3 gap-10 pb-5">
          {guarantorSituations.map((guarantorSituation) => (
            <SelectableCard
              key={guarantorSituation?.id}
              handleOnCardClick={() =>
                handleOnSelectableGuarantorCardClick(
                  'guarantorSituation',
                  guarantorSituation.id,
                )
              }
              name={guarantorSituation?.name}
              selected={guarantorSituation?.selected}
              SVGWidth={guarantorSituation?.SVGWidth}
              useTailwind={guarantorSituation.useTailwind}
            >
              {guarantorSituation?.selected
                ? guarantorSituation?.selectedSVG
                : guarantorSituation?.SVG}
            </SelectableCard>
          ))}
        </div>
        <p className="font-semibold leading-none">
          Quelle est la nationalité du garant ?
        </p>
        <div className="grid grid-cols-3 gap-10 pb-5">
          {guarantorNationalities.map((guarantorNationality) => (
            <SelectableCard
              key={guarantorNationality.id}
              handleOnCardClick={() =>
                handleOnSelectableGuarantorCardClick(
                  'guarantorNationality',
                  guarantorNationality.id,
                )
              }
              name={guarantorNationality.name}
              selected={guarantorNationality.selected}
              SVGWidth={guarantorNationality.SVGWidth}
            >
              {guarantorNationality.selected
                ? guarantorNationality.selectedSVG
                : guarantorNationality.SVG}
            </SelectableCard>
          ))}
        </div>
        {guarantorNationalities[1].selected === true ? (
          <>
            <p className="font-semibold leading-none">
              Quelle est la durée de validité restante du titre de séjour du
              locataire ?
            </p>
            <div className="grid grid-cols-3 gap-10 pb-5">
              {guarantorResidencePermitDurations.map(
                (guarantorResidencePermitDuration) => (
                  <SelectableCard
                    key={guarantorResidencePermitDuration.id}
                    handleOnCardClick={() =>
                      handleOnSelectableGuarantorCardClick(
                        'guarantorResidencePermitDuration',
                        guarantorResidencePermitDuration.id,
                      )
                    }
                    name={guarantorResidencePermitDuration.name}
                    selected={guarantorResidencePermitDuration.selected}
                    SVGWidth={guarantorResidencePermitDuration.SVGWidth}
                  >
                    {guarantorResidencePermitDuration.selected
                      ? guarantorResidencePermitDuration.selectedSVG
                      : guarantorResidencePermitDuration.SVG}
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
