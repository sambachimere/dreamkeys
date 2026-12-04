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
    <section className="relative bg-darkBlueDK">
      {/* Clip only the background photo so autocomplete dropdowns can extend cleanly */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <Image
          src="/images/hero-paris-haussmann.jpg"
          alt="Intérieur d'appartement haussmannien rénové à Paris"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-darkBlueDK/80 via-darkBlueDK/60 to-darkBlueDK/80" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 py-14 sm:py-16 md:py-20">
        <div className="max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-stone-100/95 drop-shadow-sm">
            Immobilier résidentiel &amp; gestion locative en France
          </p>
          <h1 className="mt-3 font-serif text-balance text-3xl font-medium tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            Visitez et louez votre logement depuis chez vous.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-stone-100 sm:text-base">
            L&apos;agence immobilière digitale pour louer en toute sérénité et piloter votre patrimoine à Paris, Lyon,
            Bordeaux, Nice, Nantes et Lille.
          </p>
        </div>

        <div className="mt-8 flex w-full justify-center">
          <HomeHeroCard />
        </div>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2.5 text-xs font-medium text-stone-100/95 sm:text-sm">
          {TRUST_SIGNALS.map(({ icon: Icon, label }) => (
            <li key={label} className="inline-flex items-center gap-2">
              <Icon className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
