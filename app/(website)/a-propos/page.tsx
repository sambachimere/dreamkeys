import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, FileCheck2, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";

export const metadata = {
  title: "À propos | DreamKeys",
  description:
    "Découvrez DreamKeys, l'agence immobilière digitale spécialisée en location et gestion locative transparente en France.",
};

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Sécurité & sélection rigoureuse",
    description:
      "Chaque dossier locataire est vérifié pièce par pièce afin de sécuriser durablement vos revenus locatifs.",
  },
  {
    icon: FileCheck2,
    title: "100\u00A0% digital, zéro paperasse",
    description:
      "Signature électronique des mandats et baux, quittances automatisées et suivi des interventions en temps réel.",
  },
  {
    icon: Building2,
    title: "Présence dans 6 grandes métropoles",
    description:
      "Paris, Lyon, Bordeaux, Nice, Nantes et Lille : un accompagnement local allié à la réactivité d'une plateforme moderne.",
  },
];

export default function Page() {
  return (
    <div className="bg-white">
      <section className="border-b border-stone-200/80 bg-[#F7F5F2] px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">À propos de DreamKeys</p>
          <h1 className="mt-3 font-serif text-balance text-3xl font-medium leading-tight tracking-tight text-darkBlueDK sm:text-5xl">
            Réinventer la location et la gestion locative en France.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-600 md:text-lg">
            DreamKeys associe l&apos;exigence d&apos;une agence immobilière agréée à la fluidité du numérique : visites
            enrichies, dossiers vérifiés, bail électronique et pilotage financier transparent pour les propriétaires
            comme pour les locataires.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button
              asChild
              className="h-11 rounded-full bg-darkBlueDK px-7 text-sm font-semibold text-white transition-colors hover:bg-pinkDK"
            >
              <Link href="/appartements" className="inline-flex items-center gap-2">
                <span>Découvrir nos logements</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-full border-stone-300 bg-white px-7 text-sm font-semibold text-darkBlueDK transition-colors hover:border-darkBlueDK hover:bg-darkBlueDK hover:text-white"
            >
              <Link href="/gestion-locative">Confier mon bien</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-7 md:grid-cols-3">
          {PILLARS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-stone-200/80 bg-white p-8 shadow-surface transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-elevated"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F7F5F2] text-darkBlueDK">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-lg font-semibold tracking-tight text-darkBlueDK">{title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-darkBlueDK p-8 text-white shadow-elevated md:p-14">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">Notre promesse</p>
              <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight md:text-3xl">
                Une relation transparente au quotidien.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 md:text-base">
                Propriétaires et locataires disposent chacun d&apos;un espace dédié pour suivre les candidatures, signer
                leurs documents officiels, consulter les encaissements et déclarer ou valider une intervention en
                quelques clics.
              </p>
            </div>
            <ul className="space-y-3.5 text-sm text-slate-100">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>Mise en location accélérée grâce aux dossiers complets et vérifiés</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>Suivi des loyers, charges et honoraires clair mois par mois</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>Support réactif pour les incidents techniques et démarches administratives</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
