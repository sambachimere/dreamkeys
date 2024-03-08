import React from 'react';

type Props = {};

export function SelectableCard({
  handleOnCardClick,
  children,
  name,
  selected,
  SVGWidth,
  useTailwind = true,
  markup = false,
}) {
  return (
    <div
      onClick={handleOnCardClick}
      className={`border ${
        selected
          ? 'border-greenDK text-greenDK'
          : 'border-grayDK border-dashed '
      }  flex h-40 cursor-pointer flex-col items-center justify-center rounded-[8px] p-5 text-center lg:h-48 lg:p-10`}
    >
      {useTailwind ? (
        <div className={`${SVGWidth}`}>{children}</div>
      ) : (
        <div style={{ height: SVGWidth }}>{children}</div>
      )}

      {markup ? <p dangerouslySetInnerHTML={name} /> : <p>{name}</p>}
    </div>
  );
}
