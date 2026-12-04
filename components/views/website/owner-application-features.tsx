"use client";

import { useState } from "react";
import {
  Bell,
  CheckCircle2,
  Euro,
  Headphones,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Wrench,
} from "lucide-react";

import { cn } from "@/lib/utils";

type OwnerFeatureId = "rentTracking" | "idealTenant" | "realTimeNotifications" | "onlineWorkTracking" | "assistance";

const OWNER_FEATURES: Array<{
  id: OwnerFeatureId;
  icon: typeof Euro;
  title: string;
  subtitle: string;
}> = [
  {
    id: "rentTracking",
    icon: Euro,
    title: "Suivi des loyers en un clic",
    subtitle: "Encaissements, quittances automatiques et récapitulatif fiscal.",
  },
  {
    id: "idealTenant",
    icon: UserCheck,
    title: "Choisissez votre locataire idéal",
    subtitle: "Dossiers complets pré-vérifiés, revenus contrôlés et garants.",
  },
  {
    id: "realTimeNotifications",
    icon: Bell,
    title: "Notifications en temps réel",
    subtitle: "Soyez averti à chaque étape clé de la vie de votre bien.",
  },
  {
    id: "onlineWorkTracking",
    icon: Wrench,
    title: "Suivi des travaux en ligne",
    subtitle: "Comparez les devis d'artisans agréés et validez en un clic.",
  },
  {
    id: "assistance",
    icon: Headphones,
    title: "Une assistance 7j/7",
    subtitle: "Un gestionnaire dédié joignable rapidement pour chaque question.",
  },
];

