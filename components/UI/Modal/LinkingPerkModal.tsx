import { Dispatch, SetStateAction, useState } from "react";

import { XMarkIcon } from "@heroicons/react/24/outline";
import { Modal } from "./Modal";

type Props = {
  onXMarkIconClick: (e) => void;
  openModal: boolean;
  setOpenModal: Dispatch<SetStateAction<boolean>>;
};

export function LinkingPerkModal({ openModal, setOpenModal, onXMarkIconClick }: Props) {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone_number: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  function handleSubmit(e) {
    // console.log("LinkingPerkForm: ", formData);
    onXMarkIconClick(e);
  }

  return (
    <Modal
      showModal={openModal}
      setShowModal={setOpenModal}
      className="w-1/2 flex flex-col gap-8 p-4 bg-white shadow-shadowDK border rounded-md"
    >
      <div className="w-full">
        <div className="flex justify-end px-5">
          <XMarkIcon
            onClick={onXMarkIconClick}
            className="cursor-pointer h-6 w-6 shrink-0 text-gray-400 group-hover:text-greenDK"
            aria-hidden="true"
          />
        </div>
        <div className="space-y-5 pb-5 px-5">
          <div className="text-center space-y-2">
            <p className="text-greenDK text-xl">Economisez 150€ sur votre loyer</p>
            <p>
              Vous connaissez un propriétaire qui souhaite déléguer sa gestion locative ou changer d’agence immobilière ?
              Mettez-nous en relation : si votre connaissance confie son bien à DreamKeys, nous prendrons en charge 150€ de votre
              prochain loyer.
            </p>
          </div>

          <div className="flex item-center space-x-5">
            <div className="w-full space-y-2">
              <label className="font-semibold">Prénom</label>
              <input
                type="text"
                name="firstname"
                placeholder="Charles"
                value={formData.firstname}
                onChange={handleChange}
                className="rounded-full w-full border border-grayDK"
              />
            </div>
            <div className="w-full space-y-2">
              <label className="font-semibold">Nom</label>
              <input
                type="text"
                name="lastname"
                placeholder="Dupont"
                value={formData.lastname}
                onChange={handleChange}
                className="rounded-full w-full border border-grayDK"
              />
            </div>
          </div>
          <div className="flex item-center space-x-5">
            <div className="w-full space-y-2">
              <label className="font-semibold">Adresse e-mail</label>
              <input
                type="email"
                name="email"
                placeholder="charles.dupont@gmail.com"
                value={formData.email}
                onChange={handleChange}
                className="rounded-full w-full border border-grayDK"
              />
            </div>
            <div className="w-full space-y-2">
              <label className="font-semibold">Numéro de téléphone</label>
              <input
                type="tel"
                name="phone_number"
                placeholder="06 12 34 56 78"
                value={formData.phone_number}
                onChange={handleChange}
                className="rounded-full w-full border border-grayDK"
              />
            </div>
          </div>

          <div className="flex justify-center pt-2">
            <button onClick={(e) => handleSubmit(e)} className="bg-greenDK px-10 py-5 text-white rounded-full">
              Recommander cet ami
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
