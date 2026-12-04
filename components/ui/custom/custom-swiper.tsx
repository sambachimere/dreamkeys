"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

export type CustomSwiperProps = {
  imagesPath: string[];
  className?: string;
  alt?: string;
  href?: string;
};

export function CustomSwiper({ imagesPath = [], className, alt = "Photo du logement", href }: CustomSwiperProps) {
  const [index, setIndex] = useState(0);
  const count = imagesPath.length;
  const safeIndex = count > 0 ? Math.min(index, count - 1) : 0;

  function goPrev(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setIndex((prev) => Math.max(0, prev - 1));
  }

  function goNext(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setIndex((prev) => Math.min(count - 1, prev + 1));
  }

  if (count === 0) {
    return (
      <div className={cn("flex h-full w-full items-center justify-center bg-[#F7F5F2] text-xs text-slate-500", className)}>
        Photo à venir
      </div>
    );
  }

  const imageEl = (
    <img
      src={imagesPath[safeIndex]}
      alt={`${alt} (${safeIndex + 1}/${count})`}
      loading="lazy"
      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  );

  return (
    <div className={cn("group/swiper relative h-full w-full overflow-hidden bg-stone-100", className)}>
      {href ? (
        <Link href={href} className="block h-full w-full focus-visible:outline-none">
          {imageEl}
        </Link>
      ) : (
        imageEl
      )}

      {/* Subtle bottom scrim for pagination dot legibility */}
      {count > 1 ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/40 to-transparent"
        />
      ) : null}

      {count > 1 && safeIndex > 0 ? (
        <button
          type="button"
          onClick={goPrev}
          aria-label="Photo précédente"
          className="absolute left-2.5 top-1/2 z-10 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-darkBlueDK shadow-md backdrop-blur-sm transition-[opacity,transform,background-color] hover:scale-105 hover:bg-white focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK sm:opacity-0 sm:group-hover/swiper:opacity-100"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
      ) : null}

      {count > 1 && safeIndex < count - 1 ? (
        <button
          type="button"
          onClick={goNext}
          aria-label="Photo suivante"
          className="absolute right-2.5 top-1/2 z-10 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-darkBlueDK shadow-md backdrop-blur-sm transition-[opacity,transform,background-color] hover:scale-105 hover:bg-white focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK sm:opacity-0 sm:group-hover/swiper:opacity-100"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      ) : null}

      {count > 1 ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-2.5 z-10 flex items-center justify-center gap-1.5">
          {imagesPath.slice(0, 6).map((_, dotIdx) => (
            <span
              key={dotIdx}
              className={cn(
                "h-1.5 rounded-full transition-[width,background-color]",
                dotIdx === safeIndex ? "w-4 bg-white shadow-sm" : "w-1.5 bg-white/60",
              )}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
