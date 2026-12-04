import Image from 'next/image';
import HeroHouse from '@/public/images/hero-house.webp';
import { HomeHeroCard } from '@/components/views/website/home-hero-card';

export type HomeHeroProps = {};
export function HomeHero({}: HomeHeroProps) {
  return (
    <section className="border-b border-stone-200/70 bg-[#F5F3EF]">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-5 pb-12 pt-10 md:pb-16 md:pt-12">
        <div className="max-w-3xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-darkBlueDK sm:text-4xl md:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            Visitez et louez votre logement depuis chez vous.
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 sm:text-base md:text-lg">
            Biens vérifiés à Paris, Lyon, Bordeaux, Nice et Nantes. Dossier en ligne et gestion locative 100 %
            transparente.
          </p>
        </div>

        <div className="mt-6 flex w-full flex-col items-center">
          <div className="relative z-10 w-full">
            <HomeHeroCard />
          </div>
          <Image
            src={HeroHouse}
            alt="Illustration d'un logement DreamKeys"
            priority
            className="-mt-3 w-full max-w-[440px] object-contain md:-mt-5 md:max-w-[500px]"
          />
        </div>
      </div>
    </section>
  );
}
