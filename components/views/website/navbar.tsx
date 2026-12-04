"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { LayoutDashboard, LogOut, Menu, Search, UserPlus } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { AvatarComp } from "@/components/ui/custom/avatar-comp";

import Logo from "@/public/logos/logo.png";

import { getPropertyByReference } from "@/services/client/properties-service";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { name: "Logements", href: "/appartements" },
  { name: "Gestion locative", href: "/gestion-locative" },
  { name: "Blog", href: "/blog" },
  { name: "À propos", href: "/a-propos" },
];

export function Navbar({ fullWidth = false, userProfile }) {
  const supabase = createClient();
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();

  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  async function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();

    const referenceNumber = searchQuery.match(/\d+/)?.[0];
    if (!referenceNumber) {
      router.push("/appartements");
      return;
    }

    const result = await getPropertyByReference(referenceNumber);

    if (result?.length > 0) {
      router.push(`/appartements/${result[0].webpage_slug}`);
    } else {
      toast({
        title: "Aucun logement trouvé pour cette référence",
        variant: "pink",
      });
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.href = "/";
  }

  const dashboardHref =
    userProfile?.last_active_dashboard === "owner" ? "/user/owner" : "/user/tenant";
  const initials =
    userProfile?.first_name?.charAt(0) && userProfile?.last_name?.charAt(0)
      ? `${userProfile.first_name.charAt(0)}${userProfile.last_name.charAt(0)}`
      : "DK";

  return (
    <nav
      aria-label="Navigation principale"
      className="fixed top-0 z-50 h-header w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-md"
    >
      <div
        className={cn(
          "mx-auto flex h-16 items-center justify-between gap-4",
          fullWidth ? "w-full px-4 sm:px-6" : "max-w-7xl px-4 sm:px-6 lg:px-8",
        )}
      >
        <div className="flex items-center gap-8">
          <Link href="/" className="flex shrink-0 items-center transition-opacity hover:opacity-90">
            <Image src={Logo} alt="Logo DreamKeys" className="h-auto w-36 sm:w-44" priority />
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-slate-100 text-darkBlueDK"
                      : "text-slate-600 hover:bg-slate-100/70 hover:text-darkBlueDK",
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <form onSubmit={handleSearchSubmit} className="relative hidden md:block">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              aria-label="Rechercher par référence"
              placeholder="Réf. bien (ex : 1001)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 w-44 rounded-full border-slate-200 bg-slate-50/80 pl-9 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white lg:w-52"
            />
          </form>

          <Button
            asChild
            size="sm"
            className="hidden h-9 rounded-full bg-pinkDK px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-pinkDK/90 sm:inline-flex"
          >
            <Link href="/gestion-locative">Proposer mon bien</Link>
          </Button>

          <Popover open={menuOpen} onOpenChange={setMenuOpen}>
            <PopoverTrigger asChild>
              <button
                type="button"
                aria-label="Ouvrir le menu utilisateur"
                className="flex items-center gap-2 rounded-full border border-slate-200 bg-white p-1 pl-2.5 shadow-sm transition hover:border-slate-300 hover:shadow"
              >
                <Menu className="h-4 w-4 text-slate-600" />
                <AvatarComp
                  classnames="h-7 w-7 text-white text-xs font-semibold"
                  avatarFallbackClassnames="bg-darkBlueDK text-white"
                  initials={initials}
                />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-60 rounded-xl border-slate-200 p-1.5 shadow-lg" align="end">
              <div className="lg:hidden">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-darkBlueDK"
                  >
                    {item.name}
                  </Link>
                ))}
                <Separator className="my-1.5" />
              </div>

              {userProfile ? (
                <div className="space-y-0.5">
                  <div className="px-3 py-1.5">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {userProfile.first_name} {userProfile.last_name}
                    </p>
                    <p className="truncate text-xs text-slate-500">{userProfile.email}</p>
                  </div>
                  <Separator className="my-1" />
                  <Link
                    href={dashboardHref}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-darkBlueDK"
                  >
                    <LayoutDashboard className="h-4 w-4 text-slate-500" />
                    <span>Mon espace</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 transition hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Déconnexion</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-0.5">
                  <Link
                    href="/sign-in"
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm font-semibold text-darkBlueDK transition hover:bg-slate-100"
                  >
                    Connexion
                  </Link>
                  <Link
                    href="/sign-up"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
                  >
                    <UserPlus className="h-4 w-4 text-slate-500" />
                    <span>Créer un compte</span>
                  </Link>
                </div>
              )}
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </nav>
  );
}
