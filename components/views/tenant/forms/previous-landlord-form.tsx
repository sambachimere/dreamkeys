export function PreviousLandlordForm({
  previousLandlordformData,
  handlePreviousLandlordFormChange,
}) {
  return (
    <form className="shadow-shadowDK rounded-[8px]">
      <div className="space-y-5 p-10">
        <p className="text-greenDK text-xl leading-none">
          Coordonnées du précédent bailleur
        </p>
        <div className="item-center flex space-x-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Prénom</label>
            <input
              type="text"
              name="previous_lessor_firstname"
              value={previousLandlordformData.previous_lessor_firstname}
              onChange={handlePreviousLandlordFormChange}
              className="border-grayDK w-full rounded-full border"
            />
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Nom</label>
            <input
              type="text"
              name="previous_lessor_lastname"
              value={previousLandlordformData.previous_lessor_lastname}
              onChange={handlePreviousLandlordFormChange}
              className="border-grayDK w-full rounded-full border"
            />
          </div>
        </div>
        <div className="item-center flex space-x-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Adresse e-mail</label>
            <input
              type="email"
              name="previous_lessor_email"
              value={previousLandlordformData.previous_lessor_email}
              onChange={handlePreviousLandlordFormChange}
              className="border-grayDK w-full rounded-full border"
            />
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Numéro de téléphone</label>
            <input
              type="tel"
              name="previous_lessor_phone_number"
              value={previousLandlordformData.previous_lessor_phone_number}
              onChange={handlePreviousLandlordFormChange}
              className="border-grayDK w-full rounded-full border"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
