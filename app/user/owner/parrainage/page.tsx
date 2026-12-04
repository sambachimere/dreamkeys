"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Copy, Gift, MessageSquare, Users } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ContactModal } from "@/components/ui/custom/modals/contact-modal";

export default function Page() {
  const [openContactModal, setOpenContactModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const referralUrl = "https://dreamkeys.iteru.agency/sign-up?referral=DREAMKEYS-PRO";

  function handleCopy() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(referralUrl).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-5 py-8 sm:px-6 lg:px-8">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-pinkDK">Programme ambassadeur</p>
        <h1 className="font-serif text-3xl font-medium tracking-tight text-darkBlueDK sm:text-4xl">
          Parrainez un propriétaire et recevez 400&nbsp;€
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
          Recommandez DreamKeys à vos proches bailleurs : dès la signature de leur premier mandat de gestion, vous
          recevez 400&nbsp;€ de prime et votre filleul bénéficie de 2&nbsp;mois de gestion offerts.
        </p>
      </header>

      <Card className="rounded-3xl border-stone-200/90 bg-white shadow-surface">
        <CardContent className="space-y-5 p-7 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F7F5F2] text-darkBlueDK">
              <Gift className="h-5 w-5 text-pinkDK" aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-serif text-xl font-medium text-darkBlueDK">Votre lien de parrainage personnel</h2>
              <p className="text-xs text-slate-500">Partagez ce lien par e-mail ou message avec un propriétaire.</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              readOnly
              value={referralUrl}
              aria-label="Lien de parrainage DreamKeys"
              className="h-11 flex-1 rounded-xl border border-stone-200 bg-[#F7F5F2] px-4 font-mono text-xs text-darkBlueDK focus:outline-none sm:text-sm"
            />
            <Button
              type="button"
              onClick={handleCopy}
              className="h-11 rounded-full bg-darkBlueDK px-6 text-sm font-semibold text-white hover:bg-pinkDK"
            >
              {copied ? (
                <>
                  <Check className="mr-2 h-4 w-4" aria-hidden="true" />
                  <span>Lien copié</span>
                </>
              ) : (
                <>
                  <Copy className="mr-2 h-4 w-4" aria-hidden="true" />
                  <span>Copier mon lien</span>
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-5 sm:grid-cols-3">
        {[
          {
            step: "01",
            title: "Partagez votre lien",
            desc: "Envoyez votre lien de parrainage à un propriétaire bailleur ou gérant de SCI.",
          },
          {
            step: "02",
            title: "Mise en gestion",
            desc: "Votre filleul confie son bien à DreamKeys avec 2\u00A0mois de gestion offerts.",
          },
          {
            step: "03",
            title: "Prime versée",
            desc: "400\u00A0€ sont crédités directement sur votre compte dès la signature du bail.",
          },
        ].map((item) => (
          <Card key={item.step} className="rounded-2xl border-stone-200/80 bg-[#F7F5F2]/60 shadow-none">
            <CardContent className="space-y-2 p-6">
              <span className="text-xs font-bold tabular-nums text-pinkDK">{item.step}</span>
              <h3 className="font-semibold text-darkBlueDK">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{item.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => setOpenContactModal(true)}
          className="h-11 rounded-full border-stone-300 bg-white px-6 text-sm font-semibold text-darkBlueDK hover:border-darkBlueDK hover:bg-darkBlueDK hover:text-white"
        >
          <MessageSquare className="mr-2 h-4 w-4" aria-hidden="true" />
          <span>En discuter avec un conseiller</span>
        </Button>
        <Button asChild variant="ghost" className="h-11 rounded-full px-5 text-sm font-semibold text-slate-600">
          <Link href="/user/owner" className="inline-flex items-center gap-1.5">
            <Users className="h-4 w-4" aria-hidden="true" />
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
