"use client";

import { useEffect, useRef } from "react";
import * as maplibregl from "maplibre-gl";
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
  onMoveEnd?: (bounds: any) => void;
};

export function AppartmentMap({ properties = [], defaultPosition, onMoveEnd }: AppartmentMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const activePopupRef = useRef<maplibregl.Popup | null>(null);
  const markersSignatureRef = useRef<string>("");
  const isProgrammaticFlyRef = useRef<boolean>(false);
  const onMoveEndRef = useRef(onMoveEnd);

  onMoveEndRef.current = onMoveEnd;

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: MAP_STYLE_URL,
      center: [2.3522, 46.603354],
      zoom: 5.3,
      attributionControl: { compact: true },
    });

    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");

    map.on("load", () => {
      map.resize();
    });

    map.on("moveend", (event: any) => {
      // Only refetch bounds after explicit user pan/zoom or address search flyTo — never on popup auto-pan
      if (event?.originalEvent || isProgrammaticFlyRef.current) {
        isProgrammaticFlyRef.current = false;
        onMoveEndRef.current?.(map.getBounds());
      }
    });

    mapRef.current = map;

    const handleResize = () => map.resize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      markersRef.current.forEach((m) => m.remove());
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
      zoom: 12.5,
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
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    validProperties.forEach((property) => {
      const lat = property.geo_coords["lat"] as number;
      const lng = property.geo_coords["lng"] as number;
      const priceLabel = formatCurrency(property.rent);

      const pill = document.createElement("button");
      pill.type = "button";
      pill.setAttribute("aria-label", `${property.webpage_title || property.address} — ${priceLabel} par mois`);
      pill.className =
        "tabular-nums cursor-pointer rounded-full border border-slate-900/10 bg-white px-3 py-1.5 text-xs font-bold text-slate-900 shadow-[0_2px_8px_rgba(15,23,42,0.18)] transition-[transform,background-color,color] duration-150 hover:z-20 hover:scale-105 hover:bg-darkBlueDK hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pinkDK";
      pill.textContent = priceLabel;

      const photoUrl = escapeHtml(getFirstPropertyPhotoUrl(property.property_photos));
      const title = escapeHtml(property.webpage_title || property.address);
      const address = escapeHtml(property.address);
      const specs = escapeHtml(
        `${formatRoomShort(property.number_of_rooms)} · ${formatSurface(property.surface)} · ${formatFurnished(property.furnished)}`,
      );
      const slug = encodeURIComponent(property.webpage_slug || "");

      const popupHtml = `
        <a href="/appartements/${slug}" style="display:block;width:248px;text-decoration:none;color:inherit;background:#fff;">
          <div style="position:relative;height:132px;width:100%;overflow:hidden;background:#f1f5f9;">
            <img src="${photoUrl}" alt="${title}" style="width:100%;height:100%;object-fit:cover;display:block;" />
          </div>
          <div style="padding:12px;">
            <div style="font-size:11px;font-weight:600;color:#64748b;margin-bottom:4px;">${specs}</div>
            <div style="font-size:13px;font-weight:700;color:#172D45;line-height:1.3;margin-bottom:4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${title}</div>
            <div style="font-size:11px;color:#64748b;margin-bottom:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${address}</div>
            <div style="display:flex;align-items:center;justify-content:space-between;border-top:1px solid #f1f5f9;padding-top:8px;">
              <span style="font-size:14px;font-weight:700;color:#FA0751;font-variant-numeric:tabular-nums;">${escapeHtml(priceLabel)} / mois</span>
              <span style="font-size:12px;font-weight:600;color:#172D45;">Voir →</span>
            </div>
          </div>
        </a>
      `;

      const popup = new maplibregl.Popup({
        offset: 18,
        maxWidth: "260px",
        closeOnClick: true,
        focusAfterOpen: false,
      }).setHTML(popupHtml);

      popup.on("open", () => {
        if (activePopupRef.current && activePopupRef.current !== popup) {
          activePopupRef.current.remove();
        }
        activePopupRef.current = popup;
      });

      const marker = new maplibregl.Marker({ element: pill, anchor: "center" })
        .setLngLat([lng, lat])
        .setPopup(popup)
        .addTo(map);
      markersRef.current.push(marker);
    });
  }, [properties]);

  return (
    <div className="relative h-full w-full bg-slate-100">
      <div ref={containerRef} className="h-full w-full" />
    </div>
  );
}

export default AppartmentMap;
