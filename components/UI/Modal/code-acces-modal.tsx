import { XMarkIcon } from "@heroicons/react/24/outline";
import { Dispatch, SetStateAction } from "react";
import { Modal } from "./Modal";

type Props = {
  onXMarkIconClick: (e) => void;
  openModal: boolean;
  setOpenModal: Dispatch<SetStateAction<boolean>>;
  handleEnterCode: (e) => void;
  code: string;
  handleSubmitCode: () => void;
};

export function CodeAccesModal({ openModal, setOpenModal, onXMarkIconClick, handleEnterCode, code, handleSubmitCode }: Props) {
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
        <div className="flex flex-col gap-5 pb-5 px-5">
          <p className="font-semibold text-2xl pb text-greenDK">Votre code d'accès</p>

          <input
            name="code"
            onChange={handleEnterCode}
            value={code}
            className="rounded-[8px] w-full border border-grayDK p-5 text-lg"
            placeholder="Entrer votre code d'accès!"
          />

          <button onClick={handleSubmitCode} className="bg-greenDK p-5 text-white rounded-[8px] text-lg">
            Vérifier votre code
          </button>
        </div>
      </div>
    </Modal>
  );
}
