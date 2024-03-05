export function AgencyForm({ currentPropertyManagementTransferForm, handleChange }) {
  return (
    <div className="rounded-[8px] shadow-shadowDK">
      <div className="space-y-5 p-10">
        <div className="item-center flex flex-col gap-10 sm:flex-row">
          <div className="w-full space-y-2">
            <label className="font-semibold">Nom de l'agence</label>
            <input
              type="text"
              name="agency_name"
              placeholder=""
              value={currentPropertyManagementTransferForm.agency_name}
              onChange={handleChange}
              className="w-full rounded-full border border-grayDK"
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
              className="w-full rounded-full border border-grayDK"
            />
          </div>
        </div>
      </div>

      <hr />
      <div className="space-y-5 p-10">
        <div className="item-center flex flex-col gap-10 sm:flex-row">
          <div className="w-full space-y-2">
            <label className="font-semibold">Nom de votre interlocuteur au sein de l’agence</label>
            <input
              type="text"
              name="agent_fullname"
              placeholder="Charles Dupont"
              value={currentPropertyManagementTransferForm.agent_fullname}
              onChange={handleChange}
              className="w-full rounded-full border border-grayDK"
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
              className="w-full rounded-full border border-grayDK"
            />
          </div>
        </div>
        <div className="item-center flex gap-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Email</label>
            <input
              type="text"
              name="agent_email"
              placeholder="charles.dupont@agency.com"
              value={currentPropertyManagementTransferForm.agent_email}
              onChange={handleChange}
              className="w-full rounded-full border border-grayDK"
            />
          </div>
          <div className="hidden sm:w-full" />
        </div>
      </div>
    </div>
  );
}
