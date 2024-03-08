import { XMarkIcon } from '@heroicons/react/24/outline';
import { Dispatch, SetStateAction } from 'react';
import { Modal } from '@/components/ui/custom/modals/modal';

type Props = {
  onXMarkIconClick: (e) => void;
  mainText?: string;
  subText?: string;
  openModal: boolean;
  setOpenModal: Dispatch<SetStateAction<boolean>>;
  handleLeave: () => void;
};

export function LeaveCurrentPageModal({
  onXMarkIconClick,
  mainText,
  subText,
  openModal,
  setOpenModal,
  handleLeave,
}: Props) {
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
            <p className="text-greenDK">{mainText}</p>
            <p className="text-lg italic">{subText}</p>
          </div>

          <div className="flex items-center justify-center space-x-10">
            <button
              onClick={handleLeave}
              className="bg-orangeDK rounded-full px-10 py-5 text-white"
            >
              Non
            </button>
            <button
              onClick={() => setOpenModal(false)}
              className="bg-greenDK rounded-full px-10 py-5 text-white"
            >
              Oui
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
