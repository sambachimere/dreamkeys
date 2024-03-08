'use client';

import Image from 'next/image';

import { StyledLink } from '@/components/ui/custom/styled-link';

import { classNames } from '@/lib/classNames';

import Tenants from '@/public/images/tenants.webp';
import PinkCircle from '@/public/icons/pink-circle.webp';
import CartPro from '@/public/logos/carte-pro.png';

export function ProvenSuccess() {
  return (
    <div className="relative space-y-5 overflow-hidden bg-[#F5F5F7] py-10 md:space-y-10 md:py-20">
      <div className="text-blackDK space-y-5 text-center lg:space-y-10">
        <h1 className="px-5 text-center text-2xl font-semibold leading-normal md:text-4xl lg:text-5xl">
          DreamKeys un{' '}
          <span className="rounded-xl border-2 border-black px-4">succès</span>{' '}
          reconnu !
        </h1>
        <h2 className="sm:text-md mx-auto max-w-5xl px-5 md:text-xl lg:text-2xl">
          Dreamkeys a su séduire rapidement plus de 9 800 locataires en moins de
          6 mois et 2300 propriétaires. Merci à vous pour cette confiance en
          notre service.
        </h2>
        <div className="flex items-center justify-center pb-5 lg:pb-20">
          <StyledLink
            href="/gestion-locative"
            className={classNames(
              'text-md bg-pinkDK hover:bg-pinkDK flex items-center gap-4 whitespace-nowrap rounded-full px-6 py-3 text-center font-medium text-white hover:text-white md:text-lg lg:text-xl',
            )}
            name="Je découvre les tarifs propriétaire"
          />
        </div>

        <div className="mx-auto grid gap-10 lg:grid-cols-2">
          <Image
            src={Tenants}
            alt="Happy Tenants"
            className="h-full w-full object-contain"
          />
          <div>
            <div className="relative z-10 mx-5 flex h-full max-w-[620px] flex-col justify-between space-y-5 rounded-2xl bg-white p-5 shadow-lg sm:mx-auto md:space-y-5 md:p-10 lg:mx-0">
              <div className="flex items-center justify-between">
                <h2 className="text-blackDK text-left text-xl font-semibold lg:text-2xl xl:text-4xl">
                  Une agence <br /> immobilière agrée
                </h2>
                {/* <div className="h-20 w-20 border-2 border-blackDK"></div> */}
                <Image
                  src={CartPro}
                  alt="Carte professionnelle logo"
                  className="w-28 sm:w-32"
                />
              </div>

              <p className="md:text-md text-left xl:text-lg">
                Dreamkeys est titulaire d'une carte professionnelle de gestion
                délivrée par la Chambre du Commerce et d'Industrie de Paris
                Île-de-France, et ses garanties financières sont assurées par
                Galian.
              </p>

              <div className="flex items-end justify-between gap-5">
                <div className="border-blackDK flex h-fit items-center justify-center rounded-xl border-[3px] px-4 py-2 sm:rounded-[22px]">
                  <Image
                    src="/logos/galian.svg"
                    alt="Galian Logo"
                    width="150"
                    height="100"
                    className="w-[100px] md:w-[120px] xl:w-[150px] 2xl:w-[150px]"
                  />
                </div>
                <div className="border-blackDK flex h-fit items-center justify-center rounded-xl border-[3px] px-4 py-2 sm:rounded-[22px]">
                  <Image
                    src="/logos/cci.jpeg"
                    alt="Galian Logo"
                    width="250"
                    height="100"
                    className="w-[125px] md:w-[145px] xl:w-[185px] 2xl:w-[185px]"
                  />
                </div>
                <div className="flex h-full items-center justify-center ">
                  <Image
                    src="/logos/la-french-tech.webp"
                    alt="La French Tech Logo"
                    width="250"
                    height="100"
                    className="w-[100px] "
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Image
        src={PinkCircle}
        alt="Background Section Pink Circle"
        className="absolute -left-[600px] -top-32"
      />
      <Image
        src={PinkCircle}
        alt="Background Section Pink Circle"
        className="absolute -bottom-32 -right-[600px]"
      />
    </div>
  );
}
