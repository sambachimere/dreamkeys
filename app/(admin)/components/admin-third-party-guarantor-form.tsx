import React from "react";

type Props = {
  formData: any;
  handleGuarantorChange: any;
};

export function AdminThirdPartyGuarantorForm({ formData, handleGuarantorChange }: Props) {
  return (
    <>
      <div className="px-10 pb-10 space-y-5">
        <div className="flex flex-col sm:flex-row item-center gap-5 sm:gap-10">
          <div className="w-full space-y-2">
            <p className="font-semibold">Type de garantie</p>
            <p>{formData.thirdparty_name}</p>
          </div>
          <div className="w-full space-y-2">
            <p className="font-semibold">Référence du contrat</p>
            <p>{formData.contract_ref}</p>
          </div>
        </div>
      </div>
      <hr />
      <div className="p-10 space-y-5">
        <div className="flex item-center space-x-10">
          <div className="w-full space-y-2">
            <p className="font-semibold">Informations supplémentaires</p>
            <p>{formData?.additional_informations}</p>
          </div>
        </div>
      </div>
    </>
  );
}
