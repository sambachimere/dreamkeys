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
      className="flex h-4/5 w-full flex-col gap-8 overflow-y-auto rounded-md border bg-white p-4 shadow-shadowDK sm:h-fit sm:w-1/2"
    >
      <div className="h-full w-full">
        <div className="flex justify-end px-5">
          <XMarkIcon
            onClick={onXMarkIconClick}
            className="h-6 w-6 shrink-0 cursor-pointer text-gray-400 group-hover:text-greenDK"
            aria-hidden="true"
          />
        </div>
        <CreatePropertyForm cancelCallback={cancelCallback} session={session} />
      </div>
    </Modal>
  );
}
