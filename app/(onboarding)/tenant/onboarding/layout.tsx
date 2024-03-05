"use client";

import { usePathname } from "next/navigation";

import { OnboardingTenantNavbar } from "./onboarding-tenant-navbar";
import { OnboardingTenantFooter } from "./onboarding-tenant-footer";

import { cn } from "@/lib/utils";

export default function OnboardingNavbarLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const showNavbarAndFooter = pathname === "/tenant/onboarding/congratulations" ? false : true;

  return (
    <section className={cn("relative lg:min-h-screen lg:pt-0", showNavbarAndFooter ? "pt-onboarding-header" : "")}>
      <OnboardingTenantNavbar display={showNavbarAndFooter} />
      {children}
      <OnboardingTenantFooter display={showNavbarAndFooter} />
    </section>
  );
}
