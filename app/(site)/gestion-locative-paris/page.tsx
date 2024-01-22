import Image from "next/image";

import { HeroCard } from "../home/hero-card";

import HeroHouse from "@/public/hero-house.webp";

export default function Page() {
  return (
    <div className="">
      <div className="pt-[64px] bg-[#EAE7E3]">
        <div className="bg-[#EAE7E3] py-20 flex flex-col items-center px-5">
          <h1 className="text-3xl md:text-5xl lg:text-6xl text-darkBlueDK font-semibold text-center leading-tight">
            Visitez et louez votre <br /> logement depuis chez vous.
          </h1>

          <div className="flex flex-col items-center">
            <Image src={HeroHouse} alt="Hero House Image" className="md:w-[600px] md:-mb-14 -mt-1 md:-mt-5" />
            <div className="w-full z-30">
              <HeroCard />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
