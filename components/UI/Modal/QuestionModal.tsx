import { XMarkIcon } from "@heroicons/react/24/outline";
import { Dispatch, SetStateAction, useState } from "react";
import { Modal } from "./Modal";

type Props = {
  onXMarkIconClick: (e) => void;
  openModal: boolean;
  setOpenModal: Dispatch<SetStateAction<boolean>>;
};

export function QuestionModal({ openModal, setOpenModal, onXMarkIconClick }: Props) {
  const [question, setQuestion] = useState("");

  function handleSubmit(e) {
    // // console.log("homeToSellInfos: ", question);
    onXMarkIconClick(e);
  }

  return (
    <Modal
      showModal={openModal}
      setShowModal={setOpenModal}
      className="w-full sm:w-1/2 flex flex-col gap-8 p-4 bg-white shadow-shadowDK border rounded-md"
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
          <div className="text-center text-xl">
            <p className="text-greenDK">Posez-nous votre question !</p>
            {/* <p>DreamKeys gère la vente pour vous !</p> */}
          </div>

          <div className="w-full space-y-2">
            <label className="font-semibold">Votre question</label>
            <textarea
              name="additional_informations"
              rows={5}
              value={question}
              placeholder="Peut-on candidater à plusieurs appartements ?"
              onChange={(e) => setQuestion(e.target.value)}
              className="rounded-[8px] w-full border border-grayDK"
            />
          </div>
          <div className="flex justify-center">
            <button onClick={(e) => handleSubmit(e)} className="bg-greenDK px-10 py-5 text-white rounded-full">
              Envoyer votre question
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
