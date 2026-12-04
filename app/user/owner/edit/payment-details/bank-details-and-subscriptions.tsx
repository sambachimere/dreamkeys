"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";

import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ContactModal } from "@/components/ui/custom/modals/contact-modal";
import { ModalUnpaidRentInsurance } from "@/components/views/settings/bank-and-subscriptions/modal-unpaid-rent-insurance";
import { MandatesWithAllRelations } from "@/services/supabase/mandates/mandates-service";
import { MandateDetails } from "@/components/views/settings/bank-and-subscriptions/mandate-details";

type BankDetailsAndSubscriptionsProps = {
  mandates?: MandatesWithAllRelations[];
};

export function BankDetailsAndSubscriptions({ mandates = [] }: BankDetailsAndSubscriptionsProps) {
  const [openContactModal, setOpenContactModal] = useState(false);
  const safeMandates = Array.isArray(mandates) ? mandates.filter((m) => Boolean(m?.properties)) : [];

  return (
    <div className="bank-details-and-subscriptions relative grid items-start gap-6 py-6 lg:grid-cols-12">
      <div className="flex flex-col gap-4 lg:col-span-7">
        {safeMandates.length > 0 ? (
          safeMandates.map((mandate) => <MandateDetails key={`mandate-${mandate.id}`} mandate={mandate} />)
        ) : (
          <div className="rounded-2xl border border-stone-200/80 bg-white p-7 shadow-surface">
            <p className="font-serif text-xl font-medium text-darkBlueDK">
              Aucun mandat signé ou validé pour le moment
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Votre conseiller DreamKeys vous accompagne pour activer votre mandat de gestion et renseigner vos
              coordonnées bancaires (IBAN).
            </p>
            <Button
              type="button"
              onClick={() => setOpenContactModal(true)}
              className="mt-5 rounded-full bg-darkBlueDK px-6 text-sm font-semibold text-white hover:bg-pinkDK"
            >
              Contacter un conseiller DreamKeys
            </Button>
          </div>
        )}
      </div>

      <div className="sticky top-24 rounded-2xl border border-stone-200/80 bg-[#F7F5F2] p-6 shadow-surface lg:col-span-5">
        <div className="space-y-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-stone-200">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Garantie Loyers Impayés (GLI)</span>
          </span>
          <h2 className="font-serif text-xl font-medium tracking-tight text-darkBlueDK">
            Sécurisez vos revenus locatifs dès 2,5&nbsp;% TTC
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            Pour protéger durablement vos encaissements contre les impayés et dégradations locatives, vous pouvez
            activer notre assurance loyers impayés à tout moment — y compris en cours de bail.
          </p>

          <Dialog>
            <DialogTrigger asChild>
              <Button className="mt-2 h-11 w-full rounded-full bg-pinkDK text-sm font-semibold text-white hover:bg-pinkDK/90">
                Je me renseigne
              </Button>
            </DialogTrigger>
            <DialogContent>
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
