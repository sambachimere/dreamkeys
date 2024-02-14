import Image from "next/image";

import TempMapPlaceholder from "@/public/onboarding-owner/temp-map-placeholder.webp";

export default function Page() {
  return (
    // <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 text-blackDK lg:min-h-[calc(100vh-5rem)] lg:gap-10 lg:py-10 2xl:px-0">
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 text-blackDK lg:min-h-[calc(100vh-5rem)] lg:gap-10 lg:py-10 2xl:px-0">
      <div className="space-y-4">
        <div className="space-y-4 text-center">
          <h1 className="text-4xl font-semibold lg:text-5xl">Où est situé votre logement ?</h1>
          <p className="text-md max-w-3xl space-y-4 md:text-lg lg:text-xl">
            Votre adresse exacte est uniquement communiquée aux locataire une fois leur mandat signé.
          </p>
        </div>
      </div>
      <Image src={TempMapPlaceholder} alt="Map - Onboarding owner" className="" />
    </div>
  );
}
