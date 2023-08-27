"use client";

import { useState } from "react";

import { ContactModal } from "@/components/UI/Modal/contact-modal";
import { ModalCompleteRentalManagementService } from "./modal-complete-rental-management-service";

// export default async function Page() {
export default function Page() {
  const [openServiceModal, setOpenServiceModal] = useState(false);
  const [openContactModal, setOpenContactModal] = useState(false);

  return (
    <>
      <div className="m-5 space-y-10">
        <h1 className="text-3xl sm:text-5xl font-semibold">Fiscalité et comptabilité</h1>

        <div className="border border-greenDK shadow-shadowDK p-5 flex flex-col gap-3">
          <h4 className="text-xl text-greenDK">Offre Gestion locative Premium</h4>
          <p className="text-base">
            Passez à notre nouvelle offre de <strong>Gestion locative Premium</strong>, pour bénéficier d’une aide à la
            déclaration d'impôts et du dossier comptable de l'année, en moins de 5 minutes.
          </p>
          <button
            onClick={() => {
              setOpenServiceModal(true);
            }}
            className="text-greenDK text-start underline text-lg"
          >
            Découvrez l'offre Premium
          </button>
        </div>

        <div>
          <button
            onClick={() => setOpenContactModal(true)}
            className="px-6 py-4  bg-greenDK text-white rounded-full text-lg w-fit"
          >
            En discuter avec un conseiller
          </button>
        </div>
      </div>
      <ModalCompleteRentalManagementService
        openServiceModal={openServiceModal}
        setOpenServiceModal={() => {
          setOpenServiceModal(!openServiceModal);
        }}
      />
      <ContactModal openContactModal={openContactModal} setOpenContactModal={() => setOpenContactModal(!openContactModal)} />
    </>
  );
}
