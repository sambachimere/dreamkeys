import { formatDateFromDbToInput } from "@/lib/utils";

type Props = {
  formData: any;
  handleTenantChange: any;
};

export function CompanyTenantForm({ formData, handleTenantChange }: Props) {
  return (
    <>
      <div className="px-10 pb-10 space-y-5">
        <div className="flex flex-col sm:flex-row item-center gap-5 sm:gap-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Nom de la société</label>
            <input
              type="text"
              name="company_name"
              placeholder="Dupont Société"
              value={formData.company_name}
              onChange={handleTenantChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Numéro RCS (optionnel)</label>
            <input
              type="text"
              name="rcs_number"
              placeholder="RCS Paris 654 987 321"
              value={formData.rcs_number}
              onChange={handleTenantChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row item-center gap-5 sm:gap-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Adresse e-mail</label>
            <input
              type="email"
              name="email"
              placeholder="prenom.nom@dupontsociete.com"
              value={formData.email}
              onChange={handleTenantChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Numéro de téléphone</label>
            <input
              type="tel"
              name="phone_number"
              placeholder="0605040302"
              value={formData.phone_number}
              onChange={handleTenantChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
        </div>
        <div className="flex item-center gap-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Date de création</label>
            <input
              type="date"
              name="date_of_creation"
              value={formatDateFromDbToInput(formData.date_of_creation)}
              onChange={handleTenantChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
          <div className="hidden sm:block w-full" />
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
              placeholder="Présentez-nous ce locataire et son projet de location ! (activité professionnelle, raisons de l’emménagement, etc.) DreamKeys accorde une grande importance au projet de vie de ses locataires."
              onChange={handleTenantChange}
              className="rounded-[8px] w-full border border-grayDK"
            />
          </div>
        </div>
      </div>
    </>
  );
}
