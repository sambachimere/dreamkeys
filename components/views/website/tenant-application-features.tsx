'use client';

import { useState } from 'react';
import Image from 'next/image';

import MobileApp from '@/public/mobile-app.png';
import { Button } from '@/components/ui/button';

export function TenantApplicationFeatures() {
  const [applicationFeatures, setApplicationFeatures] = useState({
    virtualTour: true,
    secureFile: false,
    application: false,
    onlineWorkTracking: false,
    assistance: false,
  });

  function handleApplicationFeaturesClick(feature) {
    setApplicationFeatures((prevFeatures) => {
      const resetFeatures = Object.keys(prevFeatures).reduce((acc, key) => {
        acc[key] = false;
        return acc;
      }, {});

      return { ...resetFeatures, [feature]: true } as any;
    });
  }

  function displayFeatureImage() {
    if (applicationFeatures.virtualTour) {
      return (
        <Image
          src="/images/virtual-tour.svg"
          width="500"
          height="300"
          alt="Tenant feature - virtual tour"
          className="object-contain lg:max-h-[550px]"
        />
      );
    } else if (applicationFeatures.secureFile) {
      return (
        <Image
          src="/images/secure-file.svg"
          width="500"
          height="300"
          alt="Tenant feature - secure file"
          className="object-contain lg:max-h-[550px]"
        />
      );
    } else if (applicationFeatures.application) {
      return (
        <Image
          src="/images/application-2.svg"
          width="500"
          height="300"
          alt="Tenant feature - application"
          className="object-contain lg:max-h-[550px]"
        />
      );
    } else if (applicationFeatures.onlineWorkTracking) {
      return (
        <Image
          src="/images/works-2.svg"
          width="500"
          height="300"
          alt="Tenant feature - works"
          className="object-contain lg:max-h-[550px]"
        />
      );
    } else if (applicationFeatures.assistance) {
      return (
        <Image
          src="/images/assistance-2.svg"
          width="500"
          height="300"
          alt="Tenant feature - assistance"
          className="object-contain lg:max-h-[550px]"
        />
      );
    }
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-5 pt-5 md:gap-10 md:pt-10 lg:grid-cols-2">
      <div className="mx-auto  lg:w-4/5">{displayFeatureImage()}</div>
      <div className="flex flex-col justify-between gap-5 rounded-[50px] bg-white p-5 drop-shadow-sm">
        <Button
          className={`${
            applicationFeatures.virtualTour
              ? 'bg-blackDK text-white'
              : 'text-blackDK bg-white'
          } hover:bg-blackDK h-full w-full rounded-full py-5 hover:text-white md:text-xl lg:py-2`}
          onClick={() => handleApplicationFeaturesClick('virtualTour')}
        >
          Visite virtuelle 100% immersive
        </Button>
        <Button
          className={`${
            applicationFeatures.secureFile
              ? 'bg-blackDK text-white'
              : 'text-blackDK bg-white'
          } hover:bg-blackDK h-full w-full rounded-full py-5 hover:text-white md:text-xl lg:py-2`}
          onClick={() => handleApplicationFeaturesClick('secureFile')}
        >
          Un dossier sécurisé
        </Button>
        <Button
          className={`${
            applicationFeatures.application
              ? 'bg-blackDK text-white'
              : 'text-blackDK bg-white'
          } hover:bg-blackDK h-full w-full rounded-full py-5 hover:text-white md:text-xl lg:py-2`}
          onClick={() => handleApplicationFeaturesClick('application')}
        >
          Candidature en un clic
        </Button>
        <Button
          className={`${
            applicationFeatures.onlineWorkTracking
              ? 'bg-blackDK text-white'
              : 'text-blackDK bg-white'
          } hover:bg-blackDK h-full w-full rounded-full py-5 hover:text-white md:text-xl lg:py-2`}
          onClick={() => handleApplicationFeaturesClick('onlineWorkTracking')}
        >
          Suivi des travaux en ligne
        </Button>
        <Button
          className={`${
            applicationFeatures.assistance
              ? 'bg-blackDK text-white'
              : 'text-blackDK bg-white'
          } hover:bg-blackDK h-full w-full rounded-full py-5 hover:text-white md:text-xl lg:py-2`}
          onClick={() => handleApplicationFeaturesClick('assistance')}
        >
          Une assistance 7/7j
        </Button>
      </div>
    </div>
  );
}
