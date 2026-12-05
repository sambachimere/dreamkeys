"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Check, Copy, MessageSquare } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ContactModal } from "@/components/ui/custom/modals/contact-modal";
import { useProfilesStore } from "@/stores/profiles-store";

export default function Page() {
  const [openContactModal, setOpenContactModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const userProfile = useProfilesStore((state) => state.userProfile);

  const referralCode = userProfile?.referral_code || "DK-JULES26";
  const referralUrl = `https://dreamkeys.iteru.agency/sign-up?referral=${referralCode}`;

  function handleCopy() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(referralUrl).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-6 text-darkBlueDK sm:px-6 lg:px-8 lg:py-8">
      <header className="space-y-1 border-b border-slate-200/80 pb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">
          Parrainez un propriétaire et recevez 400&nbsp;€
        </h1>
        <p className="max-w-2xl text-sm text-slate-500">
          Recommandez DreamKeys à vos proches bailleurs&nbsp;: dès la signature de leur premier mandat de gestion, vous
          recevez 400&nbsp;€ de prime et votre filleul bénéficie de 2&nbsp;mois de gestion offerts.
        </p>
      </header>

      <section className="space-y-4 rounded-xl border border-slate-200/80 bg-white p-6 shadow-surface">
        <div>
          <h2 className="text-base font-semibold text-darkBlueDK">Votre lien de parrainage personnel</h2>
          <p className="mt-0.5 text-xs text-slate-500">Partagez ce lien par e-mail ou message avec un propriétaire.</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            readOnly
            value={referralUrl}
            aria-label="Lien de parrainage DreamKeys"
            className="h-10 flex-1 rounded-lg border border-slate-200 bg-slate-50 px-3.5 font-mono text-xs text-darkBlueDK focus:outline-none sm:text-sm"
          />
          <Button
            type="button"
            onClick={handleCopy}
            className="h-10 rounded-lg bg-darkBlueDK px-5 text-xs font-medium text-white hover:bg-darkBlueDK/90"
          >
            {copied ? (
              <>
                <Check className="mr-1.5 h-4 w-4" aria-hidden="true" />
                <span>Lien copié</span>
              </>
            ) : (
              <>
                <Copy className="mr-1.5 h-4 w-4" aria-hidden="true" />
                <span>Copier mon lien</span>
              </>
            )}
          </Button>
        </div>
      </section>

      <section className="grid divide-y divide-slate-200/80 rounded-xl border border-slate-200/80 bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {[
          {
            step: "1.",
            title: "Partagez votre lien",
            desc: "Envoyez votre lien de parrainage à un propriétaire bailleur ou gérant de SCI.",
          },
          {
            step: "2.",
            title: "Mise en gestion",
            desc: "Votre filleul confie son bien à DreamKeys avec 2\u00A0mois de gestion offerts.",
          },
          {
            step: "3.",
            title: "Prime versée",
            desc: "400\u00A0€ sont crédités directement sur votre compte dès la signature du bail.",
          },
        ].map((item) => (
          <div key={item.step} className="space-y-1.5 p-5">
            <p className="text-sm font-semibold text-darkBlueDK">
              <span className="mr-1.5 tabular-nums text-slate-400">{item.step}</span>
              {item.title}
            </p>
            <p className="text-xs leading-relaxed text-slate-500">{item.desc}</p>
          </div>
        ))}
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => setOpenContactModal(true)}
          className="h-9 rounded-lg border-slate-200 bg-white px-4 text-xs font-medium text-darkBlueDK hover:bg-slate-50"
        >
          <MessageSquare className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
          <span>En discuter avec un conseiller</span>
        </Button>
        <Button
          asChild
          variant="ghost"
          className="h-9 rounded-lg px-3.5 text-xs font-medium text-slate-600 hover:text-darkBlueDK"
        >
          <Link href="/user/owner" className="inline-flex items-center gap-1.5">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Revenir à l&apos;accueil</span>
          </Link>
        </Button>
      </div>

      <ContactModal
        openContactModal={openContactModal}
        setOpenContactModal={() => setOpenContactModal(!openContactModal)}
      />
    </div>
  );
}
