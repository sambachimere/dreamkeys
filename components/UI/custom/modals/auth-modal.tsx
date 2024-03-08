import { XMarkIcon } from '@heroicons/react/24/outline';
import { Dispatch, SetStateAction } from 'react';

import { Modal } from '@/components/ui/custom/modals/modal';
import AuthForm from '@/components/views/auth-form';

type Props = {
  openModal: boolean;
  setOpenModal: (e) => void;
  noRedirection?: boolean;
};

export function AuthModal({ openModal, setOpenModal, noRedirection }: Props) {
  return (
    <Modal
      showModal={openModal}
      setShowModal={setOpenModal}
      backdropClassnames="overflow-y-auto"
      className="shadow-shadowDK flex w-full flex-col gap-8 rounded-md border bg-white p-4 sm:w-1/2"
    >
      <div className="w-full">
        <div className="flex justify-end px-5">
          <XMarkIcon
            onClick={setOpenModal}
            className="group-hover:text-greenDK h-6 w-6 shrink-0 cursor-pointer text-gray-400"
            aria-hidden="true"
          />
        </div>
        <AuthForm noRedirection closeModal={() => setOpenModal(false)} />
      </div>
    </Modal>
  );
}
