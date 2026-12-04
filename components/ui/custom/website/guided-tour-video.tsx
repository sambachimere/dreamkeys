"use client";

import { cn } from "@/lib/utils";

type GuidedTourVideoProps = {
  className?: string;
  surface?: "dark" | "light";
};

export function GuidedTourVideo({ className, surface = "dark" }: GuidedTourVideoProps) {
  return (
    <div
      className={cn(
        "relative mx-auto aspect-[9/19.2] w-[224px] overflow-hidden rounded-[2.25rem] sm:w-[244px]",
        surface === "dark"
          ? "bg-[#0B1726] shadow-[0_24px_60px_rgba(0,0,0,0.45)] ring-[6px] ring-slate-900/90"
          : "bg-[#0B1726] shadow-[0_22px_50px_rgba(23,45,69,0.2)] ring-[6px] ring-darkBlueDK/90",
        className,
      )}
    >
      {/* Subtle top speaker notch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-2.5 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-black/80"
      />
      {/* Slight zoom trims the baked-in white margins from guided-tour.mp4 so only the clean screen displays */}
      <video
        src="/videos/guided-tour.mp4"
        poster="/images/hero-paris-haussmann.jpg"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-label="Aperçu d'une visite guidée vidéo DreamKeys sur mobile"
        className="h-full w-full scale-[1.15] object-cover object-center"
      />
    </div>
  );
}
