import { Dispatch, FormEvent, SetStateAction, useState } from "react";

import { XMarkIcon } from "@heroicons/react/24/outline";
import { Modal } from "./Modal";

type Props = {
  onXMarkIconClick: (e) => void;
  openModal: boolean;
  setOpenModal: Dispatch<SetStateAction<boolean>>;
};

export function LinkingPerkModal({ openModal, setOpenModal, onXMarkIconClick }: Props) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData(event.currentTarget);

      // console.log("QuestionModal -> formData", formData.get("question"));

      const response = await fetch("/api/connect-with-owner", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      // console.log(result);
    } catch (error) {
      console.error(error);
      throw new Error(error);
    } finally {
      setLoading(false);
      setSuccess(true);
    }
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
        {success ? (
          <div className="flex flex-col gap-5 pb-5 px-5">
            <div className="text-center text-xl">
              <p className="text-greenDK">Merci, votre recommandation a bien été envoyée !</p>
            </div>
            <div className="text-center">
              <p className="text-grayDK text-lg">Nous vous recontacterons dans les plus brefs délais pour vous tenir informé.</p>
            </div>
            <button onClick={() => setSuccess(false)} className="bg-greenDK px-10 py-5 text-white rounded-full">
              Suggérer un autre propriétaire
            </button>
          </div>
        ) : (
          <div className="space-y-5 pb-5 px-5">
            <div className="text-center space-y-2">
              <p className="text-greenDK text-xl">Economisez 150€ sur votre loyer</p>
              <p>
                Vous connaissez un propriétaire qui souhaite déléguer sa gestion locative ou changer d’agence immobilière ?
                Mettez-nous en relation : si votre connaissance confie son bien à DreamKeys, nous prendrons en charge 150€ de
                votre prochain loyer.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex item-center space-x-5">
                <div className="w-full space-y-2">
                  <label className="font-semibold">Prénom</label>
                  <input
                    type="text"
                    name="owner_first_name"
                    placeholder="Charles"
                    className="rounded-full w-full border border-grayDK"
                  />
                </div>
                <div className="w-full space-y-2">
                  <label className="font-semibold">Nom</label>
                  <input
                    type="text"
                    name="owner_last_name"
                    placeholder="Dupont"
                    className="rounded-full w-full border border-grayDK"
                  />
                </div>
              </div>
              <div className="flex item-center space-x-5">
                <div className="w-full space-y-2">
                  <label className="font-semibold">Adresse e-mail</label>
                  <input
                    type="email"
                    name="owner_email"
                    placeholder="charles.dupont@mail.com"
                    className="rounded-full w-full border border-grayDK"
                  />
                </div>
                <div className="w-full space-y-2">
                  <label className="font-semibold">Numéro de téléphone</label>
                  <input
                    type="tel"
                    name="owner_phone_number"
                    placeholder="06 12 34 56 78"
                    className="rounded-full w-full border border-grayDK"
                  />
                </div>
              </div>

              <div className="flex justify-center pt-2">
                <button type="submit" className="bg-greenDK px-10 py-5 text-white rounded-full">
                  {loading ? "Envoi en cours..." : "Recommander un propriétaire"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </Modal>
  );
}
