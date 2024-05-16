"use client";

import { usePathname } from "next/navigation";

import { OnboardingOwnerNavbar } from "./onboarding-owner-navbar";
import { OnboardingOwnerFooter } from "./onboarding-owner-footer";

import { cn } from "@/lib/utils";

export default function OnboardingNavbarLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const showNavbarAndFooter = pathname === "/owner/onboarding/congratulations" ? false : true;

  return (
    <section className={cn("relative lg:min-h-screen lg:pt-0", showNavbarAndFooter ? "pt-onboarding-header" : "")}>
      <OnboardingOwnerNavbar display={showNavbarAndFooter} />
      {children}
      <OnboardingOwnerFooter display={showNavbarAndFooter} />
    </section>
  );
}
