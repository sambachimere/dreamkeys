"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, Globe, KeyRound, Loader2, ShieldCheck, Sparkles, X } from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

type DemoRole = "owner" | "tenant" | "admin";

const DEMO_EMAILS: Record<string, DemoRole> = {
  "claire.moreau@dreamkeys-demo.fr": "owner",
  "antoine.lefebvre@dreamkeys-demo.fr": "owner",
  "lucas.bernard@dreamkeys-demo.fr": "tenant",
  "sophie.dupont@dreamkeys-demo.fr": "tenant",
  "admin@dreamkeys-demo.fr": "admin",
};

export function DemoRoleSwitcher() {
  const pathname = usePathname();
  const [activeRole, setActiveRole] = useState<DemoRole | null>(null);
  const [switchingRole, setSwitchingRole] = useState<DemoRole | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("clean") === "1" || sessionStorage.getItem("dk-demo-bar-hidden") === "1") {
        setDismissed(true);
        return;
      }
    }

    let mounted = true;
    const supabase = createClient();

    supabase.auth.getUser().then(({ data }) => {
      if (!mounted) return;
      const email = data?.user?.email?.toLowerCase();
      if (email && email in DEMO_EMAILS) {
        setActiveRole(DEMO_EMAILS[email]);
      } else {
        setActiveRole(null);
      }
    });

    return () => {
      mounted = false;
    };
  }, [pathname]);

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

  if (!activeRole || dismissed) {
    return null;
  }

  return (
    <aside
      aria-label="Barre de navigation démo"
      className="fixed bottom-4 right-4 z-50 hidden items-center gap-1 rounded-full border border-white/15 bg-darkBlueDK/95 p-1.5 text-xs text-white shadow-elevated backdrop-blur-md sm:flex"
    >
      <span className="inline-flex items-center gap-1.5 px-2.5 font-semibold text-emerald-300">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Démo</span>
      </span>

      <Link
        href="/"
        className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white"
      >
        <Globe className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Site</span>
      </Link>

      <button
        type="button"
        disabled={switchingRole !== null}
        onClick={() => switchRole("owner")}
        className={cn(
          "inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 font-medium transition-colors",
          activeRole === "owner" && pathname?.startsWith("/user/owner")
            ? "bg-white text-darkBlueDK"
            : "text-slate-200 hover:bg-white/10 hover:text-white",
        )}
      >
        {switchingRole === "owner" ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
        ) : (
          <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span>Propriétaire</span>
      </button>

      <button
        type="button"
        disabled={switchingRole !== null}
        onClick={() => switchRole("tenant")}
        className={cn(
          "inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 font-medium transition-colors",
          activeRole === "tenant" && pathname?.startsWith("/user/tenant")
            ? "bg-white text-darkBlueDK"
            : "text-slate-200 hover:bg-white/10 hover:text-white",
        )}
      >
        {switchingRole === "tenant" ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
        ) : (
          <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span>Locataire</span>
      </button>

      <button
        type="button"
        disabled={switchingRole !== null}
        onClick={() => switchRole("admin")}
        className={cn(
          "inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 font-medium transition-colors",
          activeRole === "admin" && pathname?.startsWith("/admin")
            ? "bg-pinkDK text-white"
            : "text-slate-200 hover:bg-white/10 hover:text-white",
        )}
      >
        {switchingRole === "admin" ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
        ) : (
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span>Agence</span>
      </button>

      <button
        type="button"
        onClick={handleDismiss}
        aria-label="Masquer la barre de démonstration"
        className="ml-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </aside>
  );
}
