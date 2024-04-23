"use client";

import Image from "next/image";

import TempMapPlaceholder from "@/public/images/temp-map-placeholder.webp";
import { Input } from "@/components/ui/input";
import { GeoSearch } from "@/components/ui/custom/geo-search/geo-search";
import { Lookup } from "@/types/lib/HERE/lookup";

import { MapContainer, Marker, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef, useState } from "react";
import { Icon, map } from "leaflet";
import { useOwnerCreatePropertyStore } from "@/stores/properties/create-properties-store";

const iconHome = new Icon({
  iconUrl: "/icons/map/home-icon.png",
  iconAnchor: null,
  popupAnchor: null,
  shadowUrl: null,
  shadowSize: null,
  shadowAnchor: null,
  iconSize: [32, 32],
});

export function OwnerOnboardingYourPropertyTransferStepTwo() {
  const { currentProperty, setCurrentProperty, setIsValidForNextStep } = useOwnerCreatePropertyStore();
  const mapRef = useRef<L.Map>(null);
  const [lookupResult, setLookupResult] = useState<Lookup>();

  useEffect(() => {
    function validateStep() {
      if (currentProperty.agency_address && currentProperty.agency_name) {
        setIsValidForNextStep(true);
      } else {
        setIsValidForNextStep(false);
      }
    }
    validateStep();
  }, [currentProperty.agency_address, currentProperty.agency_name]);

  function handleLookupResult(lookupResult: Lookup) {
    console.log("lookupResult", lookupResult);
    if (mapRef.current) {
      mapRef.current.flyTo([lookupResult.position.lat, lookupResult.position.lng], 16);
    }

    setLookupResult(lookupResult);
    setCurrentProperty({
      ...currentProperty,
      agency_address: lookupResult.address.label,
    });
  }

  return (
    <div className="mx-auto flex h-full w-full max-w-[1300px] flex-col items-center justify-start gap-5 px-5 pb-10 pt-5 text-blackDK sm:justify-center lg:gap-10 lg:py-10 lg:pb-0 2xl:px-0">
      <div className="space-y-5 text-center md:space-y-10">
        <h1 className="text-2xl font-semibold lg:text-5xl">Quel est le nom de l'agence ?</h1>
        <p className="mx-auto max-w-3xl space-y-4 text-base md:text-xl lg:text-2xl">
          Indiquez nous le nom de votre agence pour s'occuper du transfert de votre mandat.
        </p>
      </div>

      <div className="flex h-full w-full flex-col items-center gap-5 sm:h-[40vh] lg:flex-row lg:gap-10">
        {/* <Image src={TempMapPlaceholder} alt="Map - Onboarding owner" className="lg:w-[1500px]" /> */}
        <div className="h-full w-full">
          <MapContainer
            className="z-0 h-full w-full rounded-3xl"
            ref={(map) => {
              if (!map) return;
              mapRef.current = map;
            }}
            center={[48.85717, 2.3414]}
            zoom={13}
          >
            {lookupResult && (
              <Marker position={[lookupResult.position.lat, lookupResult.position.lng]} icon={iconHome} />
            )}

            <TileLayer
              attribution='<a href="https://jawg.io" title="Tiles Courtesy of Jawg Maps" target="_blank">&copy; <b>Jawg</b>Maps</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://tile.jawg.io/jawg-streets/{z}/{x}/{y}{r}.png?access-token=FDNXXSskGjmIB6w9d06uOPGOgZk0KytljnrMcrguxC0GTjmXbsmvlZFVqSJgD2fR"
            />
          </MapContainer>
        </div>

        <div className="flex w-full flex-col gap-5">
          <Input
            placeholder="Nom de l'agence"
            type="text"
            className="text-md cxl:text-2xl h-12 w-full rounded-[12px] border border-[#A8A8A8] p-5 font-light focus:border-[3px] focus:border-[#04A357] focus-visible:ring-[#04A357]/20 focus-visible:ring-offset-0 sm:h-16 md:text-lg lg:text-xl"
            autoFocus
            value={currentProperty.agency_name}
            onChange={(e) => setCurrentProperty({ ...currentProperty, agency_name: e.target.value })}
          />
          <GeoSearch
            className="h-16 w-full"
            inputClassName="w-full text-md cxl:text-2xl h-12 sm:h-16 w-full rounded-[12px] border border-[#A8A8A8] p-5 font-light focus:border-[3px] focus:border-[#04A357] focus-visible:ring-[#04A357]/20 focus-visible:ring-offset-0 md:text-lg lg:text-xl"
            placeholder="Saisissez l'adresse de l'agence"
            onLookupResult={handleLookupResult}
            direction="top"
          />

          {/* <Input
            placeholder="Adresse"
            type="text"
            className="text-md cxl:text-2xl h-16 w-full rounded-[12px] border-[1px] border-[#A8A8A8] p-5 font-light focus:border-[3px] focus:border-[#04A357] focus-visible:ring-[#04A357]/20 focus-visible:ring-offset-0 md:text-lg lg:text-xl"
          /> */}
        </div>
      </div>
    </div>
  );
}
