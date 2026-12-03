"use client";

import { memo, useEffect, useRef } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import type L from "leaflet";

import { Properties } from "@/services/supabase/properties/properties-service";
import { PropertyGeoCoords } from "@/types/database/Properties/PropertyGeoCoords";
import { CustomMarker } from "@/components/ui/custom/map/custom-marker";

export type PropertyMapLocationProps = {
  property: Properties["Row"];
  onBoundsLoaded?: (bounds: L.LatLngBounds) => void;
};

export const PropertyMapLocation = memo(({ property, onBoundsLoaded }: PropertyMapLocationProps) => {
  const propertyGeoCoords = property?.geo_coords as PropertyGeoCoords | null;
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      mapRef.current?.invalidateSize();
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  if (!propertyGeoCoords?.lat || !propertyGeoCoords?.lng) {
    return null;
  }

  return (
    <div className="leaftlet-container aspect-square h-full w-full overflow-hidden rounded-xl md:aspect-video">
      <MapContainer
        className="z-0 h-full w-full"
        ref={(map) => {
          if (!map) return;
          mapRef.current = map;
          onBoundsLoaded?.(map.getBounds());
        }}
        center={[propertyGeoCoords.lat, propertyGeoCoords.lng]}
        zoom={14}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png"
        />
        <CustomMarker
          position={[propertyGeoCoords.lat, propertyGeoCoords.lng]}
          showDetails={true}
          property={property}
        />
      </MapContainer>
    </div>
  );
});

PropertyMapLocation.displayName = "PropertyMapLocation";

export default PropertyMapLocation;
