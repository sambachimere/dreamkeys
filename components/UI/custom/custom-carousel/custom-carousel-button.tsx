"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

export type ThumbProps = {
  selected: boolean;
  imgSrc: string;
  index: number;
  onClick: () => void;
};
export function Thumb({ selected, imgSrc, index, onClick }: ThumbProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    if (!selected) return;

    ref.current.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
  }, [ref, selected]);

  return (
    <div ref={ref} className={cn("embla-thumbs__slide mt-4 aspect-[5/3]", selected ? "border-2 border-greenDK" : "")}>
      <button onClick={onClick} className="embla-thumbs__slide__button" type="button">
        <div className="embla-thumbs__slide__number">
          <span>{index + 1}</span>
        </div>
        <img className="embla-thumbs__slide__img aspect-[4/3]" src={imgSrc} alt="Your alt text" />
      </button>
    </div>
  );
}
