import Link from "next/link";
import { ArrowRight, FileCheck2, ShieldCheck, Zap } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const BENEFITS = [
  {
    icon: FileCheck2,
    title: "Zéro paperasse inutile",
    description:
      "Fini les dossiers imprimés en plusieurs exemplaires. Déposez vos justificatifs une seule fois et candidatez en quelques clics.",
  },
  {
    icon: Zap,
    title: "Location fluide et rapide",
    description:
      "Candidature en ligne, validation transparente du propriétaire et signature électronique du bail sans déplacements superflus.",
  },
  {
    icon: ShieldCheck,
    title: "Qualité et conformité vérifiées",
    description:
      "Chaque logement DreamKeys est contrôlé avec diagnostics officiels, surface exacte et loyers conformes aux règles françaises.",
  },
];

export type SellsSpeechProps = {};

export function SellsSpeech({}: SellsSpeechProps) {
  return (
    <section className="bg-white px-5 py-16 md:py-24">
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-pinkDK">Pourquoi DreamKeys</p>
          <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-darkBlueDK sm:text-3xl md:text-4xl">
            Plus simple, plus rapide et plus transparent.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, title, description }) => (
            <Card
              key={title}
              className="rounded-2xl border-slate-200/80 bg-white shadow-surface transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-elevated"
            >
              <CardContent className="space-y-4 p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-darkBlueDK">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold tracking-tight text-darkBlueDK">{title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-[#F5F3EF] p-8 shadow-surface sm:p-10 md:p-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-pinkDK">Espace bailleur</p>
              <h3 className="text-balance text-2xl font-bold tracking-tight text-darkBlueDK sm:text-3xl">
                Vous êtes propriétaire ? Nous trouvons votre locataire en moins de 15&nbsp;jours.
              </h3>
              <p className="text-sm text-slate-600 sm:text-base">
                Sélection rigoureuse des dossiers, gestion locative dès 3,9&nbsp;% TTC et assurance loyers impayés en
                option.
              </p>
            </div>

            <Button
              asChild
              className="h-11 shrink-0 rounded-full bg-darkBlueDK px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-pinkDK"
            >
              <Link href="/gestion-locative" className="inline-flex items-center gap-2">
                <span>Découvrir l&apos;offre propriétaire</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
