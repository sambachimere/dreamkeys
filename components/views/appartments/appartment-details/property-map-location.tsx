"use client";

import { memo, useEffect, useRef } from "react";
import * as maplibregl from "maplibre-gl";

import { Properties } from "@/services/supabase/properties/properties-service";
import { PropertyGeoCoords } from "@/types/database/Properties/PropertyGeoCoords";
import { formatCurrency } from "@/lib/formatters";

const MAP_STYLE_URL = "https://tiles.openfreemap.org/styles/bright";

export type PropertyMapLocationProps = {
  property: Properties["Row"];
  onBoundsLoaded?: (bounds: any) => void;
};

export const PropertyMapLocation = memo(({ property, onBoundsLoaded }: PropertyMapLocationProps) => {
  const propertyGeoCoords = property?.geo_coords as PropertyGeoCoords | null;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const onBoundsLoadedRef = useRef(onBoundsLoaded);

  onBoundsLoadedRef.current = onBoundsLoaded;

  useEffect(() => {
    if (!containerRef.current || !propertyGeoCoords?.lat || !propertyGeoCoords?.lng) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: MAP_STYLE_URL,
      center: [propertyGeoCoords.lng, propertyGeoCoords.lat],
      zoom: 14.5,
      scrollZoom: false,
      attributionControl: { compact: true },
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");

    const markerEl = document.createElement("div");
    markerEl.className = "flex flex-col items-center";
    markerEl.innerHTML = `
      <div style="display:flex;align-items:center;gap:6px;background:#172D45;color:#fff;padding:7px 13px;border-radius:9999px;font-size:13px;font-weight:700;font-variant-numeric:tabular-nums;box-shadow:0 6px 20px rgba(23,45,69,0.32);border:2px solid #fff;">
        <span style="width:8px;height:8px;border-radius:9999px;background:#FF385D;display:inline-block;"></span>
        <span>${formatCurrency(property.rent)} / mois</span>
      </div>
      <div style="width:10px;height:10px;background:#172D45;transform:rotate(45deg);margin-top:-6px;border-right:2px solid #fff;border-bottom:2px solid #fff;"></div>
    `;

    new maplibregl.Marker({ element: markerEl, anchor: "bottom" })
      .setLngLat([propertyGeoCoords.lng, propertyGeoCoords.lat])
      .addTo(map);

    map.on("load", () => {
      map.resize();
      onBoundsLoadedRef.current?.(map.getBounds());
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [propertyGeoCoords?.lat, propertyGeoCoords?.lng, property.rent]);

  if (!propertyGeoCoords?.lat || !propertyGeoCoords?.lng) {
    return null;
  }

  return (
    <div className="relative aspect-square h-full w-full overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 shadow-surface md:aspect-video">
      <div ref={containerRef} className="h-full w-full" />
    </div>
  );
});

PropertyMapLocation.displayName = "PropertyMapLocation";

export default PropertyMapLocation;
