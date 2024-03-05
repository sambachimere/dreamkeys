type Props = {
  formData: any;
  handleGuarantorChange: any;
};

export function AdminThirdPartyGuarantorForm({ formData }: Props) {
  return (
    <>
      <div className="space-y-5 px-10 pb-10">
        <div className="item-center flex flex-col gap-5 sm:flex-row sm:gap-10">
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
      <div className="space-y-5 p-10">
        <div className="item-center flex space-x-10">
          <div className="w-full space-y-2">
            <p className="font-semibold">Informations supplémentaires</p>
            <p>{formData?.additional_informations}</p>
          </div>
        </div>
      </div>
    </>
  );
}
