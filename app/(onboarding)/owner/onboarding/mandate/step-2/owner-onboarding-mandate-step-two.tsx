'use client';

import Image from 'next/image';
import { UserCircleIcon } from '@heroicons/react/24/outline';
import { HomeIcon } from '@heroicons/react/24/solid';
import { MapPinIcon } from '@heroicons/react/24/solid';

import Summary from '@/public/images/standing-woman.webp';

export function OwnerOnboardingMandateStepTwo() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-6xl flex-col items-center justify-center space-y-10 px-5 py-20 text-blackDK lg:min-h-[calc(100vh-5rem)] lg:items-start 2xl:px-0">
      <h1 className="text-center text-3xl font-semibold md:text-4xl lg:text-5xl">
        Assurez-vous que tout est correct.
      </h1>
      <div className="flex w-full flex-col items-center justify-between gap-5 lg:flex-row lg:gap-10">
        <div className="space-y-10">
          <div className="flex items-center gap-4">
            <UserCircleIcon className="w-12 text-blackDK lg:w-14" />
            <div className="">
              <p className="text-lg font-semibold lg:text-xl">Nom et prénom</p>
              <p className="text-xl lg:text-2xl">Jean Luc François</p>
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-4">
              <HomeIcon className="w-12 text-blackDK lg:w-14" />
              <div className="space-y-1">
                <p className="text-lg font-semibold lg:text-xl">
                  Désignation des biens
                </p>
                <p className="text-xl lg:text-2xl">
                  7 Allée Julien court, Nantes. 29000
                </p>
                <div className="hidden items-center gap-2 text-lg font-semibold sm:flex lg:text-xl">
                  <p className="w-fit rounded-md bg-[#FFCF00] px-2 py-1">
                    35 M2
                  </p>
                  <p className="w-fit rounded-md bg-[#FA8388] px-2 py-1">T3</p>
                  <p className="w-fit rounded-md bg-[#83DDA4] px-2 py-1">
                    Non meublé
                  </p>
                  <p className="w-fit rounded-md bg-blackDK px-2 py-1 text-white">
                    1299€ cc
                  </p>
                </div>
              </div>
            </div>
            <div className="text-md flex items-center gap-2 font-semibold sm:hidden sm:text-lg lg:text-xl">
              <p className="w-fit rounded-md bg-[#FFCF00] px-2 py-1">35 M2</p>
              <p className="w-fit rounded-md bg-[#FA8388] px-2 py-1">T3</p>
              <p className="w-fit rounded-md bg-[#83DDA4] px-2 py-1">
                Non meublé
              </p>
              <p className="w-fit rounded-md bg-blackDK px-2 py-1 text-white">
                1299€ cc
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <MapPinIcon className="w-12 text-blackDK lg:w-14" />
            <div className="space-y-1">
              <p className="text-lg font-semibold lg:text-xl">
                Votre adresse résidentielle
              </p>
              <p className="text-xl lg:text-2xl">
                14 rue des tuilles, Lyon. 69000
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="m-1.5 rounded-full border-[12px] border-blackDK bg-white p-2 lg:h-8 lg:w-8 lg:border-[14px]" />
            <div className="space-y-1">
              <p className="text-lg font-semibold lg:text-xl">Offre choisie</p>
              <Service text="Recherche locataire" premium />
            </div>
          </div>
        </div>
        <Image
          src={Summary}
          alt="Home illustration - Onboarding owner - step 1"
          className="w-72 lg:w-96"
        />
      </div>
    </div>
  );
}

function Service({
  premium = false,
  classNames,
  text,
}: {
  premium?: boolean;
  classNames?: string;
  text;
}) {
  return (
    <div className={`items-center gap-2 sm:flex ${classNames}`}>
      {premium && (
        <p className="w-[75px] min-w-[75px] rounded-lg bg-[#04A357] px-2 py-1 text-center text-sm font-normal text-white md:text-sm">
          Premium
        </p>
      )}
      <p className="text-xl lg:text-2xl">{text}</p>
    </div>
  );
}
