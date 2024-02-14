import Image from "next/image";

import HomeStepOne from "@/public/onboarding-owner/step-1.png";

export default function Page() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 text-blackDK lg:min-h-[calc(100vh-5rem)] lg:flex-row lg:gap-10 lg:py-10 2xl:px-0">
      <div className="space-y-4">
        <div className="space-y-4 font-semibold">
          <p className="text-2xl lg:text-3xl">Étape 1</p>
          <h1 className="text-4xl lg:text-5xl">
            Parlez nous de <br /> votre logement
          </h1>
        </div>
        <div className="text-md max-w-3xl space-y-4 text-justify md:text-lg lg:text-xl">
          <p>L'inscription ne prend que 5 minutes.</p>
          <p>
            Au cours de cette étape, nous allons vous demander quel type de logement vous proposez et si vous louez un bien meublé
            ou non. Nous vous demanderons ensuite d'indiquer son emplacement et sa capacité d'accueil.
          </p>
        </div>
      </div>
      <Image src={HomeStepOne} alt="Home illustration - Onboarding owner - step 1" className="" />
    </div>
  );
}
