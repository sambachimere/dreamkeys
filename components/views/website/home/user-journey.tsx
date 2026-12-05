import Link from "next/link";

import { Button } from "@/components/ui/button";
import { GuidedTourVideo } from "@/components/ui/custom/website/guided-tour-video";

const OWNER_STEPS = [
  {
    num: "01",
    title: "Estimez et inscrivez votre bien en ligne",
    description:
      "Renseignez les caractéristiques de votre logement en quelques minutes et signez votre mandat de gestion électroniquement.",
  },
  {
    num: "02",
    title: "Mise en valeur et visite 360°",
    description:
      "Notre équipe réalise les photographies, la visite virtuelle 360° et les diagnostics pour louer en moins de 15\u00A0jours.",
  },
  {
    num: "03",
    title: "Sélection rigoureuse des dossiers",
    description:
      "Chaque pièce justificative est vérifiée par un conseiller dédié. Vous comparez les candidatures et gardez toujours le choix final.",
  },
  {
    num: "04",
    title: "Suivi financier clair et sans contrainte",
    description:
      "Versement des loyers à J+5, quittances automatiques, suivi comptable et validation des devis d'intervention en un clic.",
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
      "Parcourez les photos haute définition, mesures d'isolation acoustique et visites virtuelles 360° avant même de vous déplacer.",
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
      "Dès validation du propriétaire, signez votre contrat électroniquement et préparez votre état des lieux d'entrée simplement.",
  },
];

export type UserJourneyProps = {
  ownerTabIsActive: boolean;
  setOwnerTabIsActive: (value: boolean) => void;
};

export function UserJourney({ ownerTabIsActive, setOwnerTabIsActive }: UserJourneyProps) {
  const steps = ownerTabIsActive ? OWNER_STEPS : TENANT_STEPS;

  return (
    <section className="bg-darkBlueDK px-5 py-20 text-white sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl space-y-14">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-balance text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[2.6rem]">
            Une expérience locative simple, rapide et transparente.
          </h2>
          <p className="mt-4 text-pretty text-sm text-slate-300 sm:text-base">
            Fini les allers-retours inutiles et la paperasse : tout est centralisé sur votre espace DreamKeys.
          </p>

          <div
            role="tablist"
            aria-label="Choisir votre profil"
            className="mt-8 inline-flex rounded-full border border-white/15 bg-white/5 p-1"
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

        <div role="tabpanel" className="grid items-center gap-12 lg:grid-cols-12">
          <div className="flex flex-col items-center space-y-5 lg:col-span-4">
            <GuidedTourVideo surface="dark" />
            <Link
              href="/appartements/t2-haussmannien-lumineux-oberkampf-paris-11"
              className="text-sm font-medium text-stone-200 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
            >
              Voir un exemple d&apos;annonce détaillée
            </Link>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
            {steps.map((step) => (
              <div key={step.num} className="space-y-2.5 border-t border-white/15 pt-5">
                <span className="font-serif text-sm text-pinkDK tabular-nums">{step.num}</span>
                <h3 className="text-lg font-semibold tracking-tight text-white">{step.title}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center pt-2">
          <Button
            asChild
            className="h-11 rounded-full bg-pinkDK px-7 text-sm font-semibold text-white transition-colors hover:bg-pinkDK/90"
          >
            <Link href={ownerTabIsActive ? "/gestion-locative" : "/appartements"}>
              {ownerTabIsActive ? "Découvrir la gestion locative" : "Parcourir les logements"}
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
