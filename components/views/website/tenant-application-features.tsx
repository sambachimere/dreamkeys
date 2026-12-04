"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Compass,
  FileCheck2,
  Headphones,
  Lock,
  Send,
  ShieldCheck,
  Wrench,
} from "lucide-react";

import { cn } from "@/lib/utils";

type TenantFeatureId = "virtualTour" | "secureFile" | "application" | "onlineWorkTracking" | "assistance";

const TENANT_FEATURES: Array<{
  id: TenantFeatureId;
  icon: typeof Compass;
  title: string;
  subtitle: string;
}> = [
  {
    id: "virtualTour",
    icon: Compass,
    title: "Visite virtuelle 360° immersive",
    subtitle: "Explorez chaque pièce, la luminosité et les volumes depuis chez vous.",
  },
  {
    id: "secureFile",
    icon: Lock,
    title: "Un dossier locatif sécurisé",
    subtitle: "Vos pièces justificatives chiffrées et réutilisables en un clic.",
  },
  {
    id: "application",
    icon: Send,
    title: "Candidature en un clic",
    subtitle: "Postulez instantanément et suivez la réponse sous 48\u00A0h ouvrées.",
  },
  {
    id: "onlineWorkTracking",
    icon: Wrench,
    title: "Déclaration d'incident simplifiée",
    subtitle: "Signalez un incident avec photos et suivez le passage de l'artisan.",
  },
  {
    id: "assistance",
    icon: Headphones,
    title: "Une assistance 7j/7",
    subtitle: "Une équipe dédiée pour vous accompagner du dossier à l'entrée.",
  },
];

