import React from "react";

import { cn } from "@/lib/utils";

type Props = {};

export function SelectableCard({
  handleOnCardClick,
  children,
  name,
  selected,
  SVGWidth,
  useTailwind = true,
  markup = false,
}: any) {
  return (
    <div
      onClick={handleOnCardClick}
      className={cn(
        "flex h-40 cursor-pointer flex-col items-center justify-center gap-5 rounded-[8px] border p-5 text-center lg:h-48 lg:p-10",
        selected ? "border-pinkDK font-semibold text-black" : "border-dashed border-grayDK ",
      )}
    >
      {useTailwind ? (
        <div className={cn(SVGWidth)}>{children}</div>
      ) : (
        <div style={{ height: SVGWidth }}>{children}</div>
      )}

      {markup ? <p dangerouslySetInnerHTML={name} className="text-sm md:text-base" /> : <p>{name}</p>}
    </div>
  );
}
