"use client";

import { useEffect, useRef, useState } from "react";
import * as maplibregl from "maplibre-gl";
import { RotateCcw } from "lucide-react";

import { Properties } from "@/services/client/properties-service";
import { Position } from "@/types/lib/HERE/lookup";
import {
  formatCurrency,
  formatFurnished,
  formatRoomShort,
  formatSurface,
  getFirstPropertyPhotoUrl,
} from "@/lib/formatters";

const MAP_STYLE_URL = "https://tiles.openfreemap.org/styles/bright";
const FRANCE_CENTER: [number, number] = [2.45, 47.0];
const FRANCE_ZOOM = 4.85;

function escapeHtml(text?: string | null): string {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export type AppartmentMapProps = {
  children?: React.ReactNode;
  properties?: Properties["Row"][];
  defaultPosition?: Position;
  hoveredPropertyId?: number | null;
  onMoveEnd?: (bounds: any) => void;
};

export function AppartmentMap({
  properties = [],
  defaultPosition,
  hoveredPropertyId,
  onMoveEnd,
}: AppartmentMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<Array<{ id: number; marker: maplibregl.Marker; pill: HTMLButtonElement }>>([]);
  const activePopupRef = useRef<maplibregl.Popup | null>(null);
  const markersSignatureRef = useRef<string>("");
  const isProgrammaticFlyRef = useRef<boolean>(false);
  const onMoveEndRef = useRef(onMoveEnd);
  const [isZoomedIn, setIsZoomedIn] = useState(false);

  onMoveEndRef.current = onMoveEnd;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || mapRef.current) return;

    const map = new maplibregl.Map({
      container,
      style: MAP_STYLE_URL,
      center: FRANCE_CENTER,
      zoom: FRANCE_ZOOM,
      attributionControl: { compact: true },
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");

    const handleResize = () => {
      try {
        map.resize();
      } catch {
        // ignore if destroyed
      }
    };

    map.on("load", handleResize);
    map.on("style.load", handleResize);

    map.on("moveend", (event: any) => {
      setIsZoomedIn(map.getZoom() > 6.2);
      if (event?.originalEvent || isProgrammaticFlyRef.current) {
        isProgrammaticFlyRef.current = false;
        onMoveEndRef.current?.(map.getBounds());
      }
    });

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    window.addEventListener("resize", handleResize);

    mapRef.current = map;

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
      markersRef.current.forEach((m) => m.marker.remove());
      markersRef.current = [];
      markersSignatureRef.current = "";
      activePopupRef.current?.remove();
      activePopupRef.current = null;
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !defaultPosition?.lat || !defaultPosition?.lng) return;

    const isFranceOverview =
      Math.abs(defaultPosition.lat - 46.603354) < 0.01 && Math.abs(defaultPosition.lng - 2.3522) < 0.01;

    if (isFranceOverview) return;

    isProgrammaticFlyRef.current = true;
    map.flyTo({
      center: [defaultPosition.lng, defaultPosition.lat],
      zoom: 12.2,
      duration: 700,
    });
  }, [defaultPosition]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const validProperties = (properties || []).filter(
      (p) => typeof p.geo_coords?.["lat"] === "number" && typeof p.geo_coords?.["lng"] === "number",
    );

    const nextSignature = validProperties.map((p) => `${p.property_id}:${p.rent}:${p.webpage_slug}`).join("|");
    if (nextSignature === markersSignatureRef.current && markersRef.current.length > 0) {
      return;
    }

    markersSignatureRef.current = nextSignature;
    markersRef.current.forEach((m) => m.marker.remove());
    markersRef.current = [];

    validProperties.forEach((property) => {
      const lat = property.geo_coords["lat"] as number;
      const lng = property.geo_coords["lng"] as number;
      const priceLabel = formatCurrency(property.rent);

      const wrapper = document.createElement("div");
      wrapper.style.display = "inline-flex";
      wrapper.style.alignItems = "center";
      wrapper.style.justifyContent = "center";

      const pill = document.createElement("button");
      pill.type = "button";
      pill.setAttribute("aria-label", `${property.webpage_title || property.address} — ${priceLabel} par mois`);
      pill.className =
        "tabular-nums cursor-pointer rounded-full border border-stone-900/10 bg-white px-3 py-1.5 text-xs font-bold text-darkBlueDK shadow-[0_2px_10px_rgba(15,23,42,0.18)] transition-[transform,background-color,color] duration-150 hover:scale-105 hover:bg-darkBlueDK hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pinkDK";
      pill.textContent = priceLabel;
      wrapper.appendChild(pill);

      const photoUrl = escapeHtml(getFirstPropertyPhotoUrl(property.property_photos));
      const title = escapeHtml(property.webpage_title || property.address);
      const address = escapeHtml(property.address);
      const specs = escapeHtml(
        `${formatRoomShort(property.number_of_rooms)} · ${formatSurface(property.surface)} · ${
          property.is_rented ? "Loué" : formatFurnished(property.furnished)
        }`,
      );
      const slug = encodeURIComponent(property.webpage_slug || "");

      const popupHtml = `
        <a href="/appartements/${slug}" style="display:block;width:256px;text-decoration:none;color:inherit;background:#fff;border-radius:14px;overflow:hidden;">
          <div style="position:relative;height:142px;width:100%;overflow:hidden;background:#f5f3ef;">
            <img src="${photoUrl}" alt="${title}" style="width:100%;height:100%;object-fit:cover;display:block;" />
          </div>
          <div style="padding:12px 14px;">
            <div style="font-size:11px;font-weight:600;color:#64748b;margin-bottom:4px;">${specs}</div>
            <div style="font-size:13px;font-weight:700;color:#172D45;line-height:1.3;margin-bottom:3px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${title}</div>
            <div style="font-size:11px;color:#64748b;margin-bottom:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${address}</div>
            <div style="display:flex;align-items:center;justify-content:space-between;border-top:1px solid #f1f0ec;padding-top:8px;">
              <span style="font-size:14px;font-weight:700;color:#172D45;font-variant-numeric:tabular-nums;">${escapeHtml(priceLabel)} <span style="font-size:11px;font-weight:400;color:#64748b;">/ mois</span></span>
              <span style="font-size:12px;font-weight:600;color:#FA0751;">Découvrir</span>
            </div>
          </div>
        </a>
      `;

      const popup = new maplibregl.Popup({
        offset: 18,
        maxWidth: "264px",
        closeOnClick: true,
        focusAfterOpen: false,
      }).setHTML(popupHtml);

      popup.on("open", () => {
        if (activePopupRef.current && activePopupRef.current !== popup) {
          activePopupRef.current.remove();
        }
        activePopupRef.current = popup;
      });

      const marker = new maplibregl.Marker({ element: wrapper, anchor: "center" })
        .setLngLat([lng, lat])
        .setPopup(popup)
        .addTo(map);
      markersRef.current.push({ id: property.property_id, marker, pill });
    });
  }, [properties]);

  // Synchronize hover highlight between listing cards and map pills (never touch MapLibre's root element transform)
  useEffect(() => {
    markersRef.current.forEach(({ id, pill, marker }) => {
      const isHovered = hoveredPropertyId === id;
      pill.style.backgroundColor = isHovered ? "#172D45" : "";
      pill.style.color = isHovered ? "#ffffff" : "";
      pill.style.transform = isHovered ? "scale(1.1)" : "";
      const wrapper = marker.getElement();
      if (wrapper) {
        wrapper.style.zIndex = isHovered ? "30" : "";
      }
    });
  }, [hoveredPropertyId]);

  function handleResetFranceView() {
    const map = mapRef.current;
    if (!map) return;
    isProgrammaticFlyRef.current = true;
    map.flyTo({ center: FRANCE_CENTER, zoom: FRANCE_ZOOM, duration: 700 });
  }

  return (
    <div className="relative h-full w-full bg-[#EFECE7]">
      <div ref={containerRef} className="h-full w-full" />
      {isZoomedIn ? (
        <button
          type="button"
          onClick={handleResetFranceView}
          className="absolute left-4 top-4 z-10 inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white/95 px-3.5 py-2 text-xs font-semibold text-darkBlueDK shadow-elevated backdrop-blur-sm transition-colors hover:bg-darkBlueDK hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Vue France</span>
        </button>
      ) : null}
    </div>
  );
}

export default AppartmentMap;
