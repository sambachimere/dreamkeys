"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, ChevronDown, ChevronUp, Globe, KeyRound, Loader2, ShieldCheck, X } from "lucide-react";

import { DemoRole } from "@/lib/demo";
import { cn } from "@/lib/utils";

type DemoRoleSwitcherProps = {
  initialRole: DemoRole;
};

const ROLE_LABELS: Record<DemoRole, string> = {
  owner: "Propriétaire",
  tenant: "Locataire",
  admin: "Agence",
};

export function DemoRoleSwitcher({ initialRole }: DemoRoleSwitcherProps) {
  const pathname = usePathname();
  const [switchingRole, setSwitchingRole] = useState<DemoRole | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("clean") === "1" || sessionStorage.getItem("dk-demo-bar-hidden") === "1") {
      setDismissed(true);
    }
  }, []);

  async function switchRole(role: DemoRole) {
    if (switchingRole) return;
    setSwitchingRole(role);
    try {
      const res = await fetch("/api/demo-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });
      const data = await res.json();
      if (res.ok && data?.redirectTo) {
        window.location.href = data.redirectTo;
        return;
      }
    } catch {
      // ignore
    }
    setSwitchingRole(null);
  }

  function handleDismiss() {
    setDismissed(true);
    if (typeof window !== "undefined") {
      sessionStorage.setItem("dk-demo-bar-hidden", "1");
    }
  }

  if (dismissed) {
    return null;
  }

  const activeLabel = pathname?.startsWith("/admin")
    ? "Agence"
    : pathname?.startsWith("/user/owner")
      ? "Propriétaire"
      : pathname?.startsWith("/user/tenant")
        ? "Locataire"
        : ROLE_LABELS[initialRole];

  return (
    <aside
      aria-label="Barre de navigation démo"
      className="fixed bottom-3 left-3 z-50 hidden flex-col items-start gap-2 sm:flex"
    >
      {expanded ? (
        <div className="flex flex-col gap-1 rounded-xl border border-slate-700/80 bg-darkBlueDK p-1.5 text-xs text-white shadow-elevated w-[232px]">
          <div className="flex items-center justify-between px-2 py-1 text-[11px] font-medium text-slate-400">
            <span>Changer d&apos;espace démo</span>
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Masquer la barre de démonstration"
              className="rounded p-0.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            disabled={switchingRole !== null}
            onClick={() => switchRole("owner")}
            className={cn(
              "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left font-medium transition-colors",
              initialRole === "owner" && pathname?.startsWith("/user/owner")
                ? "bg-white text-darkBlueDK"
                : "text-slate-200 hover:bg-white/10 hover:text-white",
            )}
          >
            {switchingRole === "owner" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>Espace Propriétaire</span>
          </button>

          <button
            type="button"
            disabled={switchingRole !== null}
            onClick={() => switchRole("tenant")}
            className={cn(
              "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left font-medium transition-colors",
              initialRole === "tenant" && pathname?.startsWith("/user/tenant")
                ? "bg-white text-darkBlueDK"
                : "text-slate-200 hover:bg-white/10 hover:text-white",
            )}
          >
            {switchingRole === "tenant" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>Espace Locataire</span>
          </button>

          <button
            type="button"
            disabled={switchingRole !== null}
            onClick={() => switchRole("admin")}
            className={cn(
              "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left font-medium transition-colors",
              initialRole === "admin" && pathname?.startsWith("/admin")
                ? "bg-pinkDK text-white"
                : "text-slate-200 hover:bg-white/10 hover:text-white",
            )}
          >
            {switchingRole === "admin" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>Back-office Agence</span>
          </button>

          <div className="my-0.5 border-t border-white/10" />

          <Link
            href="/"
            className="flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Voir le site public</span>
          </Link>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="flex w-[232px] items-center justify-between rounded-lg border border-slate-700/80 bg-darkBlueDK px-3 py-2 text-xs font-medium text-white shadow-surface transition-colors hover:bg-darkBlueDK/95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pinkDK"
      >
        <span className="inline-flex items-center gap-2 truncate">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
          <span className="truncate">Démo · {activeLabel}</span>
        </span>
        {expanded ? (
          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
        ) : (
          <ChevronUp className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
        )}
      </button>
    </aside>
  );
}
