import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { GuidedTourVideo } from "@/components/ui/custom/website/guided-tour-video";

const OWNER_STEPS = [
  {
    num: "01",
    title: "Estimez et inscrivez votre bien en ligne",
    description:
      "Renseignez les caractéristiques de votre logement en quelques minutes et signez votre mandat de gestion 100\u00A0% électroniquement.",
  },
  {
    num: "02",
    title: "Mise en valeur & sélection des dossiers",
    description:
      "Nous réalisons les visuels et la diffusion multi-portails, puis vérifions chaque pièce justificative. Vous gardez toujours le choix final du locataire.",
  },
  {
    num: "03",
    title: "Suivi mensuel clair et sans contrainte",
    description:
      "Encaissement des loyers, quittances automatiques, suivi comptable et validation des devis d'intervention en un clic depuis votre espace.",
  },
];

const TENANT_STEPS = [
  {
    num: "01",
    title: "Explorez des logements vérifiés en France",
    description:
      "Filtrez par ville, budget et surface sur la carte interactive, avec DPE détaillé, charges transparentes et transports à proximité.",
  },
  {
    num: "02",
    title: "Visitez dans les moindres recoins",
    description:
      "Parcourez les photos haute définition, mesures d'isolation et visites enrichies avant même de vous déplacer.",
  },
  {
    num: "03",
    title: "Déposez votre dossier unique en ligne",
    description:
      "Constituez votre dossier une seule fois (seul, en couple ou avec garant) et suivez l'avancement de vos candidatures en temps réel.",
  },
  {
    num: "04",
    title: "Signez votre bail sous 48\u00A0h",
    description:
      "Dès validation du propriétaire, signez votre contrat électroniquement et préparez votre état des lieux d'entrée en toute sérénité.",
  },
];

export type UserJourneyProps = {
  ownerTabIsActive: boolean;
  setOwnerTabIsActive: (value: boolean) => void;
};

export function UserJourney({ ownerTabIsActive, setOwnerTabIsActive }: UserJourneyProps) {
  const steps = ownerTabIsActive ? OWNER_STEPS : TENANT_STEPS;

  return (
    <section className="bg-darkBlueDK px-5 py-16 text-white md:py-24">
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-pinkDK">Notre méthode</p>
          <h2 className="mt-2 text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl">
            Une expérience locative simple, rapide et 100&nbsp;% transparente
          </h2>
          <p className="mt-3 text-pretty text-sm text-slate-300 sm:text-base">
            Fini les allers-retours inutiles et la paperasse : tout est centralisé sur votre espace DreamKeys.
          </p>

          <div
            role="tablist"
            aria-label="Choisir votre profil"
            className="mt-7 inline-flex rounded-full border border-white/15 bg-white/5 p-1 backdrop-blur-sm"
          >
            <button
              type="button"
              role="tab"
              aria-selected={ownerTabIsActive}
              onClick={() => setOwnerTabIsActive(true)}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pinkDK ${
                ownerTabIsActive ? "bg-white text-darkBlueDK shadow-sm" : "text-slate-300 hover:text-white"
              }`}
            >
              Propriétaire
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!ownerTabIsActive}
              onClick={() => setOwnerTabIsActive(false)}
              className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pinkDK ${
                !ownerTabIsActive ? "bg-white text-darkBlueDK shadow-sm" : "text-slate-300 hover:text-white"
              }`}
            >
              Locataire
            </button>
          </div>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="flex flex-col items-center space-y-4 lg:col-span-4">
            <div className="w-52 overflow-hidden rounded-3xl border border-white/15 bg-white/5 p-2 shadow-elevated sm:w-60">
              <GuidedTourVideo />
            </div>
            <Link
              href="/appartements/t2-haussmannien-lumineux-oberkampf-paris-11"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-200 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              <span>Voir un exemple d&apos;annonce détaillée</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {steps.map((step) => (
              <div
                key={step.num}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-white/20 hover:bg-white/[0.06]"
              >
                <div className="space-y-3">
                  <span className="tabular-nums inline-flex h-8 w-8 items-center justify-center rounded-lg bg-pinkDK/20 text-xs font-bold text-pinkDK">
                    {step.num}
                  </span>
                  <h3 className="text-lg font-bold tracking-tight text-white">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-300">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
          <Button
            asChild
            className="h-11 rounded-full bg-pinkDK px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-pinkDK/90"
          >
            <Link
              href={ownerTabIsActive ? "/gestion-locative" : "/appartements"}
              className="inline-flex items-center gap-2"
            >
              <span>{ownerTabIsActive ? "Découvrir la gestion locative" : "Parcourir les logements"}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-300">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <span>Sans engagement · 100&nbsp;% en ligne</span>
          </span>
        </div>
      </div>
    </section>
  );
}
