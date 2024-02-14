import Image from "next/image";

import TempMapPlaceholder from "@/public/onboarding-owner/temp-map-placeholder.webp";

export default function Page() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 text-blackDK lg:min-h-[calc(100vh-5rem)] lg:gap-10 lg:py-10 2xl:px-0">
      <div className="space-y-4">
        <div className="space-y-4 text-center">
          <h1 className="mx-auto max-w-4xl text-4xl font-semibold lg:text-5xl">
            Donnez les informations principales concernant votre logement
          </h1>
        </div>
      </div>
      <Image src={TempMapPlaceholder} alt="Map - Onboarding owner" className="" />
    </div>
  );
}

// function SelectableCard({ handleOnCardClick, children, name, selected, SVGWidth, useTailwind = true, markup = false }) {
//   return (
//     <div
//       onClick={handleOnCardClick}
//       className={`border ${
//         selected ? "border-greenDK text-greenDK" : "border-dashed border-grayDK "
//       }  flex h-40 cursor-pointer flex-col items-center justify-center rounded-[8px] p-5 text-center lg:h-48 lg:p-10`}
//     >
//       {useTailwind ? <div className={`${SVGWidth}`}>{children}</div> : <div style={{ height: SVGWidth }}>{children}</div>}

//       {markup ? <p dangerouslySetInnerHTML={name} /> : <p>{name}</p>}
//     </div>
//   );
// }
