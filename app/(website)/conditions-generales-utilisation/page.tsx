import Image from 'next/image';

import { HomeHeroCard } from '@/components/views/website/home-hero-card';

import HeroHouse from '@/public/images/hero-house.webp';

export default function Page() {
  return (
    <div className="">
      <div className="bg-[#EAE7E3] pt-[64px]">
        <div className="flex flex-col items-center bg-[#EAE7E3] px-5 py-20">
          <h1 className="text-center text-3xl font-semibold leading-tight text-darkBlueDK md:text-5xl lg:text-6xl">
            Visitez et louez votre <br /> logement depuis chez vous.
          </h1>

          <div className="flex flex-col items-center">
            <Image
              src={HeroHouse}
              alt="Hero House Image"
              className="-mt-1 md:-mb-14 md:-mt-5 md:w-[600px]"
            />
            <div className="z-30 w-full">
              <HomeHeroCard />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
