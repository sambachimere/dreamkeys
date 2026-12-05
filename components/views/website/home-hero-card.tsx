"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Search } from "lucide-react";

import { useAppartmentsMapStore } from "@/stores/appartements-map-store";
import { Lookup } from "@/types/lib/HERE/lookup";
import { GeoSearch } from "@/components/ui/custom/geo-search/geo-search";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import useQueryParams from "@/hooks/useQueryParams";
import { cn } from "@/lib/utils";

type HeroMode = "tenant" | "owner";

const ROOM_OPTIONS = [
  { value: "1", label: "Studio" },
  { value: "2", label: "T2" },
  { value: "3", label: "T3" },
  { value: "4", label: "T4+" },
];

export function HomeHeroCard() {
  const { queryParamsObject, queryParamsString, updateQueryParams } = useQueryParams();
  const { filters, setLookupResult, setLookupPosition, setFilters } = useAppartmentsMapStore();

  const [mode, setMode] = useState<HeroMode>("tenant");
  const [budgetRaw, setBudgetRaw] = useState(queryParamsObject["rentMax"] || "");
  const [surfaceRaw, setSurfaceRaw] = useState(queryParamsObject["surfaceMin"] || "");
  const [ownerCity, setOwnerCity] = useState("");
  const [ownerRooms, setOwnerRooms] = useState("2");

  useEffect(() => {
    const rentMax = queryParamsObject["rentMax"];
    const surfaceMin = queryParamsObject["surfaceMin"];

    setFilters({
      ...filters,
      rent: {
        min: rentMax ? 0 : null,
        max: Number(rentMax) || null,
      },
      surface: {
        min: Number(surfaceMin) || null,
        max: null,
      },
    });
  }, [queryParamsObject]);

  function handleLookupResult(lookupResult: Lookup) {
    if (!lookupResult?.position) return;

    const { lat, lng } = lookupResult.position;

    setLookupResult(lookupResult);
    setLookupPosition({ lat, lng });
    updateQueryParams({ locationQuery: lookupResult.title });
  }

  function handleTenantLocationText(text: string) {
    const trimmed = text.trim();
    updateQueryParams({ locationQuery: trimmed || null });
  }

  function handleBudgetChange(raw: string) {
    const digits = raw.replace(/[^\d]/g, "");
    setBudgetRaw(digits);
    const value = Number(digits);
    if (!digits || Number.isNaN(value) || value <= 0) {
      setFilters({ ...filters, rent: { min: null, max: null } });
      updateQueryParams({ rentMax: null });
      return;
    }
    setFilters({ ...filters, rent: { min: 0, max: value } });
    updateQueryParams({ rentMax: String(value) });
  }

  function handleSurfaceChange(raw: string) {
    const digits = raw.replace(/[^\d]/g, "");
    setSurfaceRaw(digits);
    const value = Number(digits);
    if (!digits || Number.isNaN(value) || value <= 0) {
      setFilters({ ...filters, surface: { min: null, max: null } });
      updateQueryParams({ surfaceMin: null });
      return;
    }
    setFilters({ ...filters, surface: { min: value, max: null } });
    updateQueryParams({ surfaceMin: String(value) });
  }

  const searchHref = queryParamsString ? `/appartements?${queryParamsString}` : "/appartements";

  const ownerParams = new URLSearchParams();
  if (ownerCity.trim()) ownerParams.set("location", ownerCity.trim());
  if (ownerRooms) ownerParams.set("rooms", ownerRooms);
  const ownerHref = ownerParams.toString() ? `/gestion-locative?${ownerParams.toString()}` : "/gestion-locative";

  return (
    <div className="mx-auto flex w-full max-w-[860px] flex-col items-center gap-3.5">
      {/* Floating segmented mode toggle — short labels prevent mobile clipping */}
      <div
        role="tablist"
        aria-label="Choisir votre recherche"
        className="inline-flex rounded-full border border-white/20 bg-darkBlueDK/55 p-1 backdrop-blur-md"
      >
        <button
          type="button"
          role="tab"
          aria-selected={mode === "tenant"}
          onClick={() => setMode("tenant")}
          className={cn(
            "rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-5 sm:text-sm",
            mode === "tenant" ? "bg-white text-darkBlueDK shadow-sm" : "text-stone-200 hover:text-white",
          )}
        >
          Louer un bien
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "owner"}
          onClick={() => setMode("owner")}
          className={cn(
            "rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-5 sm:text-sm",
            mode === "owner" ? "bg-white text-darkBlueDK shadow-sm" : "text-stone-200 hover:text-white",
          )}
        >
          Confier mon bien
        </button>
      </div>

      {/* Unified architectural single-row search pill (identical desktop height in both modes = 0px CLS) */}
      <div
        role="tabpanel"
        className="w-full rounded-3xl border border-white/70 bg-white p-2.5 shadow-elevated md:h-[76px] md:rounded-full md:p-2 md:pl-6"
      >
        {mode === "tenant" ? (
          <div className="flex h-full flex-col gap-2 md:flex-row md:items-center md:gap-0">
            <div className="flex min-w-0 flex-[1.55] flex-col justify-center rounded-2xl px-3 py-2 transition-colors focus-within:bg-[#F7F5F2]/80 md:rounded-full md:px-3 md:py-1">
              <Label
                htmlFor="hero-location"
                className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500"
              >
                Destination
              </Label>
              <div className="relative mt-0.5 flex items-center">
                <MapPin className="mr-1.5 h-3.5 w-3.5 shrink-0 text-pinkDK" aria-hidden="true" />
                <GeoSearch
                  id="hero-location"
                  defaultValue={queryParamsObject["locationQuery"]}
                  className="w-full"
                  inputClassName="h-6 border-0 bg-transparent px-0 py-0 text-base md:text-sm font-medium text-darkBlueDK placeholder:font-normal placeholder:text-slate-400 focus-visible:ring-0 shadow-none rounded-none"
                  placeholder="Paris, Lyon, Bordeaux, Lille…"
                  onLookupResult={handleLookupResult}
                  onTextChange={handleTenantLocationText}
                />
              </div>
            </div>

            <div className="hidden h-8 w-px shrink-0 bg-stone-200 md:block" aria-hidden="true" />

            <div className="grid grid-cols-2 gap-2 md:flex md:flex-[1.2] md:items-center md:gap-0">
              <div className="flex flex-1 flex-col justify-center rounded-2xl border border-stone-200/70 px-3 py-2 transition-colors focus-within:bg-[#F7F5F2]/80 md:rounded-full md:border-0 md:px-4 md:py-1">
                <Label
                  htmlFor="hero-budget"
                  className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500"
                >
                  Budget max
                </Label>
                <div className="mt-0.5 flex items-baseline gap-1">
                  <input
                    id="hero-budget"
                    type="text"
                    inputMode="numeric"
                    value={budgetRaw}
                    onChange={(e) => handleBudgetChange(e.target.value)}
                    placeholder="Ex. 1 800"
                    className="h-6 w-full min-w-0 border-0 bg-transparent p-0 text-base font-medium tabular-nums text-darkBlueDK shadow-none placeholder:font-normal placeholder:text-slate-400 focus:outline-none focus:ring-0 md:text-sm"
                  />
                  <span className="shrink-0 text-xs font-medium text-slate-400">€</span>
                </div>
              </div>

              <div className="hidden h-8 w-px shrink-0 bg-stone-200 md:block" aria-hidden="true" />

              <div className="flex flex-1 flex-col justify-center rounded-2xl border border-stone-200/70 px-3 py-2 transition-colors focus-within:bg-[#F7F5F2]/80 md:rounded-full md:border-0 md:px-4 md:py-1">
                <Label
                  htmlFor="hero-surface"
                  className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500"
                >
                  Surface min
                </Label>
                <div className="mt-0.5 flex items-baseline gap-1">
                  <input
                    id="hero-surface"
                    type="text"
                    inputMode="numeric"
                    value={surfaceRaw}
                    onChange={(e) => handleSurfaceChange(e.target.value)}
                    placeholder="Ex. 35"
                    className="h-6 w-full min-w-0 border-0 bg-transparent p-0 text-base font-medium tabular-nums text-darkBlueDK shadow-none placeholder:font-normal placeholder:text-slate-400 focus:outline-none focus:ring-0 md:text-sm"
                  />
                  <span className="shrink-0 text-xs font-medium text-slate-400">m²</span>
                </div>
              </div>
            </div>

            <Button
              asChild
              className="h-12 w-full shrink-0 rounded-full bg-pinkDK px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-pinkDK/90 md:ml-2 md:h-[58px] md:w-auto md:px-7"
            >
              <Link href={searchHref} className="inline-flex items-center justify-center gap-2">
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Rechercher</span>
              </Link>
            </Button>
          </div>
        ) : (
          <div className="flex h-full flex-col gap-2 md:flex-row md:items-center md:gap-0">
            <div className="flex min-w-0 flex-[1.55] flex-col justify-center rounded-2xl px-3 py-2 transition-colors focus-within:bg-[#F7F5F2]/80 md:rounded-full md:px-3 md:py-1">
              <Label
                htmlFor="hero-owner-location"
                className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500"
              >
                Adresse du bien
              </Label>
              <div className="relative mt-0.5 flex items-center">
                <MapPin className="mr-1.5 h-3.5 w-3.5 shrink-0 text-pinkDK" aria-hidden="true" />
                <GeoSearch
                  id="hero-owner-location"
                  className="w-full"
                  inputClassName="h-6 border-0 bg-transparent px-0 py-0 text-base md:text-sm font-medium text-darkBlueDK placeholder:font-normal placeholder:text-slate-400 focus-visible:ring-0 shadow-none rounded-none"
                  placeholder="Indiquez la ville ou le quartier de votre bien…"
                  onTextChange={setOwnerCity}
                  onLookupResult={(lookup) => {
                    if (lookup?.title) setOwnerCity(lookup.title);
                  }}
                />
              </div>
            </div>

            <div className="hidden h-8 w-px shrink-0 bg-stone-200 md:block" aria-hidden="true" />

            <div className="flex flex-[1.2] flex-col justify-center rounded-2xl border border-stone-200/70 px-3 py-2 md:rounded-full md:border-0 md:px-5 md:py-1">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">Typologie</span>
              <div className="mt-1 flex items-center gap-1.5">
                {ROOM_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={ownerRooms === opt.value}
                    onClick={() => setOwnerRooms(opt.value)}
                    className={cn(
                      "rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK",
                      ownerRooms === opt.value
                        ? "bg-darkBlueDK text-white"
                        : "bg-[#F7F5F2] text-slate-600 hover:bg-stone-200/80 hover:text-darkBlueDK",
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <Button
              asChild
              className="h-12 w-full shrink-0 rounded-full bg-darkBlueDK px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-pinkDK md:ml-2 md:h-[58px] md:w-auto md:px-7"
            >
              <Link href={ownerHref} className="inline-flex items-center justify-center gap-2">
                <span>Estimer mon loyer</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
