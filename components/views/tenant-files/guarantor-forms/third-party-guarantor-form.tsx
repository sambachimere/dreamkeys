import React from "react";

type Props = {
  formData: any;
  handleGuarantorChange: any;
};

export function ThirdPartyGuarantorForm({ formData, handleGuarantorChange }: Props) {
  return (
    <>
      <div className="px-10 pb-10 space-y-5">
        <div className="flex flex-col sm:flex-row item-center gap-5 sm:gap-10">
          <div className="w-full space-y-2">
            <label htmlFor="third-party-name-select" className="font-semibold">
              Type de garantie
            </label>
            <select
              name="thirdparty_name"
              id="third-party-name-select"
              className="rounded-full w-full border border-grayDK"
              onChange={handleGuarantorChange}
              value={formData.thirdparty_name}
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
              name="contract_ref"
              placeholder="#XZF2497"
              value={formData.contract_ref}
              onChange={handleGuarantorChange}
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
              name="additional_informations"
              rows={5}
              value={formData.additional_informations}
              placeholder="Vous pouvez ici décrire la nature de la personne morale, le montant de la garantie qu’elle couvre ou tout autre élément relatif à son activité."
              onChange={handleGuarantorChange}
              className="rounded-[8px] w-full border border-grayDK"
            />
          </div>
        </div>
      </div>
    </>
  );
}