function OwnerFeaturePreview({ active }: { active: OwnerFeatureId }) {
  if (active === "rentTracking") {
    return (
      <div className="flex h-full flex-col justify-between rounded-2xl border border-stone-200/80 bg-white p-6 shadow-surface">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              Revenus encaissés · 2026
            </p>
            <p className="mt-1 font-serif text-3xl font-medium tabular-nums text-darkBlueDK">
              19&nbsp;440&nbsp;€
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
            <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>100&nbsp;% encaissé</span>
          </span>
        </div>

        <div className="my-5 space-y-2.5">
          {[
            { label: "Loyer · T2 Paris 11e", date: "Versé le 05/04", amount: "+1\u00A0680\u00A0€", status: "Reçu" },
            { label: "Loyer · Loft Lyon 4e", date: "Versé le 05/04", amount: "+1\u00A0320\u00A0€", status: "Reçu" },
            { label: "Honoraires gestion (3,9\u00A0%)", date: "Prélèvement mensuel", amount: "-117\u00A0€", status: "Déduit" },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-xl border border-stone-100 bg-[#F7F5F2]/70 px-4 py-3 text-sm"
            >
              <div className="min-w-0">
                <p className="truncate font-semibold text-darkBlueDK">{row.label}</p>
                <p className="text-xs text-slate-500">{row.date}</p>
              </div>
              <div className="text-right tabular-nums">
                <p className="font-bold text-darkBlueDK">{row.amount}</p>
                <p className="text-[11px] font-medium text-emerald-700">{row.status}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-slate-500">Quittances générées et archivées automatiquement chaque mois.</p>
      </div>
    );
  }

  if (active === "idealTenant") {
    return (
      <div className="flex h-full flex-col justify-between rounded-2xl border border-stone-200/80 bg-white p-6 shadow-surface">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              Candidatures vérifiées
            </p>
            <p className="mt-1 font-serif text-xl font-medium text-darkBlueDK">T2 Haussmannien · Paris 11e</p>
          </div>
          <span className="rounded-full bg-[#F7F5F2] px-3 py-1 text-xs font-semibold tabular-nums text-darkBlueDK">
            3 dossiers
          </span>
        </div>

        <div className="my-5 space-y-2.5">
          {[
            { name: "Lucas Bernard", meta: "CDI · 4\u00A0200\u00A0€ net / mois · Garantme", badge: "Recommandé" },
            { name: "Sophie Dupont", meta: "CDI · 3\u00A0850\u00A0€ net / mois · Garant physique", badge: "Complet" },
            { name: "Camille Laurent", meta: "Indépendant · 4\u00A0600\u00A0€ net / mois", badge: "Complet" },
          ].map((cand, idx) => (
            <div
              key={cand.name}
              className={cn(
                "flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm",
                idx === 0 ? "border-darkBlueDK/25 bg-[#F7F5F2]" : "border-stone-100 bg-white",
              )}
            >
              <div className="min-w-0">
                <p className="font-semibold text-darkBlueDK">{cand.name}</p>
                <p className="truncate text-xs tabular-nums text-slate-500">{cand.meta}</p>
              </div>
              <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                {cand.badge}
              </span>
            </div>
          ))}
        </div>

        <p className="text-xs text-slate-500">Pièces contrôlées avant présentation : vous validez en un clic.</p>
      </div>
    );
  }

  if (active === "realTimeNotifications") {
    return (
      <div className="flex h-full flex-col justify-between rounded-2xl border border-stone-200/80 bg-white p-6 shadow-surface">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            Fil d&apos;activité en direct
          </p>
          <p className="mt-1 font-serif text-xl font-medium text-darkBlueDK">Votre patrimoine à jour</p>
        </div>

        <div className="my-5 space-y-3">
          {[
            { title: "Virement de loyer effectué", detail: "1\u00A0680\u00A0€ crédités · Rue Oberkampf", time: "Il y a 2\u00A0h" },
            { title: "Nouveau dossier complet reçu", detail: "Candidat vérifié · Garantie GLI éligible", time: "Hier" },
            { title: "Bail électronique signé", detail: "Copie archivée dans vos documents", time: "Il y a 3\u00A0jours" },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3 rounded-xl bg-[#F7F5F2]/80 p-3.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-sm font-semibold text-darkBlueDK">{item.title}</p>
                  <span className="shrink-0 text-[11px] text-slate-400">{item.time}</span>
                </div>
                <p className="text-xs text-slate-500">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-slate-500">Alertes paramétrables par e-mail et sur votre espace propriétaire.</p>
      </div>
    );
  }

  if (active === "onlineWorkTracking") {
    return (
      <div className="flex h-full flex-col justify-between rounded-2xl border border-stone-200/80 bg-white p-6 shadow-surface">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              Intervention #DK-104
            </p>
            <p className="mt-1 font-serif text-xl font-medium text-darkBlueDK">Remplacement mitigeur cuisine</p>
          </div>
          <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800">
            Devis prêt
          </span>
        </div>

        <div className="my-5 space-y-3 rounded-xl border border-stone-200/70 bg-[#F7F5F2]/70 p-4 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-600">Artisan partenaire</span>
            <span className="font-semibold text-darkBlueDK">Plomberie Marais (RGE)</span>
          </div>
          <div className="flex justify-between tabular-nums">
            <span className="text-slate-600">Montant TTC</span>
            <span className="font-bold text-darkBlueDK">245&nbsp;€</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600">Créneau proposé</span>
            <span className="font-medium text-darkBlueDK">Jeudi · 10h00–12h00</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-stone-100 pt-4 text-xs">
          <span className="text-slate-500">Photos avant / après jointes au rapport</span>
          <span className="font-semibold text-emerald-700">Facture déductible</span>
        </div>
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
          <p className="text-sm font-semibold text-darkBlueDK">Conseiller dédié DreamKeys</p>
          <p className="text-xs text-emerald-700">Disponible 7j/7 · Réponse moyenne &lt; 2&nbsp;h</p>
        </div>
      </div>

      <div className="my-5 space-y-2.5 text-sm">
        <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[#F7F5F2] px-4 py-3 text-slate-700">
          Bonjour, pouvez-vous confirmer la date de régularisation annuelle des charges ?
        </div>
        <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-darkBlueDK px-4 py-3 text-white">
          Bonjour Claire, le décompte est prêt dans votre espace Finances et prêt à être téléchargé pour votre
          déclaration fiscale.
        </div>
      </div>

      <p className="text-xs text-slate-500">Accompagnement juridique, comptable et technique inclus au mandat.</p>
    </div>
  );
}

export function OwnerApplicationFeatures() {
  const [active, setActive] = useState<OwnerFeatureId>("rentTracking");

  return (
    <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="h-[360px] rounded-3xl bg-[#F7F5F2] p-4 sm:h-[390px] sm:p-6 lg:col-span-7">
        <OwnerFeaturePreview active={active} />
      </div>

      <div className="space-y-2 lg:col-span-5" role="tablist" aria-label="Fonctionnalités propriétaire">
        {OWNER_FEATURES.map(({ id, icon: Icon, title, subtitle }) => {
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
