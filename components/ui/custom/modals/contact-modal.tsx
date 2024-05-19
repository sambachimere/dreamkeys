import Link from "next/link";
import { SetStateAction, useState } from "react";

import { Modal } from "@/components/ui/custom/modals/modal";
import { XMarkIcon, DevicePhoneMobileIcon, ComputerDesktopIcon, CalendarDaysIcon } from "@heroicons/react/24/outline";

export function ContactModal({ openContactModal, setOpenContactModal }) {
  return (
    <Modal
      showModal={openContactModal}
      setShowModal={setOpenContactModal}
      backdropClassnames=""
      className="flex h-fit w-full flex-col gap-8 overflow-y-scroll rounded-[12px] bg-white p-4 text-blackDK sm:w-2/3 md:h-fit xl:w-1/2"
    >
      <div className="w-full">
        <div className="flex justify-end px-5">
          <XMarkIcon
            onClick={setOpenContactModal}
            className="h-6 w-6 shrink-0 cursor-pointer text-gray-400 group-hover:text-secondary"
            aria-hidden="true"
          />
        </div>
        <div className="space-y-5 px-5 pb-10 text-center sm:pb-5 md:space-y-10">
          <p className="text-xl font-semibold md:text-2xl">Contactez votre conseiller DreamKeys</p>
          <p className="md:text-lg">Obtenez un accompagnement téléphonique ou planifiez un RDV avec un conseiller.</p>

          <div className="grid gap-5 md:grid-cols-3">
            <a
              href="tel:0184600606"
              className="flex flex-col items-center justify-between gap-3 rounded-[12px] border border-[#CCCCCC] p-5 hover:border-blackDK hover:bg-[#F7F7F7]"
            >
              <DevicePhoneMobileIcon className="h-11 w-11 text-blackDK" />
              <p className="font-medium sm:text-lg">Appeler un conseiller</p>
              <a href="tel:0184600606" className="rounded-full bg-[#04A357] px-5 py-3 text-sm text-white">
                +33 1 84 60 06 06
              </a>
            </a>
            <a
              href="mailto:contact@dreamkeys.com"
              target="_blank"
              className="flex flex-col items-center justify-between gap-3 rounded-[12px] border border-[#CCCCCC] p-5 hover:border-blackDK hover:bg-[#F7F7F7]"
            >
              <ComputerDesktopIcon className="h-7 w-7 md:h-11 md:w-11" />
              <p className="font-medium sm:text-lg">Prendre un RDV démo</p>
              <a
                href="mailto:contact@dreamkeys.com"
                target="_blank"
                className="rounded-full bg-[#04A357] px-5 py-3 text-sm text-white"
              >
                Prendre RDV
              </a>
            </a>
            <a
              href="mailto:contact@dreamkeys.com"
              target="_blank"
              className="flex flex-col items-center justify-between gap-3 rounded-[12px] border border-[#CCCCCC] p-5 hover:border-blackDK hover:bg-[#F7F7F7]"
            >
              <CalendarDaysIcon className="h-11 w-11" />
              <p className="font-medium sm:text-lg">Programmer un appel </p>
              <a
                href="mailto:contact@dreamkeys.com"
                rel="noopener noreferrer"
                className="rounded-full bg-[#04A357] px-5 py-3 text-sm text-white"
              >
                Prendre RDV
              </a>
            </a>
          </div>
        </div>
      </div>
    </Modal>
  );
}
