'use client';

import { cn } from '@/lib/utils';
import { useEffect, useRef, useState } from 'react';
import { MapContainer, Marker, TileLayer } from 'react-leaflet';

import 'leaflet/dist/leaflet.css';
import { GeoSearch } from '@/components/ui/custom/geo-search/geo-search';
import { Lookup, LookupResultType } from '@/types/lib/HERE/lookup';
import { useOnboardingOwnerStore } from '@/stores/onboarding/onboarding-owner-store';
import { PropertyGeoCoords } from '@/types/database/Properties/PropertyGeoCoords';
import { TSXMarker } from '@/components/ui/custom/map/tsx-marker';
import { Icon } from 'leaflet';
import { MapPinIcon } from 'lucide-react';

const iconHome = new Icon({
  iconUrl: '/icons/map/home-icon.png',
  iconAnchor: null,
  popupAnchor: null,
  shadowUrl: null,
  shadowSize: null,
  shadowAnchor: null,
  iconSize: [32, 32],
});

export type Step1Props = {};
export function Step1({}: Step1Props) {
  const { currentProperty, setCurrentProperty, setIsValidForNextStep } = useOnboardingOwnerStore();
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
      if (currentProperty.address && currentProperty.geo_coords) {
        setIsValidForNextStep(true);
      } else {
        setIsValidForNextStep(false);
      }
    }
    validateStep();
  }, [currentProperty.address, currentProperty.geo_coords]);

  function handleSelectedAdress(lookupResult: Lookup) {
    console.log('lookupResult', lookupResult);
    const geoCoords: PropertyGeoCoords = {
      lat: lookupResult.position.lat,
      lng: lookupResult.position.lng,
    };

    mapRef.current.flyTo([geoCoords.lat, geoCoords.lng], 16);

    setLookupResult(lookupResult);
    setCurrentProperty({
      ...currentProperty,
      address: lookupResult.address.label,
      geo_coords: geoCoords,
    });
    setIsValidForNextStep(true);
  }

  if (!isMounted) {
    return (
      <div>
        <h1>Loading...</h1>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'flex h-full max-h-full w-full max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 text-blackDK',
        'lg:gap-10 lg:py-10 2xl:px-0',
      )}
    >
      <div className="mb-3 text-left">
        <h1 className="mb-2 text-2xl font-semibold lg:mb-10 lg:text-5xl">Où est situé votre logement ?</h1>
        <p className="mx-auto mb-2 max-w-3xl text-sm lg:mb-10 md:text-xl lg:text-2xl">
          Votre adresse exacte est uniquement communiquée aux locataire une fois leur mandat signé.
        </p>
        <p className="mt-2 text-sm font-semibold md:text-base">
          Votre logement est situé au : <span className="font-bold text-pinkDK">{currentProperty.address}</span>
        </p>
      </div>

      <div className="map-container relative h-full w-full rounded-3xl sm:aspect-video sm:w-[70%]">
        <div className="map-controls-container absolute left-1/2 top-3 z-10 flex w-full -translate-x-1/2 items-center justify-end px-4 sm:justify-center">
          <div className="relative w-[80%] sm:w-1/2">
            <MapPinIcon className="absolute left-2 top-1/2 z-30 w-8 -translate-y-1/2 text-darkBlueDK" />
            <GeoSearch
              inputClassName="py-5 pl-10 border text-xs sm:text-base"
              placeholder="Saisissez l'adresse de votre logement"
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
