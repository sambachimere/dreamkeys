"use client";

import Link from "next/link";
import { useState } from "react";

import { ContactModal } from "@/components/UI/Modal/contact-modal";

export default function Page() {
  const [openContactModal, setOpenContactModal] = useState(false);
  return (
    <>
      <div className="m-5 space-y-10">
        <h1 className="text-3xl sm:text-5xl font-semibold">Parrainage</h1>
        <p className="border border-greenDK shadow-shadowDK p-5 text-greenDK text-xl sm:text-2xl w-fit">
          Cette fonctionnalité sera bientôt disponible ⏳
        </p>
        <div>
          <Link href="/user/owner" className="px-6 py-4  bg-greenDK text-white rounded-full text-lg w-fit">
            Revenir à l'accueil
          </Link>
        </div>
        <button
          onClick={() => setOpenContactModal(true)}
          className="px-6 py-4  border border-greenDK text-greenDK rounded-full text-lg w-fit"
        >
          En discuter avec un conseiller
        </button>
      </div>
      <ContactModal openContactModal={openContactModal} setOpenContactModal={() => setOpenContactModal(!openContactModal)} />
    </>
  );
}
