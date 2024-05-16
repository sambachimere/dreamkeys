import { GuarantorThirdParties } from "@/types/database/guarantor/guarantor-third-parties";
import React from "react";
import { useTranslation } from "react-i18next";

type Props = {
  formData: any;
  handleGuarantorChange: any;
};

export function ThirdPartyGuarantorForm({ formData, handleGuarantorChange }: Props) {
  const { t } = useTranslation();
  return (
    <>
      <div className="space-y-5 px-10 pb-10">
        <div className="item-center flex flex-col gap-5 sm:flex-row sm:gap-10">
          <div className="w-full space-y-2">
            <label htmlFor="third-party-name-select" className="font-semibold">
              Type de garantie
            </label>
            <select
              name="thirdparty_name"
              id="third-party-name-select"
              className="w-full rounded-full border border-grayDK"
              onChange={handleGuarantorChange}
              value={formData.thirdparty_name}
            >
              <option value="">--Choisir une option--</option>
              {Object.keys(GuarantorThirdParties).map((key) => (
                <option key={key} value={key}>
                  {t(`_GuarantorThirdParties_${key}`)}
                </option>
              ))}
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
              className="w-full rounded-full border border-grayDK"
            />
          </div>
        </div>
      </div>
      <hr />
      <div className="space-y-5 p-5 md:p-10">
        <div className="item-center flex space-x-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Informations supplémentaires</label>
            <textarea
              name="additional_informations"
              rows={5}
              value={formData.additional_informations}
              placeholder="Vous pouvez ici décrire la nature de la personne morale, le montant de la garantie qu’elle couvre ou tout autre élément relatif à son activité."
              onChange={handleGuarantorChange}
              className="w-full rounded-[8px] border border-grayDK"
            />
          </div>
        </div>
      </div>
    </>
  );
}
