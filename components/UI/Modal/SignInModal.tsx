import { XMarkIcon } from "@heroicons/react/24/outline";
import { Dispatch, SetStateAction, useState } from "react";
import router from "next/router";

import { Modal } from "./Modal";
import Login from "@/components/User/Login";

type Props = {
  onXMarkIconClick: (e) => void;
  openModal: boolean;
  setOpenModal: Dispatch<SetStateAction<boolean>>;
  handleEnterCode: (e) => void;
  handleSubmitCode: () => void;
};

export function SignInModal({ openModal, setOpenModal, onXMarkIconClick, handleEnterCode, handleSubmitCode }: Props) {
  const [code, setCode] = useState("");

  function handleSubmit(e) {
    if (code === "DreamKeys2023") {
      router.push("/user/owner");
    }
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
        <p className="font-semibold text-2xl pb-10 text-greenDK">Connectez-vous afin d'accéder à votre compte</p>
        <Login />
      </div>
    </Modal>
  );
}
