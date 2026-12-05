"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Bell,
  Building2,
  ExternalLink,
  FileCheck2,
  Gift,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  UserCircle2,
  Wrench,
  X,
} from "lucide-react";

import { createClient } from "@/lib/supabase/client";
import Logo from "@/public/logos/logo.png";
import { useProfilesStore } from "@/stores/profiles-store";
import { initI18n } from "@/i18n/i18n";
import { cn } from "@/lib/utils";

initI18n();

const NAVIGATION = [
  { name: "Accueil", href: "/admin/dashboard", icon: LayoutDashboard, exact: true },
  { name: "Logements", href: "/admin/dashboard/properties", icon: Building2 },
  { name: "Dossiers locatifs", href: "/admin/dashboard/rental-files", icon: FileCheck2 },
  { name: "Candidatures", href: "/admin/dashboard/applications", icon: Inbox },
  { name: "Interventions", href: "/admin/dashboard/interventions", icon: Wrench },
  { name: "Parrainages", href: "/admin/dashboard/sponsorships", icon: Gift },
  { name: "Notifications", href: "/admin/dashboard/notifications", icon: Bell },
  { name: "Vue propriétaire", href: "/user/owner", icon: UserCircle2 },
];

export function AdminDashboardLayout({ session, children }: { session: any; children: React.ReactNode }) {
  const [, fetchUserProfile] = useProfilesStore((state) => [state.userProfile, state.fetchUserProfile]);
  const supabase = createClient();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (session?.user?.id) {
      fetchUserProfile({ userId: session.user.id });
    }
  }, [session?.user?.id, fetchUserProfile]);

  useEffect(() => {
    if (!sidebarOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [sidebarOpen]);

  async function handleSignOut() {
    try {
      await supabase.auth.signOut();
    } finally {
      if (typeof document !== "undefined") {
        document.cookie = "dk_demo_role=; path=/; max-age=0";
      }
      window.location.href = "/sign-in";
    }
  }

  function isActive(item: (typeof NAVIGATION)[number]) {
    if (!pathname) return false;
    const current = pathname.replace(/\/+$/, "") || "/";
    const target = item.href.replace(/\/+$/, "") || "/";
    if (item.exact) return current === target;
    return current === target || current.startsWith(`${target}/`);
  }

  const navContent = (onNavigate?: () => void) => (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200/80 px-5">
        <Link href="/" className="flex items-center transition-opacity hover:opacity-85">
          <Image src={Logo} alt="DreamKeys" className="h-auto w-32" priority />
        </Link>
        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">Agence</span>
      </div>

      <nav className="flex flex-1 flex-col justify-between overflow-y-auto px-3 py-4" aria-label="Navigation back-office agence">
        <ul role="list" className="space-y-1">
          {NAVIGATION.map((item) => {
            const active = isActive(item);
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-darkBlueDK text-white"
                      : "text-slate-600 hover:bg-slate-100/80 hover:text-darkBlueDK",
                  )}
                >
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0",
                      active ? "text-white" : "text-slate-400 group-hover:text-darkBlueDK",
                    )}
                    aria-hidden="true"
                  />
                  <span>{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-6 border-t border-slate-200/80 pt-4 pb-14">
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-600 transition-colors hover:bg-red-50 hover:text-red-600"
          >
            <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Se déconnecter</span>
          </button>
        </div>
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50/50">
      {sidebarOpen ? (
        <div role="dialog" aria-modal="true" aria-label="Menu agence" className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-darkBlueDK/50" onClick={() => setSidebarOpen(false)} />
          <div className="relative z-10 flex w-72 max-w-[85vw] flex-col overscroll-contain bg-white shadow-elevated">
            {navContent(() => setSidebarOpen(false))}
            <button
              type="button"
              aria-label="Fermer le menu"
              onClick={() => setSidebarOpen(false)}
              className="absolute -right-12 top-3 rounded-lg bg-white/15 p-2 text-white hover:bg-white/25"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}

      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-slate-200/80">
        {navContent()}
      </aside>

      <div className="flex min-h-screen flex-col lg:pl-64">
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Ouvrir le menu"
              className="-ml-1.5 rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-darkBlueDK lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>

            <Link
              href="/appartements"
              className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-darkBlueDK transition-colors hover:bg-slate-50 sm:inline-flex"
            >
              <ExternalLink className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              <span>Voir les annonces</span>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/admin/dashboard/notifications"
              aria-label="Notifications agence"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-darkBlueDK"
            >
              <Bell className="h-4 w-4" aria-hidden="true" />
            </Link>
            <div className="mx-1 hidden h-5 w-px bg-slate-200 sm:block" aria-hidden="true" />
            <div className="flex items-center gap-2.5 px-1">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-darkBlueDK text-xs font-semibold text-white">
                DK
              </span>
              <span className="hidden text-xs font-medium text-darkBlueDK sm:inline">Équipe DreamKeys</span>
            </div>
          </div>
        </header>

        <main className="flex-1">{children}</main>
      </div>
    </div>
  );
}
