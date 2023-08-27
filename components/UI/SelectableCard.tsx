import React from "react";

type Props = {};

export function SelectableCard({ handleOnCardClick, children, name, selected, SVGWidth, useTailwind = true, markup = false }) {
  return (
    <div
      onClick={handleOnCardClick}
      className={`border ${
        selected ? "border-greenDK text-greenDK" : "border-dashed border-grayDK "
      }  rounded-[8px] flex flex-col items-center justify-center p-5 lg:p-10 cursor-pointer h-40 lg:h-48 text-center`}
    >
      {useTailwind ? <div className={`${SVGWidth}`}>{children}</div> : <div style={{ height: SVGWidth }}>{children}</div>}

      {markup ? <p dangerouslySetInnerHTML={name} /> : <p>{name}</p>}
    </div>
  );
}
