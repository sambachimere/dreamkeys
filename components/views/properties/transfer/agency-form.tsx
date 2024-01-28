export function AgencyForm({ currentPropertyManagementTransferForm, handleChange }) {
  return (
    <div className="shadow-shadowDK rounded-[8px]">
      <div className="p-10 space-y-5">
        <div className="flex flex-col sm:flex-row item-center gap-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Nom de l'agence</label>
            <input
              type="text"
              name="agency_name"
              placeholder=""
              value={currentPropertyManagementTransferForm.agency_name}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Adresse</label>
            <input
              type="text"
              name="agency_address"
              placeholder=""
              value={currentPropertyManagementTransferForm.agency_address}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
        </div>
      </div>

      <hr />
      <div className="p-10 space-y-5">
        <div className="flex flex-col sm:flex-row item-center gap-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Nom de votre interlocuteur au sein de l’agence</label>
            <input
              type="text"
              name="agent_fullname"
              placeholder="Charles Dupont"
              value={currentPropertyManagementTransferForm.agent_fullname}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Numéro de sa ligne directe</label>
            <input
              type="tel"
              name="agent_phone_number"
              placeholder="0605040302"
              value={currentPropertyManagementTransferForm.agent_phone_number}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
        </div>
        <div className="flex item-center gap-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Email</label>
            <input
              type="text"
              name="agent_email"
              placeholder="charles.dupont@agency.com"
              value={currentPropertyManagementTransferForm.agent_email}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
          <div className="hidden sm:w-full" />
        </div>
      </div>
    </div>
  );
}
