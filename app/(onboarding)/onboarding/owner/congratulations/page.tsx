'use client';

import Link from 'next/link';
import Image from 'next/image';
import { StyledLink } from '@/components/ui/custom/styled-link';
import DreamKeysMapPinLogo from '@/public/logos/dreamkeys-map-pin.svg';
import { useOnboardingOwnerStore } from '@/stores/onboarding/onboarding-owner-store';

export default function Page() {
  const { currentProfile } = useOnboardingOwnerStore();

  return (
    <div className="absolute left-0 top-0 flex h-full flex-col justify-end bg-[#222222] md:grid md:grid-cols-2">
      <Link
        href="/"
        className="absolute right-2 top-5 flex aspect-square w-14 shrink-0 items-center sm:left-5 sm:right-0 sm:top-10 sm:w-16"
      >
        <Image src={DreamKeysMapPinLogo} alt="Map Pin Logo DreamKeys" className="w-14 sm:w-16" />
      </Link>

      <div className="h-full overflow-hidden md:h-screen">
        <img
          className="h-full w-full object-cover object-left-top md:h-screen"
          src="https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=3648&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt=""
        />
      </div>

      <div className="flex h-fit flex-col justify-between text-white md:h-screen">
        <div className="space-y-5 p-5 sm:p-10 md:space-y-10 lg:p-20 2xl:p-32">
          <h1 className="text-3xl font-semibold md:text-5xl">
            Félicitations, <br className="hidden md:block" /> {currentProfile.first_name}!
          </h1>

          <div className="text-md space-y-5 font-light sm:text-lg md:space-y-10 md:text-xl">
            <p>
              Merci d'avoir rejoint la communauté Dreamkeys. <br /> Vous pouvez désormais visiter et postuler pour
              n'importe quel logement sur notre plateforme.
            </p>
            <p>N'oubliez pas d'ajouter tous vos documents obligatoires dans votre espace utilisateur.</p>
          </div>

          <div className="flex flex-col gap-5">
            <img className="w-40" src="/images/william-signature.png" alt="William Luthi, FONDATEUR." />
            <p className="text-xl font-semibold sm:text-2xl">William Luthi, FONDATEUR.</p>
          </div>
        </div>

        <div className="flex w-full items-center justify-between border-t-[3px] border-[#6C6C6C] px-5 py-5 md:px-10 md:py-10 xl:px-20 xl:py-20">
          <div />
          <StyledLink
            href=""
            name="Commencer"
            className="rounded-[17px] bg-gradient-to-r from-pinkDK to-[#BB4274] px-12 py-3 text-lg font-semibold text-white	sm:text-xl md:text-2xl"
          />
        </div>
      </div>
    </div>
  );
}
