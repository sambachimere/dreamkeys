"use client";

import Link from "next/link";
import { useState } from "react";

import { ContactModal } from "@/components/ui/custom/modals/contact-modal";

export default function Page() {
  const [openContactModal, setOpenContactModal] = useState(false);
  return (
    <>
      <div className="m-5 space-y-10">
        <h1 className="text-3xl font-semibold sm:text-5xl">Parrainage</h1>
        <p className="w-fit border border-greenDK p-5 text-xl text-greenDK shadow-shadowDK sm:text-2xl">
          Cette fonctionnalité sera bientôt disponible ⏳
        </p>
        <div>
          <Link href="/user/owner" className="w-fit rounded-full  bg-greenDK px-6 py-4 text-lg text-white">
            Revenir à l'accueil
          </Link>
        </div>
        <button
          onClick={() => setOpenContactModal(true)}
          className="w-fit rounded-full  border border-greenDK px-6 py-4 text-lg text-greenDK"
        >
          En discuter avec un conseiller
        </button>
      </div>
      <ContactModal openContactModal={openContactModal} setOpenContactModal={() => setOpenContactModal(!openContactModal)} />
    </>
  );
}
