import { XMarkIcon } from '@heroicons/react/24/outline';
import { Dispatch, SetStateAction } from 'react';
import { Modal } from '@/components/ui/custom/modals/modal';

type Props = {
  text: string;
  openModal: boolean;
  setOpenModal: (e) => void;
  handleDelete: () => void;
};

export function DeleteModal({
  text,
  openModal,
  setOpenModal,
  handleDelete,
}: Props) {
  return (
    <Modal
      showModal={openModal}
      setShowModal={setOpenModal}
      className="shadow-shadowDK flex flex-col gap-8 rounded-md border bg-white p-4 sm:w-1/2"
    >
      <div className="w-full">
        <div className="flex justify-end px-5">
          <XMarkIcon
            onClick={setOpenModal}
            className="group-hover:text-greenDK h-6 w-6 shrink-0 cursor-pointer text-gray-400"
            aria-hidden="true"
          />
        </div>
        <div className="space-y-5 px-5 pb-5">
          <div className="text-center text-xl">
            <p className="text-[#FF0000]">Souhaitez-vous supprimer {text} ?</p>
            <p className="text-lg italic">
              Attention, cette action est irréversible !
            </p>
          </div>

          <div className="flex items-center justify-center space-x-10">
            <button
              onClick={() => setOpenModal(false)}
              className="bg-greenDK rounded-full px-10 py-5 text-white"
            >
              Non
            </button>
            <button
              onClick={handleDelete}
              className="rounded-full bg-[#FF0000] px-10 py-5 text-white"
            >
              Oui
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
