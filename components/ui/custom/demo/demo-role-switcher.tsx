"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, ChevronLeft, ChevronRight, Globe, KeyRound, Loader2, ShieldCheck, Sparkles, X } from "lucide-react";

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
  const [collapsed, setCollapsed] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("clean") === "1" || sessionStorage.getItem("dk-demo-bar-hidden") === "1") {
        setDismissed(true);
        return;
      }

      const cookieMatch = document.cookie.match(/(?:^|;\s*)dk_demo_role=(owner|tenant|admin)(?:;|$)/);
      if (cookieMatch) {
        setActiveRole(cookieMatch[1] as DemoRole);
      }
    }

    let mounted = true;
    const supabase = createClient();

    function syncEmail(email?: string | null) {
      if (!mounted) return;
      const lower = email?.toLowerCase();
      if (lower && lower in DEMO_EMAILS) {
        const detected = DEMO_EMAILS[lower];
        setActiveRole(detected);
        if (typeof document !== "undefined") {
          document.cookie = `dk_demo_role=${detected}; path=/; max-age=86400; samesite=lax`;
        }
      }
    }

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (data?.session?.user?.email) {
          syncEmail(data.session.user.email);
        }
      })
      .catch(() => {});

    supabase.auth
      .getUser()
      .then(({ data }) => {
        if (data?.user?.email) {
          syncEmail(data.user.email);
        }
      })
      .catch(() => {});

    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT") {
        if (typeof document !== "undefined") {
          document.cookie = "dk_demo_role=; path=/; max-age=0";
        }
        if (mounted) setActiveRole(null);
        return;
      }
      if (session?.user?.email) {
        syncEmail(session.user.email);
      }
    });

    return () => {
      mounted = false;
      sub?.subscription?.unsubscribe();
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

  if (collapsed) {
    return (
      <aside aria-label="Ouvrir la barre de démonstration" className="fixed bottom-4 left-4 z-50 hidden sm:flex">
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-darkBlueDK/95 px-3 py-2 text-xs font-semibold text-white shadow-elevated backdrop-blur-md transition-colors hover:bg-darkBlueDK focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pinkDK"
        >
          <Sparkles className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
          <span>Démo</span>
          <ChevronRight className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
        </button>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Barre de navigation démo"
      className="fixed bottom-4 left-4 z-50 hidden items-center gap-1 rounded-full border border-white/15 bg-darkBlueDK/95 p-1.5 text-xs text-white shadow-elevated backdrop-blur-md sm:flex"
    >
      <button
        type="button"
        onClick={() => setCollapsed(true)}
        aria-label="Réduire la barre de démonstration"
        className="inline-flex items-center gap-1 rounded-full px-2 py-1 font-semibold text-emerald-300 transition-colors hover:bg-white/10"
      >
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Démo</span>
        <ChevronLeft className="h-3 w-3 text-slate-400" aria-hidden="true" />
      </button>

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
