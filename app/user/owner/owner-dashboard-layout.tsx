"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  BarChart3,
  Bell,
  Building2,
  Gift,
  LayoutDashboard,
  LogOut,
  Settings,
  Users,
  Wallet,
  Wrench,
  X,
} from "lucide-react";
import { User } from "@supabase/supabase-js";

import { OwnerHeader } from "@/components/views/owner/owner-header";
import { OwnerSlideOver } from "@/components/views/owner/owner-slide-over";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

import { UserTypes } from "@/types/database/user-types";
import { cn } from "@/lib/utils";
import { useProfilesStore } from "@/stores/profiles-store";
import { LayoutSlideOverTabs, useLayoutSlideOverStore } from "@/stores/layout-slide-over-store";
import { Profiles, updateUserProfileByUserId } from "@/services/client/profile-service";
import { Properties } from "@/services/client/properties-service";
import { GodsonsType } from "@/services/client/sponsorship-service";
import { createClient } from "@/lib/supabase/client";

import Logo from "@/public/logos/logo.png";

type NavItem = {
  name: string;
  href: string;
  icon: typeof LayoutDashboard;
  exact?: boolean;
};

const OWNER_NAVIGATION: NavItem[] = [
  { name: "Accueil", href: "/user/owner", icon: LayoutDashboard, exact: true },
  { name: "Mes logements", href: "/user/owner/properties", icon: Building2 },
  { name: "Recherche locataire", href: "/user/owner/tenant-search", icon: Users },
  { name: "Mes finances", href: "/user/owner/finances", icon: Wallet },
  { name: "Fiscalité", href: "/user/owner/fiscalite", icon: BarChart3 },
  { name: "Mes incidents", href: "/user/owner/interventions", icon: Wrench },
  { name: "Parrainage", href: "/user/owner/parrainage", icon: Gift },
  { name: "Notifications", href: "/user/owner/notifications", icon: Bell },
];

export type OwnerDashboardLayoutProps = {
  user: User;
  profile: Profiles["Row"];
  userPublishedPropertiesIds: Properties["Row"][];
  userRentedPropertiesIds: Properties["Row"][];
  godsons: GodsonsType[];
  isAdmin: boolean;
  children: React.ReactNode;
};

export default function OwnerDashboardLayout({
  user,
  profile,
  godsons,
  isAdmin = false,
  children,
}: OwnerDashboardLayoutProps) {
  const pathname = usePathname();
  const supabase = createClient();
  const [fetchUserProfile] = useProfilesStore((state) => [state.fetchUserProfile]);
  const { toggleTab } = useLayoutSlideOverStore();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [firstVisitDialog, setFirstVisitDialog] = useState(false);

  useEffect(() => {
    if (user?.id) {
      fetchUserProfile({ userId: user.id });
    }
  }, [user?.id, fetchUserProfile]);

  useEffect(() => {
    const firstVisit = profile?.first_visit_second_dashboard;
    const userType = profile?.type;
    const firstOwnerDashboardVisit = firstVisit && userType === UserTypes.TENANT && pathname?.includes("/user/owner");

    if (firstOwnerDashboardVisit && profile?.profile_id) {
      setFirstVisitDialog(true);
      updateUserProfileByUserId({
        userId: profile.profile_id,
        updateParams: {
          ...profile,
          first_visit_second_dashboard: false,
        },
      }).catch(() => {});
    }
  }, [profile, pathname]);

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

  function isActive(href: string, exact = false) {
    if (!pathname) return false;
    const current = pathname.replace(/\/+$/, "") || "/";
    const target = href.replace(/\/+$/, "") || "/";
    if (exact) return current === target;
    return current === target || current.startsWith(`${target}/`);
  }

  const sidebarContent = (onNavigate?: () => void) => (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200/80 px-5">
        <Link href="/" className="flex items-center transition-opacity hover:opacity-85">
          <Image src={Logo} alt="DreamKeys" className="h-auto w-32" priority />
        </Link>
        <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
          Propriétaire
        </span>
      </div>

      <nav className="flex flex-1 flex-col justify-between overflow-y-auto px-3 py-4" aria-label="Navigation espace propriétaire">
        <ul role="list" className="space-y-1">
          {OWNER_NAVIGATION.map((item) => {
            const active = isActive(item.href, item.exact);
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

        <div className="mt-6 space-y-1 border-t border-slate-200/80 pt-4 pb-14">
          <Link
            href="/user/owner/edit/account"
            onClick={onNavigate}
            aria-current={isActive("/user/owner/edit") ? "page" : undefined}
            className={cn(
              "group flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              isActive("/user/owner/edit")
                ? "bg-darkBlueDK text-white"
                : "text-slate-600 hover:bg-slate-100/80 hover:text-darkBlueDK",
            )}
          >
            <Settings
              className={cn(
                "h-4 w-4 shrink-0",
                isActive("/user/owner/edit") ? "text-white" : "text-slate-400 group-hover:text-darkBlueDK",
              )}
              aria-hidden="true"
            />
            <span>Paramètres</span>
          </Link>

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
      <OwnerSlideOver user={user} userProfile={profile} godsons={godsons} />

      {/* Mobile navigation drawer */}
      {sidebarOpen ? (
        <div role="dialog" aria-modal="true" aria-label="Menu propriétaire" className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-darkBlueDK/50" onClick={() => setSidebarOpen(false)} />
          <div className="relative z-10 flex w-72 max-w-[85vw] flex-col overscroll-contain bg-white shadow-elevated">
            {sidebarContent(() => setSidebarOpen(false))}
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

      {/* Desktop fixed sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-40 lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-slate-200/80">
        {sidebarContent()}
      </aside>

      {/* Main viewport */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        <OwnerHeader
          userProfile={profile}
          setSidebarOpen={() => setSidebarOpen(true)}
          openNotificationsTab={() => toggleTab(LayoutSlideOverTabs.NOTIFICATIONS)}
          openHelpTab={() => toggleTab(LayoutSlideOverTabs.HELP)}
          openProfileTab={() => toggleTab(LayoutSlideOverTabs.PROFILE)}
          isAdmin={isAdmin}
        />

        <main className="flex-1">{children}</main>
      </div>

      <Dialog open={firstVisitDialog} onOpenChange={() => setFirstVisitDialog(false)}>
        <DialogContent className="flex flex-col items-center">
          <DialogHeader>
            <DialogTitle className="text-center text-lg font-semibold text-darkBlueDK">
              Bienvenue sur votre espace propriétaire
            </DialogTitle>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              onClick={() => setFirstVisitDialog(false)}
              className="rounded-lg bg-darkBlueDK text-white hover:bg-darkBlueDK/90"
            >
              Poursuivre
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
