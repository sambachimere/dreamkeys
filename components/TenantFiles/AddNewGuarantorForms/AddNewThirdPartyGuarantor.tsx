import React from "react";

type Props = {
  formData: any;
  handleChange: any;
  handleOnSelectableCardClick: any;
  tenants: any;
};

export function AddNewThirdPartyGuarantorForm({ formData, handleChange }: Props) {
  return (
    <>
      <div className="px-10 pb-10 space-y-5">
        <div className="flex item-center space-x-10">
          <div className="w-full space-y-2">
            <label htmlFor="third-party-name-select" className="font-semibold">
              Type de garantie
            </label>
            <select
              name="thirdPartyName"
              id="third-party-name-select"
              className="rounded-full w-full border border-grayDK"
              onChange={handleChange}
              value={formData.thirdPartyName}
            >
              <option value="">--Choisir une option--</option>
              <option value="Garantme">Garantme</option>
              <option value="Visale">Visale</option>
              <option value="Autre">Autre</option>
            </select>
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Référence du contrat</label>
            <input
              type="text"
              name="contractReference"
              placeholder="#XZF2497"
              value={formData.contractReference}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
        </div>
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
              placeholder="Vous pouvez ici décrire la nature de la personne morale, le montant de la garantie qu’elle couvre ou tout autre élément relatif à son activité."
              onChange={handleChange}
              className="rounded-[8px] w-full border border-grayDK"
            />
          </div>
        </div>
      </div>
    </>
  );
}
