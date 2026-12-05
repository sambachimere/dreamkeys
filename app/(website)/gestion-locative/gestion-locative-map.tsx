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
    const container = containerRef.current;
    if (!container || mapRef.current) return;

    const map = new maplibregl.Map({
      container,
      style: MAP_STYLE_URL,
      center: [2.45, 47.0],
      zoom: 4.85,
      scrollZoom: false,
      attributionControl: { compact: true },
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");

    DEMO_CITIES.forEach((city) => {
      const wrapper = document.createElement("div");
      wrapper.style.display = "inline-flex";
      wrapper.style.alignItems = "center";
      wrapper.style.justifyContent = "center";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-label", `${city.name} — loyer observé ${city.rent}`);
      btn.className =
        "tabular-nums cursor-pointer rounded-full border border-stone-900/10 bg-white px-2.5 py-1 text-xs font-semibold text-darkBlueDK shadow-[0_2px_10px_rgba(15,23,42,0.16)] transition-[transform,background-color,color] duration-150 hover:scale-105 hover:bg-darkBlueDK hover:text-white";
      btn.innerHTML = `<span>${city.name}</span> <span style="color:#FA0751;font-weight:700;margin-left:3px;">${city.rent}</span>`;
      btn.addEventListener("click", () => {
        map.flyTo({ center: [city.lng, city.lat], zoom: 11.5, duration: 700 });
      });
      wrapper.appendChild(btn);
      new maplibregl.Marker({ element: wrapper, anchor: "center" }).setLngLat([city.lng, city.lat]).addTo(map);
    });

    const handleResize = () => {
      try {
        map.resize();
      } catch {
        // ignore if destroyed
      }
    };

    map.on("load", handleResize);
    map.on("style.load", handleResize);

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    window.addEventListener("resize", handleResize);

    mapRef.current = map;

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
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
    <div className="relative h-full w-full bg-[#EFECE7]">
      <div ref={containerRef} className="h-full w-full" />
    </div>
  );
}
