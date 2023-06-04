import React from "react";
import { SelectableCard } from "../../UI/SelectableCard";
import { ProfessionalSituationForm } from "@/components/TenantFiles/TenantForms/ProfessionalSituationForm";

type Props = {
  formData: any;
  handleChange: any;
  flatGuarantorSituations: any;
  handleOnSelectableCardClick: any;
  flatGuarantorNationalities: any;
  guarantorResidencePermitDurations: any;
  tenants: any;
};

export function AddNewPhysicalPersonGuarantorForm({
  formData,
  handleChange,
  flatGuarantorSituations,
  handleOnSelectableCardClick,
  flatGuarantorNationalities,
  guarantorResidencePermitDurations,
  tenants,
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
            <label className="font-semibold">Date de naissance</label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
          <div className="w-full" />
        </div>
      </div>
      <hr />
      <div className="p-10 space-y-5">
        <div className="flex item-center space-x-10">
          <div className="w-full space-y-2">
            <p className="font-semibold">Locataire(s) dont la personne se porte garante :</p>
            {tenants.map((tenant) => (
              <div
                onClick={() => handleOnSelectableCardClick("tenant", tenant.id)}
                className={`rounded-full w-full border ${
                  tenant.selected ? "border-greenDK text-greenDK" : "border-dashed border-grayDK"
                } p-2 text-center cursor-pointer`}
              >
                <p>{tenant.name}</p>
              </div>
            ))}
          </div>
          <div className="w-full" />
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
              placeholder="Vous pouvez laisser un message pour présenter ce garant, son activité professionnelle, etc."
            />
          </div>
        </div>
      </div>
      <hr />
      <div className="p-10 space-y-5">
        <p className="font-semibold leading-none">Quelle est la situation du garant ?</p>
        <div className="grid grid-cols-3 gap-10 pb-5">
          {flatGuarantorSituations.map((flatGuarantorSituation) => (
            <SelectableCard
              key={flatGuarantorSituation.id}
              handleOnCardClick={() => handleOnSelectableCardClick("flatGuarantorSituation", flatGuarantorSituation.id)}
              name={flatGuarantorSituation.name}
              selected={flatGuarantorSituation.selected}
              SVGWidth={flatGuarantorSituation.SVGWidth}
            >
              {flatGuarantorSituation.selected ? flatGuarantorSituation.selectedSVG : flatGuarantorSituation.SVG}
            </SelectableCard>
          ))}
        </div>
        <p className="font-semibold leading-none">Quelle est la nationalité du garant ?</p>
        <div className="grid grid-cols-3 gap-10 pb-5">
          {flatGuarantorNationalities.map((flatGuarantorNationality) => (
            <SelectableCard
              key={flatGuarantorNationality.id}
              handleOnCardClick={() => handleOnSelectableCardClick("flatGuarantorNationality", flatGuarantorNationality.id)}
              name={flatGuarantorNationality.name}
              selected={flatGuarantorNationality.selected}
              SVGWidth={flatGuarantorNationality.SVGWidth}
            >
              {flatGuarantorNationality.selected ? flatGuarantorNationality.selectedSVG : flatGuarantorNationality.SVG}
            </SelectableCard>
          ))}
        </div>
        {flatGuarantorNationalities[1].selected === true ? (
          <>
            <p className="font-semibold leading-none">Quelle est la durée de validité restante du titre de séjour du garant ?</p>
            <div className="grid grid-cols-3 gap-10 pb-5">
              {guarantorResidencePermitDurations.map((guarantorResidencePermitDuration) => (
                <SelectableCard
                  key={guarantorResidencePermitDuration.id}
                  handleOnCardClick={() =>
                    handleOnSelectableCardClick("guarantorResidencePermitDuration", guarantorResidencePermitDuration.id)
                  }
                  name={guarantorResidencePermitDuration.name}
                  selected={guarantorResidencePermitDuration.selected}
                  SVGWidth={guarantorResidencePermitDuration.SVGWidth}
                >
                  {guarantorResidencePermitDuration.selected
                    ? guarantorResidencePermitDuration.selectedSVG
                    : guarantorResidencePermitDuration.SVG}
                </SelectableCard>
              ))}
            </div>
          </>
        ) : null}
      </div>
    </>
  );
}
