import { XMarkIcon } from '@heroicons/react/24/outline';
import { Dispatch, SetStateAction } from 'react';
import { Modal } from '@/components/ui/custom/modals/modal';

type Props = {
  onXMarkIconClick: (e) => void;
  openModal: boolean;
  setOpenModal: Dispatch<SetStateAction<boolean>>;
  handleEnterCode: (e) => void;
  code: string;
  handleSubmitCode: () => void;
};

export function CodeAccesModal({
  openModal,
  setOpenModal,
  onXMarkIconClick,
  handleEnterCode,
  code,
  handleSubmitCode,
}: Props) {
  return (
    <Modal
      showModal={openModal}
      setShowModal={setOpenModal}
      className="shadow-shadowDK flex w-full flex-col gap-8 rounded-md border bg-white p-4 sm:w-1/2"
    >
      <div className="w-full">
        <div className="flex justify-end px-5">
          <XMarkIcon
            onClick={onXMarkIconClick}
            className="group-hover:text-greenDK h-6 w-6 shrink-0 cursor-pointer text-gray-400"
            aria-hidden="true"
          />
        </div>
        <div className="flex flex-col gap-5 px-5 pb-5">
          <p className="pb text-greenDK text-2xl font-semibold">
            Votre code d'accès
          </p>

          <input
            name="code"
            onChange={handleEnterCode}
            value={code}
            className="border-grayDK w-full rounded-[8px] border p-5 text-lg"
            placeholder="Entrer votre code d'accès!"
          />

          <button
            onClick={handleSubmitCode}
            className="bg-greenDK rounded-[8px] p-5 text-lg text-white"
          >
            Vérifier votre code
          </button>
        </div>
      </div>
    </Modal>
  );
}
