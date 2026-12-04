import { SUPABASE_PUBLIC_STORAGE_URL } from "@/lib/supabase";
import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";

const FURNISHED_LABELS: Record<string, string> = {
  FURNISHED: "Meublé",
  NOT_FURNISHED: "Non meublé",
  PARTIALLY_FURNISHED: "Semi-meublé",
  UNKNOWN: "Non précisé",
};

const AVAILABILITY_LABELS: Record<string, string> = {
  NOW: "Disponible immédiatement",
  LESS_THAN_A_MONTH: "Disponible sous un mois",
  IN_THREE_MONTHS: "Disponible sous 3\u00A0mois",
  LATER: "Disponibilité ultérieure",
};

export function formatFurnished(value?: string | null): string {
  if (!value) return "Non meublé";
  return FURNISHED_LABELS[value.toUpperCase()] || value;
}

export function formatRoomShort(rooms?: string | number | null): string {
  if (!rooms) return "Appartement";
  const str = String(rooms).trim();
  if (str === "1" || str.toLowerCase() === "studio") return "Studio";
  return `T${str}`;
}

export function formatRoomLong(rooms?: string | number | null): string {
  if (!rooms) return "Appartement";
  const str = String(rooms).trim();
  if (str === "1" || str.toLowerCase() === "studio") return "Studio";
  return `${str}\u00A0pièces`;
}

export function formatAvailability(availability?: string | null): string {
  if (!availability) return "Disponibilité sur demande";
  return AVAILABILITY_LABELS[availability.toUpperCase()] || `Disponibilité : ${availability.toLowerCase()}`;
}

export function formatFrenchNumber(amount?: number | null): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) return "N/A";
  const rounded = Math.round(amount);
  const sign = rounded < 0 ? "−" : "";
  const digits = Math.abs(rounded).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  return `${sign}${digits}`;
}

export function formatCurrency(amount?: number | null): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) return "N/A";
  return `${formatFrenchNumber(amount)}\u00A0€`;
}

export function formatSurface(surface?: number | null): string {
  if (surface === null || surface === undefined || Number.isNaN(surface)) return "N/A";
  return `${formatFrenchNumber(surface)}\u00A0m²`;
}

export function getFirstPropertyPhotoUrl(
  propertyPhotos?: unknown,
  fallback = "/images/propriety-creation-in-progress.webp",
): string {
  const photos = Array.isArray(propertyPhotos) ? (propertyPhotos as PropertyMedia[]) : [];
  const firstPath = photos[0]?.image_filepath;
  if (!firstPath) return fallback;
  if (firstPath.startsWith("http://") || firstPath.startsWith("https://") || firstPath.startsWith("/")) {
    return firstPath;
  }
  return `${SUPABASE_PUBLIC_STORAGE_URL}/properties/${firstPath}`;
}
