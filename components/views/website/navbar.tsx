"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { LayoutDashboard, LogOut, Menu, Search, ShieldCheck, Sparkles, UserPlus } from "lucide-react";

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

export function Navbar({ fullWidth = false, userProfile }: { fullWidth?: boolean; userProfile?: any }) {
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

  const isAdmin = Boolean(userProfile?.is_admin || userProfile?.email === "admin@dreamkeys-demo.fr");
  const dashboardHref = isAdmin
    ? "/admin/dashboard"
    : userProfile?.last_active_dashboard === "owner"
      ? "/user/owner"
      : "/user/tenant";
  const initials =
    userProfile?.first_name?.charAt(0) && userProfile?.last_name?.charAt(0)
      ? `${userProfile.first_name.charAt(0)}${userProfile.last_name.charAt(0)}`
      : "DK";

  return (
    <nav
      aria-label="Navigation principale"
      className="fixed top-0 z-50 h-header w-full border-b border-stone-200/80 bg-white/95 backdrop-blur-md"
    >
      <div
        className={cn(
          "mx-auto flex h-full items-center justify-between gap-4",
          fullWidth ? "w-full px-5 sm:px-8" : "max-w-7xl px-5 sm:px-6 lg:px-8",
        )}
      >
        <div className="flex items-center gap-8">
          <Link href="/" className="flex shrink-0 items-center transition-opacity hover:opacity-85">
            <Image src={Logo} alt="Logo DreamKeys" className="h-auto w-36 sm:w-40" priority />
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
                      ? "bg-[#F7F5F2] text-darkBlueDK"
                      : "text-slate-600 hover:bg-[#F7F5F2]/80 hover:text-darkBlueDK",
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <form onSubmit={handleSearchSubmit} className="relative hidden xl:block">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <Input
              aria-label="Rechercher par référence"
              placeholder="Réf. (ex : 1001)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 w-40 rounded-full border-stone-200 bg-[#F7F5F2]/70 pl-9 pr-4 text-sm text-darkBlueDK placeholder:text-slate-400 focus:border-darkBlueDK focus:bg-white"
            />
          </form>

          {!userProfile ? (
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="hidden h-9 rounded-full px-3.5 text-sm font-medium text-darkBlueDK hover:bg-[#F7F5F2] md:inline-flex"
            >
              <Link href="/sign-in" className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-pinkDK" aria-hidden="true" />
                <span>Démo</span>
              </Link>
            </Button>
          ) : null}

          <Button
            asChild
            size="sm"
            className="hidden h-9 rounded-full bg-darkBlueDK px-4 text-sm font-medium text-white shadow-sm transition-colors hover:bg-pinkDK sm:inline-flex"
          >
            <Link href="/gestion-locative">Proposer mon bien</Link>
          </Button>

          <Popover open={menuOpen} onOpenChange={setMenuOpen}>
            <PopoverTrigger asChild>
              <button
                type="button"
                aria-label="Ouvrir le menu utilisateur"
                className="flex items-center gap-2 rounded-full border border-stone-200 bg-white p-1 pl-2.5 shadow-surface transition-[border-color,box-shadow] hover:border-stone-300 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK"
              >
                <Menu className="h-4 w-4 text-slate-600" aria-hidden="true" />
                <AvatarComp
                  classnames="h-7 w-7 text-white text-xs font-semibold"
                  avatarFallbackClassnames="bg-darkBlueDK text-white"
                  initials={initials}
                />
              </button>
            </PopoverTrigger>
            <PopoverContent className="w-64 rounded-2xl border-stone-200 p-1.5 shadow-elevated" align="end">
              <div className="lg:hidden">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-[#F7F5F2] hover:text-darkBlueDK"
                  >
                    {item.name}
                  </Link>
                ))}
                <Link
                  href="/gestion-locative"
                  onClick={() => setMenuOpen(false)}
                  className="mt-1 block rounded-xl bg-darkBlueDK px-3 py-2 text-center text-sm font-semibold text-white transition-colors hover:bg-pinkDK sm:hidden"
                >
                  Proposer mon bien
                </Link>
                <Separator className="my-1.5" />
              </div>

              {userProfile ? (
                <div className="space-y-0.5">
                  <div className="px-3 py-2">
                    <p className="truncate text-sm font-semibold text-darkBlueDK">
                      {userProfile.first_name} {userProfile.last_name}
                    </p>
                    <p className="truncate text-xs text-slate-500">{userProfile.email}</p>
                  </div>
                  <Separator className="my-1" />
                  <Link
                    href={dashboardHref}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-[#F7F5F2] hover:text-darkBlueDK"
                  >
                    <LayoutDashboard className="h-4 w-4 text-slate-500" aria-hidden="true" />
                    <span>{isAdmin ? "Back-office agence" : "Mon espace"}</span>
                  </Link>
                  {isAdmin ? (
                    <Link
                      href="/user/owner"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-[#F7F5F2] hover:text-darkBlueDK"
                    >
                      <ShieldCheck className="h-4 w-4 text-slate-500" aria-hidden="true" />
                      <span>Vue propriétaire</span>
                    </Link>
                  ) : null}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    <span>Déconnexion</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-0.5">
                  <Link
                    href="/sign-in"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-darkBlueDK transition-colors hover:bg-[#F7F5F2]"
                  >
                    <Sparkles className="h-4 w-4 text-pinkDK" aria-hidden="true" />
                    <span>Connexion &amp; Démo 1 clic</span>
                  </Link>
                  <Link
                    href="/sign-up"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-[#F7F5F2]"
                  >
                    <UserPlus className="h-4 w-4 text-slate-500" aria-hidden="true" />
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
