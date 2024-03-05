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
      className="flex flex-col gap-8 rounded-md border bg-white p-4 shadow-shadowDK sm:w-1/2"
    >
      <div className="w-full">
        <div className="flex justify-end px-5">
          <XMarkIcon
            onClick={setOpenModal}
            className="h-6 w-6 shrink-0 cursor-pointer text-gray-400 group-hover:text-greenDK"
            aria-hidden="true"
          />
        </div>
        <div className="space-y-5 px-5 pb-5">
          <div className="text-center text-xl">
            <p className="text-greenDK">{text}</p>
            {description ? <p className="text-lg italic">{description}</p> : null}
          </div>

          <div className="flex items-center justify-center space-x-10">
            <button onClick={() => setOpenModal(false)} className="rounded-full bg-[#FF0000] px-10 py-5 text-white">
              Non
            </button>
            <button onClick={handleConfirm} className="rounded-full bg-greenDK px-10 py-5 text-white">
              Oui
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
