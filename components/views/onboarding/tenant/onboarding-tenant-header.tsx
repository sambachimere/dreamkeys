"use client";

import Image from "next/image";
import Link from "next/link";

import MapPinIcon from "@/public/logos/dreamkeys-map-pin.svg";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AvatarComp } from "@/components/ui/custom/avatar-comp";
import toast from "react-hot-toast";
import { useOnboardingTenantStore } from "@/stores/onboarding/onboarding-tenant-store";
import { createClient } from "@/lib/supabase/client";

export type OnboardingTenantHeaderProps = {};
export function OnboardingTenantHeader({}: OnboardingTenantHeaderProps) {
  const supabase = createClient();
  const [_saveOnboardingData] = useOnboardingTenantStore((state) => [state.saveOnboardingData]);

  async function saveOnboardingData() {
    try {
      _saveOnboardingData();
      toast.success("Vos données ont été sauvegardées");

      await supabase.auth.signOut();
      window.location.href = "/";
    } catch (error) {
      console.error("[OnboardingTenantHeader] saveOnboardingData();  ERROR", error);
      toast.error("Une erreur est survenue lors de la sauvegarde de vos données");
    }
  }

  return (
    <div className="onboarding-header flex h-fit w-full items-center justify-between px-3 pb-2 pt-3 sm:px-5 sm:pt-5">
      <div className="left">
        <Link href="/" className="">
          <Image src={MapPinIcon} alt="Map Pin Logo DreamKeys" className="w-12 sm:w-16" />
        </Link>
      </div>

      <div className="right flex items-center justify-between gap-4">
        <a
          href="mailto:contact@dreamkeys.com"
          target="_blank"
          className={cn(
            "text-md hidden h-10 items-center gap-4 rounded-full border border-[#A8A8A8] bg-white px-4 py-6 font-semibold text-[#5B5B5B] hover:bg-[white] hover:text-[#5B5B5B] sm:flex sm:text-lg",
          )}
        >
          <AvatarComp
            classnames="h-9 w-9 text-white text-sm"
            avatarImage="/images/stephanie.webp"
            avatarFallbackClassnames="bg-pinkDK"
            initials="S"
          />
          <p>Des questions ?</p>
        </a>

        <Button
          className={cn(
            "text-md flex items-center gap-4 rounded-full border border-[#A8A8A8] bg-white font-semibold text-[#5B5B5B]",
            "sm:px-4 sm:py-6 sm:text-lg",
            "hover:bg-[white] hover:text-[#5B5B5B]",
          )}
          onClick={saveOnboardingData}
        >
          Enregistrer et quitter
        </Button>
      </div>
    </div>
  );
}
