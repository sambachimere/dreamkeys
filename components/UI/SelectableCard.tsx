import React from "react";

type Props = {};

export function SelectableCard({ handleOnCardClick, children, name, selected, SVGWidth }) {
  return (
    <div
      onClick={handleOnCardClick}
      className={`border ${
        selected ? "border-greenDK text-greenDK" : "border-dashed border-grayDK "
      }  rounded-[8px] flex flex-col items-center justify-center p-10 cursor-pointer h-48`}
    >
      <div className={`${SVGWidth}`}>{children}</div>
      <p>{name}</p>
    </div>
  );
}
