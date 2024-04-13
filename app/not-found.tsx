import Image from 'next/image';

import HeroHouse from '@/public/images/hero-house.webp';
import MagnifyingGlassDark from '@/public/icons/magnifying-glass-dark.png';
import { StyledLink } from '@/components/ui/custom/styled-link';

export default async function NotFound() {
  return (
    <div className="bg-[#EAE7E3]">
      <div className="flex h-screen flex-col items-center justify-center space-y-5 bg-[#EAE7E3] px-5 py-20 text-center">
        <Image src={MagnifyingGlassDark} alt="Magnifying glass icon" className="h-10 w-10" />
        <h1 className="text-center text-2xl font-semibold leading-tight text-darkBlueDK md:text-3xl">
          L'adresse que vous cherchez n'existe pas
        </h1>
        <p>
          Vous avez dû rentrer une mauvaise adresse. <br />
          Veuillez retourner à l'accueil.
        </p>
        <StyledLink
          href="/"
          name="Retourner à l'accueil"
          className="rounded-full bg-pinkDK px-12 py-3 text-lg font-semibold text-white sm:text-xl"
        />

        <div className="flex flex-col items-center">
          <Image src={HeroHouse} alt="Hero House Image" className="md:w-[600px]" />
        </div>
      </div>
    </div>
  );
}
