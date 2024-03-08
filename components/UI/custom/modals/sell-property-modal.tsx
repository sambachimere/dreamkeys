import { XMarkIcon } from '@heroicons/react/24/outline';
import { Dispatch, SetStateAction, useState } from 'react';
import { Modal } from '@/components/ui/custom/modals/modal';

type Props = {
  onXMarkIconClick: (e) => void;
  openModal: boolean;
  setOpenModal: Dispatch<SetStateAction<boolean>>;
};

export function SellPropertyModal({
  openModal,
  setOpenModal,
  onXMarkIconClick,
}: Props) {
  const [homeToSellInfos, setHomeToSellInfos] = useState({
    registered: false,
    ownerAvailability: '',
  });

  function handleSubmit(e) {
    // console.log("homeToSellInfos: ", homeToSellInfos);
    onXMarkIconClick(e);
  }

  return (
    <Modal
      showModal={openModal}
      setShowModal={setOpenModal}
      className="shadow-shadowDK flex w-1/2 flex-col gap-8 rounded-md border bg-white p-4"
    >
      <div className="w-full">
        <div className="flex justify-end px-5">
          <XMarkIcon
            onClick={onXMarkIconClick}
            className="group-hover:text-greenDK h-6 w-6 shrink-0 cursor-pointer text-gray-400"
            aria-hidden="true"
          />
        </div>
        <div className="space-y-5 px-5 pb-5">
          <div className="text-center text-xl">
            <p className="text-greenDK">
              Vous souhaitez mettre en vente un logement ?
            </p>
            <p>DreamKeys gère la vente pour vous !</p>
          </div>
          {!homeToSellInfos.registered && (
            <>
              <div className="w-full space-y-2">
                <label
                  htmlFor="situation-professionnelle-select"
                  className="font-semibold"
                >
                  Quel est le logement concerné ?
                </label>
                <select
                  name="logementAVendre"
                  id="logement-a-vendre-select"
                  className="border-grayDK w-full rounded-full border"
                  onChange={(e) => console.log(e.target.value)}
                  value=""
                >
                  <option value="">--Choisir un appartement--</option>
                  <option value="66 Avenue Des Champs-Élysées, Paris - -10e étage - 87m²">
                    66 Avenue Des Champs-Élysées, Paris - -10e étage - 87m²
                  </option>
                </select>
              </div>

              <div className="w-full space-y-2">
                <p className="font-semibold">
                  Vous avez sélectionné le logement suivant :
                </p>
                <div className="shadow-shadowDK flex gap-4 rounded-[8px] p-3">
                  <div className="flex aspect-[4/3] w-44 overflow-hidden border">
                    {/* Properties photos */}
                    {/* {property.property_medias.map((propertyMedia: PropertyMedia) => (
                <div key={propertyMedia.image_filepath} className="h-full">
                  <img src={getPropertyMediaSrc(propertyMedia)} alt="" />
                </div>
              ))} */}
                  </div>

                  <div className="flex flex-col justify-between">
                    {/* Properties details */}

                    <p className="text-greenDK text-xl">
                      {/* {property.address} */}
                      66 Avenue Des Champs-Élysées, Paris
                    </p>
                    <p className="text-lg">
                      {/* {property.surface.toLocaleString("fr")} m² - {property.rent.toLocaleString("fr")} €{" "} */}
                      87m² - 1300€
                    </p>
                    <p className="text-grayDK text-lg">
                      {/* {property.floor_nb}e {property.floor_nb ? "étage" : ""} */}
                      Étage non précisé
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
          <div className="flex items-center space-x-2">
            <input
              id="notRead"
              type="checkbox"
              checked={homeToSellInfos.registered}
              onChange={() =>
                setHomeToSellInfos({
                  ...homeToSellInfos,
                  registered: !homeToSellInfos.registered,
                })
              }
              style={{ appearance: 'none' }}
              className="border-greenDK text-greenDK cursor-pointer border-2 p-1 outline-none"
            />
            <label htmlFor="notRead">Il s'agit d'un autre logement</label>
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Vos disponibilités</label>
            <textarea
              name="additional_informations"
              rows={5}
              value={homeToSellInfos.ownerAvailability}
              placeholder="Quand êtes-vous joignable?"
              onChange={(e) =>
                setHomeToSellInfos({
                  ...homeToSellInfos,
                  ownerAvailability: e.target.value,
                })
              }
              className="border-grayDK w-full rounded-[8px] border"
            />
          </div>
          <div className="flex justify-center">
            <button
              onClick={(e) => handleSubmit(e)}
              className="bg-greenDK rounded-full px-10 py-5 text-white"
            >
              Demander à être recontacté
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
