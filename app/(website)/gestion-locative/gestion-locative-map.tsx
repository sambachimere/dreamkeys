"use client";

import { useEffect, useRef } from "react";
import * as maplibregl from "maplibre-gl";
import { useAppartmentsMapStore } from "@/stores/appartements-map-store";

const MAP_STYLE_URL = "https://tiles.openfreemap.org/styles/bright";

const DEMO_CITIES = [
  { name: "Paris 11e", rent: "1\u00A0680\u00A0€", lng: 2.3709, lat: 48.8647 },
  { name: "Lyon 4e", rent: "1\u00A0320\u00A0€", lng: 4.8321, lat: 45.7746 },
  { name: "Bordeaux", rent: "1\u00A0290\u00A0€", lng: -0.5706, lat: 44.8535 },
  { name: "Nice", rent: "1\u00A0180\u00A0€", lng: 7.2725, lat: 43.6968 },
  { name: "Lille", rent: "1\u00A0150\u00A0€", lng: 3.0631, lat: 50.6406 },
  { name: "Nantes", rent: "740\u00A0€", lng: -1.5642, lat: 47.2063 },
];

export default function GestionLocativeMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const lookupPosition = useAppartmentsMapStore((state) => state.lookupPosition);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: MAP_STYLE_URL,
      center: [2.3522, 46.603354],
      zoom: 5.0,
      scrollZoom: false,
      attributionControl: { compact: true },
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");

    DEMO_CITIES.forEach((city) => {
      const el = document.createElement("div");
      el.className =
        "tabular-nums rounded-full border border-slate-900/10 bg-white/95 px-2.5 py-1 text-xs font-semibold text-darkBlueDK shadow-[0_2px_10px_rgba(15,23,42,0.16)] backdrop-blur-sm";
      el.innerHTML = `<span>${city.name}</span> <span style="color:#FF385D;font-weight:700;margin-left:3px;">${city.rent}</span>`;
      new maplibregl.Marker({ element: el, anchor: "center" }).setLngLat([city.lng, city.lat]).addTo(map);
    });

    map.on("load", () => {
      map.resize();
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !lookupPosition?.lat || !lookupPosition?.lng) return;

    const isDefault =
      Math.abs(lookupPosition.lat - 46.603354) < 0.01 && Math.abs(lookupPosition.lng - 2.3522) < 0.01;
    if (isDefault) return;

    map.flyTo({
      center: [lookupPosition.lng, lookupPosition.lat],
      zoom: 12,
      duration: 700,
    });
  }, [lookupPosition]);

  return (
    <div className="relative h-full min-h-[360px] w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-surface">
      <div ref={containerRef} className="h-full w-full" />
    </div>
  );
}
