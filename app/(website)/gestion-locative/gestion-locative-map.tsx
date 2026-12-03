"use client";

import { useEffect, useRef } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import type L from "leaflet";

export default function GestionLocativeMap() {
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      mapRef.current?.invalidateSize();
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <MapContainer
      ref={(map) => {
        if (map) {
          mapRef.current = map;
        }
      }}
      doubleClickZoom={false}
      style={{
        height: "100%",
        width: "100%",
      }}
      center={[48.85717, 2.3414]}
      zoom={12}
      scrollWheelZoom={false}
      inertia={true}
      className="rounded-2xl"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png"
      />
    </MapContainer>
  );
}
