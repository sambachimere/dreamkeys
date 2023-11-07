import { XMarkIcon } from "@heroicons/react/24/outline";
import { Modal } from "./Modal";

type Props = {
  text: string;
  description?: string;
  openModal: boolean;
  setOpenModal: (e) => void;
  handleConfirm: () => void;
};

export function ConfirmationModal({ text, description, openModal, setOpenModal, handleConfirm }: Props) {
  return (
    <Modal
      showModal={openModal}
      setShowModal={setOpenModal}
      className="sm:w-1/2 flex flex-col gap-8 p-4 bg-white shadow-shadowDK border rounded-md"
    >
      <div className="w-full">
        <div className="flex justify-end px-5">
          <XMarkIcon
            onClick={setOpenModal}
            className="cursor-pointer h-6 w-6 shrink-0 text-gray-400 group-hover:text-greenDK"
            aria-hidden="true"
          />
        </div>
        <div className="space-y-5 pb-5 px-5">
          <div className="text-center text-xl">
            <p className="text-greenDK">{text}</p>
            {description ? <p className="text-lg italic">{description}</p> : null}
          </div>

          <div className="flex items-center justify-center space-x-10">
            <button onClick={() => setOpenModal(false)} className="bg-[#FF0000] px-10 py-5 text-white rounded-full">
              Non
            </button>
            <button onClick={handleConfirm} className="bg-greenDK px-10 py-5 text-white rounded-full">
              Oui
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
