"use client";

import { useState } from "react";

import Link from "next/link";

import { ContactModal } from "@/components/UI/Modal/contact-modal";

export function CreatePropertyEndPage({ session, profile, lastProfileMandate, properties }) {
  const [openContactModal, setOpenContactModal] = useState(false);

  return (
    <div className="flex flex-col">
      <div className="pb-20 2xl:border-l mt-16 2xl:mt-0 2xl:ml-[200px]">
        <div className="flex flex-col gap-5 md:gap-10 p-5 2xl:p-0 2xl:pl-7 2xl:pt-5 2xl:pb-10 2xl:min-h-screen">
          <p className="text-2xl 2xl:text-4xl text-greenDK">Votre propriété a bien été créée </p>

          <Link href="/user/owner" className="px-6 py-4  bg-greenDK text-white rounded-full text-lg w-fit">
            Revenir à votre page d'accueil
          </Link>

          <div className="z-40 fixed bottom-0 left-0 lg:left-60 2xl:left-[473px] bg-white border-t w-full h-20  flex items-center pl-5 gap-5">
            {/* <Link href={CreatePropertyRoutes.MANDATE_NEXT_STEPS} className="px-4 py-2 border border-grayDK text-grayDK rounded-full">
              Retour
            </Link> */}
            <button
              onClick={() => setOpenContactModal(true)}
              className="px-4 py-2 border border-greenDK text-greenDK rounded-full hidden sm:block"
            >
              Contacter un conseiller DreamKeys
            </button>
          </div>
        </div>
      </div>
      <ContactModal openContactModal={openContactModal} setOpenContactModal={() => setOpenContactModal(!openContactModal)} />
    </div>
  );
}
