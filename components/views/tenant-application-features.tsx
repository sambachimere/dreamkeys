"use client";

import { useState } from "react";
import Image from "next/image";

import MobileApp from "@/public/mobile-app.png";
import { Button } from "../UI/button";

export function TenantApplicationFeatures() {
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
      return <Image src="/owner/rent-tracking.svg" width="500" height="300" alt="Owner feature - rent tracking" className="lg:max-h-[550px] object-contain" />;
    } else if (applicationFeatures.idealTenant) {
      return (
        <Image src="/owner/choose-your-tenant.svg" width="500" height="300" alt="Owner feature - choose your tenant" className="lg:max-h-[550px] object-contain" />
      );
    } else if (applicationFeatures.realTimeNotifications) {
      return <Image src="/owner/notifications.svg" width="500" height="300" alt="Owner feature - notifications" className="lg:max-h-[550px] object-contain" />;
    } else if (applicationFeatures.onlineWorkTracking) {
      return <Image src="/owner/works.svg" width="500" height="300" alt="Owner feature - works" className="lg:max-h-[550px] object-contain" />;
    } else if (applicationFeatures.assistance) {
      return <Image src="/owner/assistance.svg" width="500" height="300" alt="Owner feature - assistance" className="lg:max-h-[550px] object-contain" />;
    }
  }

  return (
    <div className="grid lg:grid-cols-2 gap-5 md:gap-10 max-w-7xl mx-auto pt-5 md:pt-10">
      <div className="lg:w-4/5  mx-auto">{displayFeatureImage()}</div>
      <div className="bg-white rounded-[50px] p-5 flex flex-col justify-between gap-5 drop-shadow-sm">
        <Button
          className={`${
            applicationFeatures.rentTracking ? "bg-blackDK text-white" : "bg-white text-blackDK"
          } h-full w-full md:text-xl rounded-full hover:bg-blackDK hover:text-white py-5 lg:py-2`}
          onClick={() => handleApplicationFeaturesClick("rentTracking")}
        >
          Suivi des loyer en un clic
        </Button>
        <Button
          className={`${
            applicationFeatures.idealTenant ? "bg-blackDK text-white" : "bg-white text-blackDK"
          } h-full w-full md:text-xl rounded-full hover:bg-blackDK hover:text-white py-5 lg:py-2`}
          onClick={() => handleApplicationFeaturesClick("idealTenant")}
        >
          Choisissez votre locataire idéal
        </Button>
        <Button
          className={`${
            applicationFeatures.realTimeNotifications ? "bg-blackDK text-white" : "bg-white text-blackDK"
          } h-full w-full md:text-xl rounded-full hover:bg-blackDK hover:text-white py-5 lg:py-2`}
          onClick={() => handleApplicationFeaturesClick("realTimeNotifications")}
        >
          Notifications en temps réel
        </Button>
        <Button
          className={`${
            applicationFeatures.onlineWorkTracking ? "bg-blackDK text-white" : "bg-white text-blackDK"
          } h-full w-full md:text-xl rounded-full hover:bg-blackDK hover:text-white py-5 lg:py-2`}
          onClick={() => handleApplicationFeaturesClick("onlineWorkTracking")}
        >
          Suivi des travaux en ligne
        </Button>
        <Button
          className={`${
            applicationFeatures.assistance ? "bg-blackDK text-white" : "bg-white text-blackDK"
          } h-full w-full md:text-xl rounded-full hover:bg-blackDK hover:text-white py-5 lg:py-2`}
          onClick={() => handleApplicationFeaturesClick("assistance")}
        >
          Une assistance 7/7j
        </Button>
      </div>
    </div>
  );
}
