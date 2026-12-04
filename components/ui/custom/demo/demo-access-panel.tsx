"use client";

import { useState } from "react";
import { ArrowRight, Building2, KeyRound, Loader2, ShieldCheck, Sparkles } from "lucide-react";

type DemoRole = "owner" | "tenant" | "admin";

const DEMO_ROLES: Array<{
  role: DemoRole;
  label: string;
  persona: string;
  description: string;
  icon: typeof Building2;
}> = [
  {
    role: "owner",
    label: "Espace Propriétaire",
    persona: "Claire Moreau",
    description: "Patrimoine, revenus mensuels, candidatures et interventions",
    icon: Building2,
  },
  {
    role: "tenant",
    label: "Espace Locataire",
    persona: "Lucas Bernard",
    description: "Dossier locatif vérifié, pièces justificatives et candidatures",
    icon: KeyRound,
  },
  {
    role: "admin",
    label: "Back-office Agence",
    persona: "Équipe DreamKeys",
    description: "Pilotage du parc sous gestion, dossiers et suivi opérationnel",
    icon: ShieldCheck,
  },
];

export function DemoAccessPanel() {
  const [loadingRole, setLoadingRole] = useState<DemoRole | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleDemoLogin(role: DemoRole) {
    setErrorMessage(null);
    setLoadingRole(role);

    try {
      const res = await fetch("/api/demo-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });

      const data = await res.json();
      if (!res.ok || !data?.redirectTo) {
        setErrorMessage(data?.error || "Connexion démo indisponible.");
        setLoadingRole(null);
        return;
      }

      if (typeof window !== "undefined") {
        sessionStorage.removeItem("dk-demo-bar-hidden");
      }
      if (typeof document !== "undefined") {
        document.cookie = `dk_demo_role=${role}; path=/; max-age=86400; samesite=lax`;
      }
      window.location.href = data.redirectTo;
    } catch {
      setErrorMessage("Une erreur réseau est survenue. Veuillez réessayer.");
      setLoadingRole(null);
    }
  }

  return (
    <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-surface">
      <div className="mb-3.5 flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-pinkDK">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Accès démo instantané</span>
        </div>
        <span className="rounded-full bg-[#F7F5F2] px-2.5 py-0.5 text-[11px] font-medium text-slate-600">
          1 clic · sans inscription
        </span>
      </div>

      <div className="space-y-2.5">
        {DEMO_ROLES.map(({ role, label, persona, description, icon: Icon }) => {
          const isLoading = loadingRole === role;
          return (
            <button
              key={role}
              type="button"
              disabled={loadingRole !== null}
              onClick={() => handleDemoLogin(role)}
              className="group flex w-full items-center justify-between gap-3 rounded-xl border border-stone-200/80 bg-[#F7F5F2]/60 px-3.5 py-3 text-left transition-[border-color,background-color] hover:border-darkBlueDK hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK disabled:opacity-60"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-darkBlueDK text-white">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-darkBlueDK">
                    {label}{" "}
                    <span className="font-normal text-slate-500">· {persona}</span>
                  </p>
                  <p className="text-xs leading-snug text-slate-500">{description}</p>
                </div>
              </div>
              {isLoading ? (
                <Loader2 className="h-4 w-4 shrink-0 animate-spin text-pinkDK" aria-hidden="true" />
              ) : (
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-darkBlueDK"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>

      {errorMessage ? (
        <p role="alert" className="mt-3 text-xs font-medium text-red-600">
          {errorMessage}
        </p>
      ) : null}
    </div>
  );
}
