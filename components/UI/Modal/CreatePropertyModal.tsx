import { XMarkIcon } from "@heroicons/react/24/outline";
import { Dispatch, SetStateAction } from "react";
import { Modal } from "./Modal";
import { CreatePropertyForm } from "@/components/views/properties/create-property-form";

type Props = {
  onXMarkIconClick: (e) => void;
  openModal: boolean;
  setOpenModal: Dispatch<SetStateAction<boolean>>;
  cancelCallback: () => void;
  session: any;
};

export function CreatePropertyModal({ openModal, setOpenModal, onXMarkIconClick, cancelCallback, session }: Props) {
  function handleSubmit(e) {
    onXMarkIconClick(e);
  }

  return (
    <Modal
      showModal={openModal}
      setShowModal={setOpenModal}
      className="w-full sm:w-1/2 h-4/5 sm:h-fit overflow-y-auto flex flex-col gap-8 p-4 bg-white shadow-shadowDK border rounded-md"
    >
      <div className="w-full h-full">
        <div className="flex justify-end px-5">
          <XMarkIcon
            onClick={onXMarkIconClick}
            className="cursor-pointer h-6 w-6 shrink-0 text-gray-400 group-hover:text-greenDK"
            aria-hidden="true"
          />
        </div>
        <CreatePropertyForm cancelCallback={cancelCallback} session={session} />
      </div>
    </Modal>
  );
}
