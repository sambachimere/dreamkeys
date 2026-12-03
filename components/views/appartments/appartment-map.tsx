import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import L from "leaflet";
import { Properties } from "@/services/client/properties-service";
import { Position } from "@/types/lib/HERE/lookup";
import { Loader } from "@/components/ui/custom/loader/loader";
import { CustomMarker } from "@/components/ui/custom/map/custom-marker";

export type AppartmentMapProps = {
  children?: React.ReactNode;
  properties?: Properties["Row"][];
  defaultPosition?: Position;
  onMoveEnd?: (bounds: L.LatLngBounds) => void;
};

export function AppartmentMap({ children, properties, defaultPosition, onMoveEnd }: AppartmentMapProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [showMarkerId, setShowMarkerId] = useState(null);
  const mapRef = useRef<L.Map>(null);

  useEffect(() => {
    setIsMounted(true);
    return () => {
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current || !defaultPosition) {
      return;
    }

    const isFranceOverview = Math.abs(defaultPosition.lat - 46.603354) < 0.01 && Math.abs(defaultPosition.lng - 2.3522) < 0.01;
    mapRef.current.flyTo([defaultPosition.lat, defaultPosition.lng], isFranceOverview ? 6 : 13);
  }, [defaultPosition]);

  // * MAP INIT WITH EVENTS SETUP
  function _onMapInit() {
    setTimeout(() => {
      mapRef.current?.invalidateSize();
    }, 150);

    mapRef.current.on("moveend", function () {
      const bounds = mapRef.current.getBounds();
      onMoveEnd?.(bounds);
    });
    mapRef.current.on("click", function () {
      setShowMarkerId(null);
    });
  }

  function handleMarkerClick(e: L.LeafletMouseEvent, property: Properties["Row"]) {
    setShowMarkerId(property.property_id === showMarkerId ? null : property.property_id);
  }

  // RENDERING IF-GUARDS
  if (!isMounted) {
    return <Loader />;
  }

  return (
    <div className="h-full w-full">
      <MapContainer
        ref={(map) => {
          if (!map || mapRef.current) return;
          mapRef.current = map;
          _onMapInit();
        }}
        style={{
          height: "100%",
          width: "100%",
        }}
        center={[46.603354, 2.3522]}
        zoom={6}
        doubleClickZoom={false}
        scrollWheelZoom={true}
        inertia={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png"
        />

        {properties
          ?.filter((property) => property.geo_coords?.["lat"] && property.geo_coords?.["lng"])
          .map((property: Properties["Row"]) => {
            return (
              <CustomMarker
                key={property.property_id}
                position={[property.geo_coords?.["lat"], property.geo_coords?.["lng"]]}
                showDetails={property.property_id === showMarkerId}
                property={property}
                onClick={(e) => handleMarkerClick(e, property)}
              />
            );
          })}
      </MapContainer>
    </div>
  );
}
export default AppartmentMap;
