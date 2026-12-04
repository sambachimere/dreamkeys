"use client";

import { Fragment, useEffect, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Bell,
  Building2,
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
  }, [session?.user?.id]);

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
    if (item.exact) return pathname === item.href;
    return pathname === item.href || pathname?.startsWith(`${item.href}/`);
  }

  const navContent = (onNavigate?: () => void) => (
    <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-white px-4 pb-5 pt-4">
      <div className="flex items-center justify-between px-2">
        <Link href="/" className="flex h-12 shrink-0 items-center transition-opacity hover:opacity-85">
          <Image src={Logo} alt="Logo DreamKeys" className="h-auto w-36" priority />
        </Link>
        <span className="rounded-full bg-[#F7F5F2] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-pinkDK">
          Agence
        </span>
      </div>

      <nav className="flex flex-1 flex-col" aria-label="Navigation back-office agence">
        <ul role="list" className="flex flex-1 flex-col gap-y-6">
          <li>
            <ul role="list" className="space-y-1">
              {NAVIGATION.map((item) => {
                const active = isActive(item);
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className={cn(
                        "group flex items-center gap-x-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                        active
                          ? "bg-darkBlueDK text-white shadow-sm"
                          : "text-slate-600 hover:bg-[#F7F5F2] hover:text-darkBlueDK",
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
          </li>

          <li className="mt-auto border-t border-stone-200/80 pt-4">
            <button
              type="button"
              onClick={handleSignOut}
              className="flex w-full items-center gap-x-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
            >
              <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Se déconnecter</span>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F5F2]/40">
      <Transition.Root show={sidebarOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50 lg:hidden" onClose={setSidebarOpen}>
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-linear duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-darkBlueDK/60 backdrop-blur-xs" />
          </Transition.Child>

          <div className="fixed inset-0 flex">
            <Transition.Child
              as={Fragment}
              enter="transition ease-in-out duration-200 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-200 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <Dialog.Panel className="relative mr-16 flex w-full max-w-xs flex-1">
                <div className="absolute left-full top-0 flex w-16 justify-center pt-4">
                  <button
                    type="button"
                    aria-label="Fermer le menu"
                    className="rounded-full p-2 text-white hover:bg-white/10"
                    onClick={() => setSidebarOpen(false)}
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
                {navContent(() => setSidebarOpen(false))}
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition.Root>

      {/* Desktop sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:z-40 lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-stone-200/80">
        {navContent()}
      </aside>

      <div className="lg:pl-64">
        <div className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between border-b border-stone-200/80 bg-white/95 px-4 backdrop-blur-md lg:hidden">
          <button
            type="button"
            aria-label="Ouvrir le menu"
            className="rounded-lg p-2 text-darkBlueDK hover:bg-[#F7F5F2]"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
          <span className="text-sm font-semibold text-darkBlueDK">Back-office DreamKeys</span>
          <div className="w-9" />
        </div>

        <main className="min-h-screen pb-16">
          <div className="2xl:px-3">{children}</div>
        </main>
      </div>
    </div>
  );
}
