import Image from "next/image";
import { CheckCircle2, Clock, ShieldCheck } from "lucide-react";

import { HomeHeroCard } from "@/components/views/website/home-hero-card";

const TRUST_SIGNALS = [
  { icon: ShieldCheck, label: "Logements vérifiés sur place" },
  { icon: Clock, label: "Réponse dossier sous 48\u00A0h" },
  { icon: CheckCircle2, label: "Gestion locative dès 3,9\u00A0% TTC" },
];

export type HomeHeroProps = {};

export function HomeHero({}: HomeHeroProps) {
  return (
    <section className="relative overflow-hidden bg-darkBlueDK">
      <Image
        src="/images/hero-paris-haussmann.jpg"
        alt="Intérieur d'appartement haussmannien rénové à Paris"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-darkBlueDK/85 via-darkBlueDK/70 to-darkBlueDK/85"
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 py-14 sm:py-16 md:py-20">
        <div className="max-w-3xl text-center">
          <h1 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-[3.35rem] lg:leading-[1.1]">
            Visitez et louez votre logement depuis chez vous.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-slate-200 sm:text-base md:text-lg">
            L&apos;agence immobilière 100&nbsp;% digitale pour louer sans stress et piloter votre patrimoine en toute
            transparence à Paris, Lyon, Bordeaux, Nice et Nantes.
          </p>
        </div>

        <div className="mt-8 flex w-full justify-center">
          <HomeHeroCard />
        </div>

        <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 text-xs font-medium text-slate-100 sm:text-sm">
          {TRUST_SIGNALS.map(({ icon: Icon, label }) => (
            <li key={label} className="inline-flex items-center gap-2">
              <Icon className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
