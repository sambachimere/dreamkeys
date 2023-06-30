import { XMarkIcon } from "@heroicons/react/24/outline";
import { Dispatch, SetStateAction } from "react";
import { Modal } from "./Modal";

type Props = {
  onXMarkIconClick: (e) => void;
  text: string;
  openModal: boolean;
  setOpenModal: Dispatch<SetStateAction<boolean>>;
  handleDelete: () => void;
};

export function DeleteModal({ onXMarkIconClick, text, openModal, setOpenModal, handleDelete }: Props) {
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
          <div className="text-center text-xl">
            <p className="text-[#FF0000]">Souhaitez-vous supprimer {text} ?</p>
            <p className="text-lg italic">Attention, cette action est irréversible !</p>
          </div>

          <div className="flex items-center justify-center space-x-10">
            <button onClick={() => setOpenModal(false)} className="bg-greenDK px-10 py-5 text-white rounded-full">
              Non
            </button>
            <button onClick={handleDelete} className="bg-[#FF0000] px-10 py-5 text-white rounded-full">
              Oui
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
