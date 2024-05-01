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
    console.log("%cmont AppartmentMap", "color: green");

    return () => {
      mapRef.current = null;
      console.log("%cunmount AppartmentMap", "color: red");
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current) {
      return;
    }
    if (!defaultPosition) {
      // console.log("defaultPosition is null");
      return;
    }

    console.log("defaultPosition changed", defaultPosition);
    mapRef.current.flyTo([defaultPosition.lat, defaultPosition.lng], 13);
  }, [defaultPosition]);

  // * MAP INIT WITH EVENTS SETUP
  function _onMapInit() {
    console.log("_onMapInit", mapRef.current.getBounds());

    mapRef.current.on("zoomend", function () {
      console.log("ZOOM END");
    });

    mapRef.current.on("moveend", function () {
      console.log("moveend bounds", mapRef.current.getBounds());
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
        }}
        center={[48.85717, 2.3414]}
        zoom={13}
        doubleClickZoom={false}
        scrollWheelZoom={true}
        inertia={true}
      >
        {/* <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        /> */}
        <TileLayer
          attribution='<a href="https://jawg.io" title="Tiles Courtesy of Jawg Maps" target="_blank">&copy; <b>Jawg</b>Maps</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.jawg.io/jawg-streets/{z}/{x}/{y}{r}.png?access-token=FDNXXSskGjmIB6w9d06uOPGOgZk0KytljnrMcrguxC0GTjmXbsmvlZFVqSJgD2fR"
        />

        {properties?.map((property: Properties["Row"]) => {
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
