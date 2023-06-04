type Props = {
  formData: any;
  handleChange: any;
};

export function CompanyTenantForm({ formData, handleChange }: Props) {
  return (
    <>
      <div className="px-10 pb-10 space-y-5">
        <div className="flex item-center space-x-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Nom de la société</label>
            <input
              type="text"
              name="companyName"
              placeholder="Dupont Société"
              value={formData.companyName}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Numéro RCS (optionnel)</label>
            <input
              type="text"
              name="RCSNumber"
              placeholder="RCS Paris 654 987 321"
              value={formData.RCSNumber}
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
              placeholder="prenom.nom@dupontsociete.com"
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
            <label className="font-semibold">Date de création</label>
            <input
              type="date"
              name="dateOfCreation"
              value={formData.dateOfCreation}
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
            <label className="font-semibold">Informations supplémentaires</label>
            <textarea
              name="moreInfos"
              rows={5}
              value={formData.moreInfos}
              placeholder="Présentez-nous ce locataire et son projet de location ! (activité professionnelle, raisons de l’emménagement, etc.) Flatlooker accorde une grande importance au projet de vie de ses locataires."
              onChange={handleChange}
              className="rounded-[8px] w-full border border-grayDK"
            />
          </div>
        </div>
      </div>
    </>
  );
}
