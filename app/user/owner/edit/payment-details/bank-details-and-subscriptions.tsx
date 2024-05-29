"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { ContactModal } from "@/components/ui/custom/modals/contact-modal";
import { ModalUnpaidRentInsurance } from "@/components/views/settings/bank-and-subscriptions/modal-unpaid-rent-insurance";
import { MandatesWithAllRelations } from "@/services/supabase/mandates/mandates-service";
import { MandateDetails } from "@/components/views/settings/bank-and-subscriptions/mandate-details";

type BankDetailsAndSubscriptionsProps = {
  mandates: MandatesWithAllRelations[];
};

export function BankDetailsAndSubscriptions({ mandates }: BankDetailsAndSubscriptionsProps) {
  const [openContactModal, setOpenContactModal] = useState(false);

  console.log("mandates", mandates);

  return (
    <div className="bank-details-and-subscriptions relative items-start justify-start gap-5 p-5 sm:flex">
      <div className="flex w-full flex-col gap-4">
        {mandates.length > 0 ? (
          mandates?.map((mandate) => <MandateDetails key={`mandate-${mandate.id}`} mandate={mandate} />)
        ) : (
          <div className="flex flex-col gap-5">
            <div className="flex cursor-pointer items-center justify-between border-b border-grayDK px-3 py-3">
              <div className="space-y-2">
                <p className="text-black">Aucun mandat signé ou validé par votre gestionnaire</p>
                <button
                  onClick={() => setOpenContactModal(true)}
                  className="rounded-full bg-pinkDK px-4 py-2 text-white"
                >
                  Contacter un conseiller DreamKeys
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="sticky top-20 w-full rounded-[8px] shadow-shadowDK sm:w-3/4">
        <div className="space-y-5 p-5">
          <div>
            <p className="text-xl text-pinkDK">Notre devoir de conseil</p>
            <p className="text-xl text-pinkDK">Situation économique et augmentation des impayés locataires</p>
          </div>
          <p className="text-sm">
            Dans cette période économique marquée par une forte inflation, le nombre d'impayés augmente rapidement, Dans
            cette période économique marquée par une forte inflation, le nombre d'impayés augmente rapidement,
            atteignant même 10% dans le parc social. Pour sécuriser vos revenus, nous vous conseillons de souscrire à
            notre assurance loyer impayé - également possible en cours de bail.
          </p>

          <Dialog>
            <DialogTrigger asChild>
              <button className="mt-5 w-full rounded-full bg-pinkDK px-4 py-3 text-white">Je me renseigne</button>
            </DialogTrigger>
            <DialogContent className="">
              <ModalUnpaidRentInsurance />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <ContactModal
        openContactModal={openContactModal}
        setOpenContactModal={() => setOpenContactModal(!openContactModal)}
      />
    </div>
  );
}
