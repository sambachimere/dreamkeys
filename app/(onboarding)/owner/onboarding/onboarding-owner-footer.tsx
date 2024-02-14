"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { StyledLink } from "@/components/UI/styled-link";

export enum OnboardingOwnerPathnames {
  ROOT = "/owner/onboarding",
  YOUR_PROPERTY = "/owner/onboarding/your-property",
  YOUR_PROPERTY_STEP_ONE = "/owner/onboarding/your-property/step-1",
  YOUR_PROPERTY_STEP_TWO = "/owner/onboarding/your-property/step-2",
  YOUR_PROPERTY_STEP_THREE = "/owner/onboarding/your-property/step-3",
}

export function OnboardingOwnerFooter() {
  const pathname = usePathname();
  return (
    <footer className="fixed bottom-0 left-1/2 z-50 mx-auto w-full max-w-[1500px] -translate-x-1/2 bg-white px-5 py-2 text-blackDK drop-shadow-sm lg:px-0 lg:py-10">
      <div className="flex w-full items-center justify-between gap-5">
        <BackLink pathname={pathname} />
        <GoodNewsMessage pathname={pathname} />
        <NextLink pathname={pathname} />
      </div>
      <GoodNewsMessageForMobile pathname={pathname} />
    </footer>
  );
}

function BackLink({ pathname }) {
  function backLinkToDisplay() {
    switch (pathname) {
      case OnboardingOwnerPathnames.YOUR_PROPERTY_STEP_ONE:
        return (
          <Link href={OnboardingOwnerPathnames.YOUR_PROPERTY} className="text-xl font-semibold underline md:text-2xl">
            Retour
          </Link>
        );
      case OnboardingOwnerPathnames.YOUR_PROPERTY_STEP_TWO:
        return (
          <Link href={OnboardingOwnerPathnames.YOUR_PROPERTY_STEP_ONE} className="text-xl font-semibold underline md:text-2xl">
            Retour
          </Link>
        );
      default:
        return <div />;
    }
  }
  return backLinkToDisplay();
}

function GoodNewsMessage({ pathname }) {
  function goodNewsMessageToDisplay() {
    switch (pathname) {
      case OnboardingOwnerPathnames.YOUR_PROPERTY_STEP_ONE:
        return (
          <p className="hidden text-center text-xl lg:block">
            <span className="font-semibold">Bonne nouvelle :</span> Sur 11 biens loués dans cette zone, nous avons reçu 297
            candidatures
          </p>
        );
      default:
        return <div />;
    }
  }
  return goodNewsMessageToDisplay();
}
function GoodNewsMessageForMobile({ pathname }) {
  function goodNewsMessageToDisplay() {
    switch (pathname) {
      case OnboardingOwnerPathnames.YOUR_PROPERTY_STEP_ONE:
        return (
          <p className="text-md mt-3 text-center sm:text-lg md:text-xl lg:hidden">
            <span className="font-semibold">Bonne nouvelle :</span> Sur 11 biens loués dans cette zone, nous avons reçu 297
            candidatures
          </p>
        );
      default:
        return <div />;
    }
  }
  return goodNewsMessageToDisplay();
}

function NextLink({ pathname }) {
  function nextLinkToDisplay() {
    switch (pathname) {
      case OnboardingOwnerPathnames.ROOT:
        return (
          <StyledLink
            href={OnboardingOwnerPathnames.YOUR_PROPERTY}
            className="rounded-full bg-pinkDK px-6 py-3 text-xl font-semibold text-white md:text-2xl"
            name="Commencer"
          />
        );
      case OnboardingOwnerPathnames.YOUR_PROPERTY:
        return (
          <StyledLink
            href={OnboardingOwnerPathnames.YOUR_PROPERTY_STEP_ONE}
            className="rounded-full bg-pinkDK px-6 py-3 text-xl font-semibold text-white md:text-2xl"
            name="Suivant"
          />
        );
      case OnboardingOwnerPathnames.YOUR_PROPERTY_STEP_ONE:
        return (
          <StyledLink
            href={OnboardingOwnerPathnames.YOUR_PROPERTY_STEP_TWO}
            className="rounded-full bg-pinkDK px-6 py-3 text-xl font-semibold text-white md:text-2xl"
            name="Suivant"
          />
        );
      case OnboardingOwnerPathnames.YOUR_PROPERTY_STEP_TWO:
        return (
          <StyledLink
            href={OnboardingOwnerPathnames.YOUR_PROPERTY_STEP_THREE}
            className="rounded-full bg-pinkDK px-6 py-3 text-xl font-semibold text-white md:text-2xl"
            name="Suivant"
          />
        );
      default:
        return <div />;
    }
  }
  return nextLinkToDisplay();
}
