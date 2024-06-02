"use client";

import { usePathname, useRouter } from "next/navigation";

import { cn } from "@/lib/utils";
import { SVGLogement, SVGCompte, SVGIncident, SVGParrainage, SVGVirement } from "@/components/ui/custom/svgs/svg-icons";

import {
  LayoutSlideOverSections,
  LayoutSlideOverTabs,
  useLayoutSlideOverStore,
} from "@/stores/layout-slide-over-store";

enum OwnerFooterNav {
  LOGEMENT = "/user/owner/properties",
  VIREMENT = "/user/owner/finances/received-transfers",
  INCIDENT = "/user/owner/interventions",
  PARRAINAGE = "/user/owner/parrainage",
  COMPTE = "/user/owner/edit/account",
}

export function OwnerFooterNavigation() {
  const router = useRouter();
  const pathname = usePathname();

  const { toggleTab } = useLayoutSlideOverStore();

  return (
    <div className="flex flex-wrap gap-3">
      <Logement onLogementIconClick={() => router.push(OwnerFooterNav.LOGEMENT)} pathname={pathname} />
      <Virement onVirementIconClick={() => router.push(OwnerFooterNav.VIREMENT)} pathname={pathname} />
      <Incident onIncidentIconClick={() => router.push(OwnerFooterNav.INCIDENT)} pathname={pathname} />
      <Parrainage
        // onParrainageIconClick={() => router.push(OwnerFooterNav.PARRAINAGE)}
        onParrainageIconClick={() => toggleTab(LayoutSlideOverTabs.PROFILE, LayoutSlideOverSections.SPONSORSHIP)}
        pathname={pathname}
      />
      <Compte onCompteIconClick={() => router.push(OwnerFooterNav.COMPTE)} pathname={pathname} />
    </div>
  );
}

const Logement = ({ onLogementIconClick, pathname }) => {
  return (
    <div
      onClick={onLogementIconClick}
      className={cn(
        "flex h-[100px] w-[150px] cursor-pointer flex-col items-center justify-between space-y-2 rounded-[24px] border-[3px] border-transparent bg-[#EFEFF2] p-4 hover:border-blackDK hover:bg-[#EFEFF2]",
        pathname === OwnerFooterNav.LOGEMENT && "border-blackDK",
      )}
    >
      <div className="w-7 text-blackDK">
        <SVGLogement />
      </div>
      <div>
        <p className="flex flex-col text-sm font-medium leading-tight">Mes logements</p>
      </div>
    </div>
  );
};
const Virement = ({ onVirementIconClick, pathname }) => {
  return (
    <div
      onClick={onVirementIconClick}
      className={cn(
        "flex h-[100px] w-[150px] cursor-pointer flex-col items-center justify-between space-y-2 rounded-[24px] border-[3px] border-transparent bg-[#EFEFF2] p-4 hover:border-blackDK hover:bg-[#EFEFF2]",
        pathname === OwnerFooterNav.VIREMENT && "border-blackDK",
      )}
    >
      <div className="w-6 text-blackDK">
        <SVGVirement />
      </div>
      <div>
        <p className="flex flex-col text-sm font-medium leading-tight">Mes virements</p>
      </div>
    </div>
  );
};
const Incident = ({ onIncidentIconClick, pathname }) => {
  return (
    <div
      onClick={onIncidentIconClick}
      className={cn(
        "flex h-[100px] w-[150px] cursor-pointer flex-col items-center justify-between space-y-2 rounded-[24px] border-[3px] border-transparent bg-[#EFEFF2] p-4 hover:border-blackDK hover:bg-[#EFEFF2]",
        pathname === OwnerFooterNav.INCIDENT && "border-blackDK",
      )}
    >
      <div className="w-9 text-blackDK">
        <SVGIncident />
      </div>
      <div>
        <p className="flex flex-col text-sm font-medium leading-tight">Incidents</p>
      </div>
    </div>
  );
};
const Parrainage = ({ onParrainageIconClick, pathname }) => {
  return (
    <div
      onClick={onParrainageIconClick}
      className={cn(
        "flex h-[100px] w-[150px] cursor-pointer flex-col items-center justify-between space-y-2 rounded-[24px] border-[3px] border-transparent bg-[#EFEFF2] p-4 hover:border-blackDK hover:bg-[#EFEFF2]",
        pathname === OwnerFooterNav.PARRAINAGE && "border-blackDK",
      )}
    >
      <div className="w-9 text-blackDK">
        <SVGParrainage />
      </div>
      <div>
        <p className="flex flex-col text-sm font-medium leading-tight">Parrainage</p>
      </div>
    </div>
  );
};
const Compte = ({ onCompteIconClick, pathname }) => {
  return (
    <div
      onClick={onCompteIconClick}
      className={cn(
        "flex h-[100px] w-[150px] cursor-pointer flex-col items-center justify-between space-y-2 rounded-[24px] border-[3px] border-transparent bg-[#EFEFF2] p-4 hover:border-blackDK hover:bg-[#EFEFF2]",
        pathname === OwnerFooterNav.COMPTE && "border-blackDK",
      )}
    >
      <div className="w-7 text-blackDK">
        <SVGCompte />
      </div>
      <div>
        <p className="flex flex-col text-sm leading-tight">Mon compte</p>
      </div>
    </div>
  );
};
