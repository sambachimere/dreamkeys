"use client";

import { useState } from "react";

import Link from "next/link";

import { ContactModal } from "@/components/ui/custom/modals/contact-modal";

export function CreatePropertyEndPage({ session, profile, lastProfileMandate, properties }) {
  const [openContactModal, setOpenContactModal] = useState(false);

  return (
    <div className="flex flex-col">
      <div className="mt-16 pb-20 2xl:ml-[200px] 2xl:mt-0 2xl:border-l">
        <div className="flex flex-col gap-5 p-5 md:gap-10 2xl:min-h-screen 2xl:p-0 2xl:pb-10 2xl:pl-7 2xl:pt-5">
          <p className="text-2xl text-greenDK 2xl:text-4xl">Votre propriété a bien été créée </p>

          <Link href="/user/owner" className="w-fit rounded-full  bg-greenDK px-6 py-4 text-lg text-white">
            Revenir à votre page d'accueil
          </Link>

          <div className="fixed bottom-0 left-0 z-40 flex h-20 w-full items-center gap-5 border-t  bg-white pl-5 lg:left-60 2xl:left-[473px]">
            {/* <Link href={CreatePropertyRoutes.MANDATE_NEXT_STEPS} className="px-4 py-2 border border-grayDK text-grayDK rounded-full">
              Retour
            </Link> */}
            <button
              onClick={() => setOpenContactModal(true)}
              className="hidden rounded-full border border-greenDK px-4 py-2 text-greenDK sm:block"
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
