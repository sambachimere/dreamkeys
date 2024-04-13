'use client'; // Error components must be Client Components

import { useEffect } from 'react';
import Image from 'next/image';

import HeroHouse from '@/public/images/hero-house.webp';
import { StyledLink } from '@/components/ui/custom/styled-link';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="bg-[#EAE7E3]">
      <div className="flex h-screen flex-col items-center justify-center space-y-5 bg-[#EAE7E3] px-5 py-20 text-center">
        <h1 className="text-center text-2xl font-semibold leading-tight text-darkBlueDK md:text-3xl">
          Une erreur est survenue.
        </h1>

        <div className="flex w-fit flex-wrap items-center justify-center gap-3">
          <button
            className="rounded-full bg-pinkDK px-5 py-3 text-white"
            onClick={
              // Attempt to recover by trying to re-render the segment
              () => reset()
            }
          >
            Réessayer
          </button>
          <StyledLink href="/" name="Aller à l'accueil" className="rounded-full bg-pinkDK px-5 py-3 text-white" />
          <a href="tel:0184600606" className="rounded-full bg-pinkDK px-5 py-3 text-white">
            +33 1 84 60 06 06
          </a>
        </div>
        <div className="flex flex-col items-center">
          <Image src={HeroHouse} alt="Hero House Image" className="md:w-[600px]" />
        </div>
      </div>
    </div>
  );
}
