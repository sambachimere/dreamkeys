type Props = {
  formData: any;
  handleGuarantorChange: any;
};

export function AdminCompanyGuarantorForm({ formData, handleGuarantorChange }: Props) {
  return (
    <>
      <div className="px-10 pb-10 space-y-5">
        <div className="flex flex-col sm:flex-row item-center gap-5 sm:gap-10">
          <div className="w-full space-y-2">
            <p className="font-semibold">Nom de la société</p>
            <p>{formData.company_name}</p>
          </div>
          <div className="w-full space-y-2">
            <p className="font-semibold">Numéro RCS (optionnel)</p>
            <p>{formData.rcs_number}</p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row item-center gap-5 sm:gap-10">
          <div className="w-full space-y-2">
            <p className="font-semibold">Adresse e-mail</p>
            <p>{formData.email}</p>
          </div>
          <div className="w-full space-y-2">
            <p className="font-semibold">Numéro de téléphone</p>
            <p>{formData.phone_number}</p>
          </div>
        </div>
        <div className="flex item-center gap-10">
          <div className="w-full space-y-2">
            <p className="font-semibold">Date de création</p>
            <p>{formData.date_of_creation}</p>
          </div>
          <div className="hidden sm:block w-full" />
        </div>
      </div>
      <hr />
      {formData?.additional_informations ? (
        <>
          <div className="p-10 space-y-5">
            <div className="flex item-center space-x-10">
              <div className="w-full space-y-2">
                <p className="font-semibold">Informations supplémentaires</p>
                <p>{formData?.additional_informations}</p>
              </div>
            </div>
          </div>
          <hr />
        </>
      ) : null}
    </>
  );
}
