import Image from "next/image";

import { HomeHeroCard } from "@/components/views/website/home-hero-card";

const TRUST_POINTS = [
  "Logements vérifiés sur place",
  "Réponse dossier sous 48\u00A0h",
  "Gestion locative dès 3,9\u00A0% TTC",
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

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-5 py-16 sm:py-20 md:py-24">
        <div className="max-w-3xl text-center">
          <h1 className="font-serif text-balance text-3xl font-medium tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            Visitez et louez votre logement depuis chez vous.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-stone-100 sm:text-base">
            Location et gestion locative digitale à Paris, Lyon, Bordeaux, Nice, Nantes et Lille.
          </p>
        </div>

        <div className="mt-9 flex w-full justify-center">
          <HomeHeroCard />
        </div>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-stone-200 sm:text-sm">
          {TRUST_POINTS.map((label, idx) => (
            <li key={label} className="inline-flex items-center gap-6">
              {idx > 0 && <span className="hidden h-3.5 w-px bg-white/30 sm:inline-block" aria-hidden="true" />}
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
