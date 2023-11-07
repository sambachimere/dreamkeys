import { XMarkIcon } from "@heroicons/react/24/outline";
import { Dispatch, SetStateAction } from "react";

import { Modal } from "./Modal";
import AuthForm from "@/components/User/auth-form";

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
      className="w-full sm:w-1/2 flex flex-col gap-8 p-4 bg-white shadow-shadowDK border rounded-md"
    >
      <div className="w-full">
        <div className="flex justify-end px-5">
          <XMarkIcon
            onClick={setOpenModal}
            className="cursor-pointer h-6 w-6 shrink-0 text-gray-400 group-hover:text-greenDK"
            aria-hidden="true"
          />
        </div>
        <AuthForm noRedirection closeModal={() => setOpenModal(false)} />
      </div>
    </Modal>
  );
}
