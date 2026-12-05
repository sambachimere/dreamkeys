import Link from "next/link";
import { Button } from "@/components/ui/button";

const BENEFITS = [
  {
    num: "01",
    title: "Zéro paperasse inutile",
    description:
      "Fini les dossiers imprimés en plusieurs exemplaires. Déposez vos justificatifs une seule fois et candidatez en quelques clics.",
  },
  {
    num: "02",
    title: "Location fluide et rapide",
    description:
      "Candidature en ligne, validation transparente du propriétaire et signature électronique du bail sans déplacements superflus.",
  },
  {
    num: "03",
    title: "Qualité et conformité vérifiées",
    description:
      "Chaque logement DreamKeys est contrôlé avec diagnostics officiels, surface exacte et loyers conformes aux règles françaises.",
  },
];

export type SellsSpeechProps = {};

export function SellsSpeech({}: SellsSpeechProps) {
  return (
    <section className="bg-white px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl space-y-16">
        <div className="max-w-2xl">
          <h2 className="font-serif text-balance text-3xl font-medium tracking-tight text-darkBlueDK sm:text-4xl">
            Plus simple, plus rapide et plus transparent.
          </h2>
        </div>

        {/* Borderless 3-column editorial grid separated by subtle dividers */}
        <div className="grid grid-cols-1 gap-10 border-t border-stone-200 pt-10 md:grid-cols-3 md:gap-12">
          {BENEFITS.map(({ num, title, description }) => (
            <div key={title} className="space-y-3">
              <span className="font-serif text-sm text-pinkDK tabular-nums">{num}</span>
              <h3 className="text-lg font-semibold tracking-tight text-darkBlueDK">{title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{description}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-stone-200/80 bg-[#F7F5F2] p-8 sm:p-10 md:p-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl space-y-2">
              <h3 className="font-serif text-balance text-2xl font-medium tracking-tight text-darkBlueDK sm:text-3xl">
                Propriétaire ? Nous trouvons votre locataire en moins de 15&nbsp;jours.
              </h3>
              <p className="text-sm text-slate-600 sm:text-base">
                Sélection rigoureuse des dossiers, gestion locative dès 3,9&nbsp;% TTC et assurance loyers impayés en
                option.
              </p>
            </div>

            <Button
              asChild
              className="h-11 shrink-0 rounded-full bg-darkBlueDK px-6 text-sm font-semibold text-white transition-colors hover:bg-pinkDK"
            >
              <Link href="/gestion-locative">Voir l&apos;offre propriétaire</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
