"use client";

import "leaflet/dist/leaflet.css";

import { GeoSearch } from "@/components/ui/custom/geo-search/geo-search";
import { MapContainer, Marker, TileLayer } from "react-leaflet";
import { MapPinIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Lookup } from "@/types/lib/HERE/lookup";
import { useOnboardingTenantStore } from "@/stores/onboarding/onboarding-tenant-store";
import { Icon } from "leaflet";

const iconHome = new Icon({
  iconUrl: "/icons/map/home-icon.png",
  iconAnchor: null,
  popupAnchor: null,
  shadowUrl: null,
  shadowSize: null,
  shadowAnchor: null,
  iconSize: [32, 32],
});

export type PreviousCityPageProps = {
  children?: React.ReactNode;
};
export function PreviousCityPage({ children }: PreviousCityPageProps) {
  const { currentTenantFile, setCurrentTenantFile, setIsValidForNextStep } = useOnboardingTenantStore();

  const mapRef = useRef<L.Map>(null);
  const [isMounted, setIsMounted] = useState(false);
  const [lookupResult, setLookupResult] = useState<Lookup>();

  useEffect(() => {
    if (!isMounted) {
      setIsMounted(true);
    }
  }, []);

  useEffect(() => {
    function validateStep() {
      if (currentTenantFile.previous_city) {
        setIsValidForNextStep(true);
      } else {
        setIsValidForNextStep(false);
      }
    }
    validateStep();
  }, [currentTenantFile.previous_city]);

  function handleSelectedAdress(lookupResult: Lookup) {
    console.log("lookupResult", lookupResult);
    mapRef.current.flyTo([lookupResult.position.lat, lookupResult.position.lng], 16);

    setLookupResult(lookupResult);
    setCurrentTenantFile({
      ...currentTenantFile,
      previous_city: lookupResult.address.label,
    });
    // setIsValidForNextStep(true);
  }

  if (!isMounted) {
    return (
      <div>
        <h1>Loading...</h1>
      </div>
    );
  }

  return (
    <div className="mx-auto flex h-full w-full max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 text-blackDK lg:gap-10 lg:py-10 2xl:px-0">
      <div className="space-y-5 text-center md:space-y-10">
        <h1 className="text-4xl font-semibold lg:text-5xl">
          Quelle est la ville de votre <br className="hidden sm:block" />
          <span className="text-pinkDK">précédent</span> logement ?
        </h1>
      </div>

      <div className="map-container relative h-full w-full rounded-3xl sm:aspect-video sm:w-[80%]">
        <div className="map-controls-container absolute left-1/2 top-3 z-10 flex w-full -translate-x-1/2 items-center justify-end px-4 sm:justify-center">
          <div className="relative w-[80%] sm:w-1/2">
            <MapPinIcon className="absolute left-2 top-1/2 z-30 w-8 -translate-y-1/2 text-darkBlueDK" />
            <GeoSearch
              inputClassName="py-5 pl-10 border text-xs sm:text-base"
              placeholder={currentTenantFile.previous_city || "Saisissez l'adresse de votre logement"}
              onLookupResult={handleSelectedAdress}
            />
          </div>
        </div>
        <MapContainer
          className="z-0 h-full w-full rounded-3xl"
          ref={(map) => {
            if (!map) return;
            mapRef.current = map;
          }}
          center={[48.85717, 2.3414]}
          zoom={12}
        >
          {lookupResult && <Marker position={[lookupResult.position.lat, lookupResult.position.lng]} icon={iconHome} />}

          <TileLayer
            attribution='<a href="https://jawg.io" title="Tiles Courtesy of Jawg Maps" target="_blank">&copy; <b>Jawg</b>Maps</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://tile.jawg.io/jawg-streets/{z}/{x}/{y}{r}.png?access-token=FDNXXSskGjmIB6w9d06uOPGOgZk0KytljnrMcrguxC0GTjmXbsmvlZFVqSJgD2fR"
          />
        </MapContainer>
      </div>
    </div>
  );
}
