'use client';

import { useState } from 'react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';

export function OwnerApplicationFeatures() {
  const [applicationFeatures, setApplicationFeatures] = useState({
    rentTracking: true,
    idealTenant: false,
    realTimeNotifications: false,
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
    if (applicationFeatures.rentTracking) {
      return (
        <Image
          src="/images/rent-tracking.svg"
          width="500"
          height="300"
          alt="Owner feature - rent tracking"
          className="object-contain lg:max-h-[550px]"
        />
      );
    } else if (applicationFeatures.idealTenant) {
      return (
        <Image
          src="/images/choose-your-tenant.svg"
          width="500"
          height="300"
          alt="Owner feature - choose your tenant"
          className="object-contain lg:max-h-[550px]"
        />
      );
    } else if (applicationFeatures.realTimeNotifications) {
      return (
        <Image
          src="/images/notifications.svg"
          width="500"
          height="300"
          alt="Owner feature - notifications"
          className="object-contain lg:max-h-[550px]"
        />
      );
    } else if (applicationFeatures.onlineWorkTracking) {
      return (
        <Image
          src="/images/works.svg"
          width="500"
          height="300"
          alt="Owner feature - works"
          className="object-contain lg:max-h-[550px]"
        />
      );
    } else if (applicationFeatures.assistance) {
      return (
        <Image
          src="/images/assistance.svg"
          width="500"
          height="300"
          alt="Owner feature - assistance"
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
            applicationFeatures.rentTracking
              ? 'bg-blackDK text-white'
              : 'text-blackDK bg-white'
          } hover:bg-blackDK h-full w-full rounded-full py-5 hover:text-white md:text-xl lg:py-2`}
          onClick={() => handleApplicationFeaturesClick('rentTracking')}
        >
          Suivi des loyers en un clic
        </Button>
        <Button
          className={`${
            applicationFeatures.idealTenant
              ? 'bg-blackDK text-white'
              : 'text-blackDK bg-white'
          } hover:bg-blackDK h-full w-full rounded-full py-5 hover:text-white md:text-xl lg:py-2`}
          onClick={() => handleApplicationFeaturesClick('idealTenant')}
        >
          Choisissez votre locataire idéal
        </Button>
        <Button
          className={`${
            applicationFeatures.realTimeNotifications
              ? 'bg-blackDK text-white'
              : 'text-blackDK bg-white'
          } hover:bg-blackDK h-full w-full rounded-full py-5 hover:text-white md:text-xl lg:py-2`}
          onClick={() =>
            handleApplicationFeaturesClick('realTimeNotifications')
          }
        >
          Notifications en temps réel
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