function TenantFeaturePreview({ active }: { active: TenantFeatureId }) {
  if (active === "virtualTour") {
    return (
      <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-stone-200/80 bg-darkBlueDK text-white shadow-surface">
        <img
          src="/images/hero-paris-haussmann.jpg"
          alt="Aperçu de visite virtuelle 360° d'un séjour parisien"
          className="absolute inset-0 h-full w-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-darkBlueDK/90 via-darkBlueDK/30 to-darkBlueDK/40" />

        <div className="relative z-10 flex items-center justify-between p-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-darkBlueDK shadow-sm">
            <Compass className="h-3.5 w-3.5 text-pinkDK" aria-hidden="true" />
            <span>Visite virtuelle 360°</span>
          </span>
          <span className="rounded-full bg-darkBlueDK/75 px-3 py-1 text-xs font-medium tabular-nums text-white backdrop-blur-sm">
            54&nbsp;m² · DPE C
          </span>
        </div>

        <div className="relative z-10 space-y-2 p-5">
          <p className="font-serif text-xl font-medium">T2 Haussmannien · Paris 11e</p>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm">Séjour 360°</span>
            <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm">Cuisine 360°</span>
            <span className="rounded-full bg-white/15 px-3 py-1 backdrop-blur-sm">Relevé acoustique 30&nbsp;dB</span>
          </div>
        </div>
      </div>
    );
  }

  if (active === "secureFile") {
    return (
      <div className="flex h-full flex-col justify-between rounded-2xl border border-stone-200/80 bg-white p-6 shadow-surface">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Dossier unique</p>
            <p className="mt-1 font-serif text-xl font-medium text-darkBlueDK">Dossier complet &amp; vérifié</p>
          </div>
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold tabular-nums text-emerald-700">
            100&nbsp;% complet
          </span>
        </div>

        <div className="my-5 space-y-2.5">
          {[
            "Pièce d'identité contrôlée",
            "3 derniers bulletins de salaire & avis d'imposition",
            "Attestation Garantme / garant physique validée",
          ].map((doc) => (
            <div key={doc} className="flex items-center gap-3 rounded-xl bg-[#F7F5F2]/80 px-4 py-3 text-sm">
              <FileCheck2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <span className="font-medium text-darkBlueDK">{doc}</span>
            </div>
          ))}
        </div>

        <p className="text-xs text-slate-500">
          Documents filigranés et hébergés en Europe dans le respect strict du RGPD.
        </p>
      </div>
    );
  }

  if (active === "application") {
    return (
      <div className="flex h-full flex-col justify-between rounded-2xl border border-stone-200/80 bg-white p-6 shadow-surface">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Suivi en temps réel</p>
          <p className="mt-1 font-serif text-xl font-medium text-darkBlueDK">Vos candidatures en cours</p>
        </div>

        <div className="my-5 space-y-3">
          {[
            { title: "T2 Haussmannien · Paris 11e", status: "Dossier transmis au bailleur", tone: "text-emerald-700 bg-emerald-50" },
            { title: "Studio Vue Loire · Nantes", status: "Vérification sous 24\u00A0h", tone: "text-amber-800 bg-amber-50" },
          ].map((app) => (
            <div key={app.title} className="flex items-center justify-between gap-3 rounded-xl border border-stone-100 bg-[#F7F5F2]/70 p-4">
              <p className="text-sm font-semibold text-darkBlueDK">{app.title}</p>
              <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold ${app.tone}`}>
                {app.status}
              </span>
            </div>
          ))}
        </div>

        <p className="text-xs text-slate-500">Aucun frais avant la signature électronique du contrat de bail.</p>
      </div>
    );
  }

  if (active === "onlineWorkTracking") {
    return (
      <div className="flex h-full flex-col justify-between rounded-2xl border border-stone-200/80 bg-white p-6 shadow-surface">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Suivi incident</p>
            <p className="mt-1 font-serif text-xl font-medium text-darkBlueDK">Chauffage &amp; plomberie</p>
          </div>
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
            Planifié
          </span>
        </div>

        <div className="my-5 space-y-3">
          {[
            "Incident déclaré avec photos depuis votre espace",
            "Devis validé par votre propriétaire",
            "Passage confirmé avec l'artisan agréé",
          ].map((step) => (
            <div key={step} className="flex items-center gap-3 rounded-xl bg-[#F7F5F2]/80 px-4 py-3 text-sm">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <span className="font-medium text-darkBlueDK">{step}</span>
            </div>
          ))}
        </div>

        <p className="text-xs text-slate-500">Historique complet des échanges et quittances accessible 24h/24.</p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-stone-200/80 bg-white p-6 shadow-surface">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-darkBlueDK text-white">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p className="text-sm font-semibold text-darkBlueDK">Équipe Accompagnement DreamKeys</p>
          <p className="text-xs text-emerald-700">Disponible 7j/7 · Réponse sous 2&nbsp;h</p>
        </div>
      </div>

      <div className="my-5 space-y-2.5 text-sm">
        <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[#F7F5F2] px-4 py-3 text-slate-700">
          Bonjour, mon attestation Garantme est-elle bien prise en compte pour le T2 d&apos;Oberkampf ?
        </div>
        <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-darkBlueDK px-4 py-3 text-white">
          Oui Lucas, votre certificat a été vérifié ce matin. Vous pouvez déposer votre candidature dès maintenant.
        </div>
      </div>

      <p className="text-xs text-slate-500">De la constitution du dossier jusqu&apos;à la remise des clés.</p>
    </div>
  );
}

export function TenantApplicationFeatures() {
  const [active, setActive] = useState<TenantFeatureId>("virtualTour");

  return (
    <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="h-[360px] rounded-3xl bg-[#F7F5F2] p-4 sm:h-[390px] sm:p-6 lg:col-span-7">
        <TenantFeaturePreview active={active} />
      </div>

      <div className="space-y-2 lg:col-span-5" role="tablist" aria-label="Fonctionnalités locataire">
        {TENANT_FEATURES.map(({ id, icon: Icon, title, subtitle }) => {
          const isSelected = active === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActive(id)}
              className={cn(
                "flex w-full items-start gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK",
                isSelected
                  ? "border-darkBlueDK bg-darkBlueDK text-white shadow-surface"
                  : "border-transparent bg-transparent text-darkBlueDK hover:border-stone-200 hover:bg-[#F7F5F2]/80",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors",
                  isSelected ? "bg-white/10 text-white" : "bg-[#F7F5F2] text-darkBlueDK",
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold leading-snug sm:text-[15px]">{title}</span>
                <span
                  className={cn(
                    "mt-0.5 block text-xs leading-relaxed",
                    isSelected ? "text-stone-200" : "text-slate-500",
                  )}
                >
                  {subtitle}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
