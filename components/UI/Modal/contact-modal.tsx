import Link from "next/link";
import { SetStateAction, useState } from "react";

import { Modal } from "./Modal";
import { XMarkIcon, DevicePhoneMobileIcon, ComputerDesktopIcon, CalendarDaysIcon } from "@heroicons/react/24/outline";

export function ContactModal({ openContactModal, setOpenContactModal }) {
  return (
    <Modal
      showModal={openContactModal}
      setShowModal={setOpenContactModal}
      backdropClassnames=""
      className="w-full sm:w-2/3 xl:w-1/2 flex flex-col gap-8 p-4 bg-white h-[calc(100%-100px)] md:h-fit overflow-y-scroll"
    >
      <div className="w-full h-full">
        <div className="flex justify-end px-5">
          <XMarkIcon
            onClick={setOpenContactModal}
            className="cursor-pointer h-6 w-6 shrink-0 text-gray-400 group-hover:text-secondary"
            aria-hidden="true"
          />
        </div>
        <div className="text-center pb-10 sm:pb-5 space-y-10 px-5">
          <p className="text-greenDK text-2xl">Contactez votre conseiller DreamKeys</p>
          <p className="text-md sm:text-lg">
            Obtenez immédiatement un accompagnement téléphonique ou planifiez un RDV avec un conseiller.
          </p>

          <div className="grid md:grid-cols-3 gap-5">
            <div className="shadow-shadowDK rounded-[8px] p-5 flex flex-col items-center justify-between gap-3">
              <DevicePhoneMobileIcon className="w-12 h-12 text-orangeDK" />
              <p className="text-greenDK text-xl">Appeler un conseiller</p>
              <a href="tel:0184600606" className="bg-greenDK text-white py-3 px-5 rounded-full">
                +33 1 84 60 06 06
              </a>
            </div>
            <div className="shadow-shadowDK rounded-[8px] p-5 flex flex-col items-center justify-between gap-3">
              <ComputerDesktopIcon className="w-12 h-12 text-orangeDK" />
              <p className="text-greenDK text-xl">Prendre RDV pour une démo visio</p>
              <a
                href="https://calendly.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-greenDK text-white py-3 px-5 rounded-full"
              >
                Prendre RDV
              </a>
            </div>
            <div className="shadow-shadowDK rounded-[8px] p-5 flex flex-col items-center justify-between gap-3">
              <CalendarDaysIcon className="w-12 h-12 text-orangeDK" />
              <p className="text-greenDK text-xl">Prendre un RDV téléphonique</p>
              <a
                href="https://calendly.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-greenDK text-white py-3 px-5 rounded-full"
              >
                Prendre RDV
              </a>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
