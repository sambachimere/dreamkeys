import Link from 'next/link';
import { SetStateAction, useState } from 'react';

import { Modal } from '@/components/ui/custom/modals/modal';
import {
  XMarkIcon,
  DevicePhoneMobileIcon,
  ComputerDesktopIcon,
  CalendarDaysIcon,
} from '@heroicons/react/24/outline';

export function ContactModal({ openContactModal, setOpenContactModal }) {
  return (
    <Modal
      showModal={openContactModal}
      setShowModal={setOpenContactModal}
      backdropClassnames=""
      className="flex h-[calc(100%-100px)] w-full flex-col gap-8 overflow-y-scroll bg-white p-4 sm:w-2/3 md:h-fit xl:w-1/2"
    >
      <div className="h-full w-full">
        <div className="flex justify-end px-5">
          <XMarkIcon
            onClick={setOpenContactModal}
            className="group-hover:text-secondary h-6 w-6 shrink-0 cursor-pointer text-gray-400"
            aria-hidden="true"
          />
        </div>
        <div className="space-y-10 px-5 pb-10 text-center sm:pb-5">
          <p className="text-greenDK text-2xl">
            Contactez votre conseiller DreamKeys
          </p>
          <p className="text-md sm:text-lg">
            Obtenez immédiatement un accompagnement téléphonique ou planifiez un
            RDV avec un conseiller.
          </p>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="shadow-shadowDK flex flex-col items-center justify-between gap-3 rounded-[8px] p-5">
              <DevicePhoneMobileIcon className="text-orangeDK h-12 w-12" />
              <p className="text-greenDK text-xl">Appeler un conseiller</p>
              <a
                href="tel:0184600606"
                className="bg-greenDK rounded-full px-5 py-3 text-white"
              >
                +33 1 84 60 06 06
              </a>
            </div>
            <div className="shadow-shadowDK flex flex-col items-center justify-between gap-3 rounded-[8px] p-5">
              <ComputerDesktopIcon className="text-orangeDK h-12 w-12" />
              <p className="text-greenDK text-xl">
                Prendre RDV pour une démo visio
              </p>
              <a
                href="https://calendly.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-greenDK rounded-full px-5 py-3 text-white"
              >
                Prendre RDV
              </a>
            </div>
            <div className="shadow-shadowDK flex flex-col items-center justify-between gap-3 rounded-[8px] p-5">
              <CalendarDaysIcon className="text-orangeDK h-12 w-12" />
              <p className="text-greenDK text-xl">
                Prendre un RDV téléphonique
              </p>
              <a
                href="https://calendly.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-greenDK rounded-full px-5 py-3 text-white"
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
