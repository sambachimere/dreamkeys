"use client";

import { memo, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import dynamic from "next/dynamic";
import { X } from "lucide-react";

import { GeoSearch } from "@/components/ui/custom/geo-search/geo-search";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { RangeForm } from "@/components/ui/custom/forms/range-form";
import { MultipleChoiceForm } from "@/components/ui/custom/forms/multiple-choice-form";
import { useAppartmentsMapStore } from "@/stores/appartements-map-store";
import { PropertyFurnitures } from "@/types/database/Properties/PropertyFurnitures";
import { Lookup } from "@/types/lib/HERE/lookup";
import { LatLngBounds } from "@/types/core/map/lat-lng-bounds";
import { cn } from "@/lib/utils";
import { AppartmentList } from "@/components/views/appartments/appartment-list";
import useQueryParams from "@/hooks/useQueryParams";

const AppartmentMap = memo(
  dynamic(() => import("@/components/views/appartments/appartment-map"), {
    ssr: false,
    loading: () => <div className="h-full w-full animate-pulse bg-[#EFECE7]" />,
  }),
);

const DEFAULT_POSITION = { lat: 46.603354, lng: 2.3522 };

const CITY_PRESETS: Record<string, { lat: number; lng: number }> = {
  paris: { lat: 48.8566, lng: 2.3522 },
  lyon: { lat: 45.764, lng: 4.8357 },
  bordeaux: { lat: 44.8378, lng: -0.5792 },
  nice: { lat: 43.7102, lng: 7.262 },
  nantes: { lat: 47.2184, lng: -1.5536 },
  lille: { lat: 50.6292, lng: 3.0573 },
};

export default function AppartmentPage() {
  const { t } = useTranslation();
  const {
    lookupPosition,
    mapBounds,
    properties,
    filters,
    isLoading,
    setLookupPosition,
    setMapBounds,
    setFilters,
    fetchPropertiesByCoordinates,
  } = useAppartmentsMapStore();
  const { queryParamsObject, updateQueryParams } = useQueryParams();

  const [showList, setShowList] = useState(true);
  const [hoveredPropertyId, setHoveredPropertyId] = useState<number | null>(null);
  const [locationFilterText, setLocationFilterText] = useState(queryParamsObject["locationQuery"] || "");

  const [openBudget, setOpenBudget] = useState(false);
  const [openSurface, setOpenSurface] = useState(false);
  const [openFurnitures, setOpenFurnitures] = useState(false);
  const [openRooms, setOpenRooms] = useState(false);

  const filteredProperties = useMemo(() => {
    const normalizedText = locationFilterText.trim().toLowerCase();

    return properties.filter((property) => {
      const { rent, surface, number_of_rooms, floor_count, furnished, has_elevator, has_garage } = property;

      const isPriceInRange =
        filters.rent?.min !== null || filters.rent?.max !== null
          ? rent >= (filters.rent.min ?? 0) && rent <= (filters.rent.max ?? Number.POSITIVE_INFINITY)
          : true;
      const isSurfaceInRange =
        filters.surface?.min !== null || filters.surface?.max !== null
          ? surface >= (filters.surface.min ?? 0) && surface <= (filters.surface.max ?? Number.POSITIVE_INFINITY)
          : true;
      const isNbFloorInRange =
        filters.nbFloor?.min !== null || filters.nbFloor?.max !== null
          ? floor_count >= (filters.nbFloor.min ?? 0) && floor_count <= (filters.nbFloor.max ?? Number.POSITIVE_INFINITY)
          : true;

      const isNbRoomsValid =
        filters.nbRooms.length > 0
          ? filters.nbRooms.some((choice) => {
              const roomNum = Number(number_of_rooms);
              if (choice === "studio" || choice === "1") return number_of_rooms === "1";
              if (choice === "5+") return !Number.isNaN(roomNum) && roomNum >= 5;
              return String(number_of_rooms) === choice;
            })
          : true;

      const isFurnituresValid = filters.furnitures.length > 0 ? filters.furnitures.includes(furnished) : true;
      const isHasElevatorValid = filters.hasElevator !== null ? filters.hasElevator === has_elevator : true;
      const isHasGarageValid = filters.hasGarage !== null ? filters.hasGarage === has_garage : true;

      const matchesCityText = normalizedText
        ? `${property.address || ""} ${property.webpage_title || ""}`.toLowerCase().includes(normalizedText)
        : true;

      return (
        isPriceInRange &&
        isSurfaceInRange &&
        isNbFloorInRange &&
        isNbRoomsValid &&
        isFurnituresValid &&
        isHasElevatorValid &&
        isHasGarageValid &&
        matchesCityText
      );
    });
  }, [properties, filters, locationFilterText]);

  useEffect(() => {
    const rentMin = queryParamsObject["rentMin"];
    const rentMax = queryParamsObject["rentMax"];
    const surfaceMin = queryParamsObject["surfaceMin"];
    const surfaceMax = queryParamsObject["surfaceMax"];
    const furnitures = queryParamsObject["furnitures"]?.split(",").filter(Boolean) || [];
    const nbRooms = queryParamsObject["nbRooms"]?.split(",").filter(Boolean) || [];
    const loc = queryParamsObject["locationQuery"] || "";

    if (loc) {
      setLocationFilterText(loc);
      const key = loc.trim().toLowerCase().split(",")[0];
      if (CITY_PRESETS[key]) {
        setLookupPosition(CITY_PRESETS[key]);
      }
    }

    setFilters({
      ...filters,
      rent: {
        min: Number(rentMin) || null,
        max: Number(rentMax) || null,
      },
      surface: {
        min: Number(surfaceMin) || null,
        max: Number(surfaceMax) || null,
      },
      furnitures,
      nbRooms,
    });
  }, [queryParamsObject]);

  useEffect(() => {
    setLookupPosition({ ...DEFAULT_POSITION });
    fetchPropertiesByCoordinates({ mapBounds, filters });
  }, []);

  useEffect(() => {
    fetchPropertiesByCoordinates({ mapBounds, filters });
  }, [mapBounds]);

  function handleLookupResult(lookupResult: Lookup) {
    if (!lookupResult?.position) return;

    const { lat, lng } = lookupResult.position;
    setLocationFilterText("");
    setLookupPosition({ lat, lng });
  }

  function handleLocationTextChange(text: string) {
    setLocationFilterText(text);
    const key = text.trim().toLowerCase();
    if (CITY_PRESETS[key]) {
      setLookupPosition(CITY_PRESETS[key]);
    }
  }

  function handleOnMoveEnd(bounds: any) {
    const _bounds: LatLngBounds = {
      northEast: {
        lat: bounds.getNorthEast().lat,
        lng: bounds.getNorthEast().lng,
      },
      southWest: {
        lat: bounds.getSouthWest().lat,
        lng: bounds.getSouthWest().lng,
      },
    };

    setMapBounds(_bounds);
  }

  const isRentActive = filters.rent.min !== null || filters.rent.max !== null;
  const isSurfaceActive = filters.surface.min !== null || filters.surface.max !== null;
  const isFurnituresActive = filters.furnitures.length > 0;
  const isNbRoomsActive = filters.nbRooms.length > 0;

  return (
    <div className="flex h-full w-full flex-col overflow-hidden">
      <div className="z-40 flex flex-wrap items-center gap-3 border-b border-stone-200/80 bg-white px-5 py-3.5 sm:px-7">
        <div className="flex w-full flex-wrap items-center gap-3 lg:flex-nowrap">
          <GeoSearch
            defaultValue={queryParamsObject["locationQuery"]}
            onLookupResult={handleLookupResult}
            onTextChange={handleLocationTextChange}
            className="lg:w-[320px] lg:shrink-0"
            inputClassName="h-10 rounded-full border-stone-200 bg-[#F7F5F2]/70 text-base md:text-sm focus:bg-white"
            placeholder="Paris, Lyon, Bordeaux, Nice, Nantes, Lille…"
          />

          <div className="flex w-full items-center gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {/* Budget */}
            <div
              className={cn(
                "inline-flex h-10 shrink-0 items-center rounded-full border transition-colors",
                isRentActive
                  ? "border-darkBlueDK bg-darkBlueDK text-white shadow-sm"
                  : "border-stone-200 bg-white text-darkBlueDK shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-darkBlueDK",
              )}
            >
              <Popover open={openBudget} onOpenChange={setOpenBudget}>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    className="inline-flex h-full items-center px-4 text-sm font-medium focus-visible:outline-none"
                  >
                    {!isRentActive ? (
                      <span>Budget</span>
                    ) : (
                      <span className="tabular-nums">
                        {filters.rent.min ?? 0} – {filters.rent.max ?? "∞"}&nbsp;€
                      </span>
                    )}
                  </button>
                </PopoverTrigger>
                <PopoverContent
                  align="start"
                  className="w-[min(calc(100vw-2rem),360px)] rounded-2xl border-stone-200 shadow-elevated"
                >
                  <RangeForm
                    labels={{
                      title: "Quel est votre budget mensuel ?",
                      min: "€ min",
                      max: "€ max",
                    }}
                    values={[filters.rent.min, filters.rent.max]}
                    onValueSubmit={(values) => {
                      setFilters({ ...filters, rent: { min: values[0], max: values[1] } });
                      updateQueryParams({
                        rentMin: values[0] !== null ? String(values[0]) : null,
                        rentMax: values[1] !== null ? String(values[1]) : null,
                      });
                      setOpenBudget(false);
                    }}
                    onReset={() => {
                      setFilters({ ...filters, rent: { min: null, max: null } });
                      updateQueryParams({ rentMin: null, rentMax: null });
                      setOpenBudget(false);
                    }}
                  />
                </PopoverContent>
              </Popover>
              {isRentActive ? (
                <button
                  type="button"
                  aria-label="Réinitialiser le budget"
                  onClick={() => {
                    setFilters({ ...filters, rent: { min: null, max: null } });
                    updateQueryParams({ rentMin: null, rentMax: null });
                  }}
                  className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </div>

            {/* Surface */}
            <div
              className={cn(
                "inline-flex h-10 shrink-0 items-center rounded-full border transition-colors",
                isSurfaceActive
                  ? "border-darkBlueDK bg-darkBlueDK text-white shadow-sm"
                  : "border-stone-200 bg-white text-darkBlueDK shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-darkBlueDK",
              )}
            >
              <Popover open={openSurface} onOpenChange={setOpenSurface}>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    className="inline-flex h-full items-center px-4 text-sm font-medium focus-visible:outline-none"
                  >
                    {!isSurfaceActive ? (
                      <span>Surface</span>
                    ) : (
                      <span className="tabular-nums">
                        {filters.surface.min ?? 0} – {filters.surface.max ?? "∞"}&nbsp;m²
                      </span>
                    )}
                  </button>
                </PopoverTrigger>
                <PopoverContent
                  align="start"
                  className="w-[min(calc(100vw-2rem),360px)] rounded-2xl border-stone-200 shadow-elevated"
                >
                  <RangeForm
                    labels={{
                      title: "Quelle surface souhaitez-vous ?",
                      min: "m² min",
                      max: "m² max",
                    }}
                    min={0}
                    max={250}
                    values={[filters.surface.min, filters.surface.max]}
                    onValueSubmit={(values) => {
                      setFilters({ ...filters, surface: { min: values[0], max: values[1] } });
                      updateQueryParams({
                        surfaceMin: values[0] !== null ? String(values[0]) : null,
                        surfaceMax: values[1] !== null ? String(values[1]) : null,
                      });
                      setOpenSurface(false);
                    }}
                    onReset={() => {
                      setFilters({ ...filters, surface: { min: null, max: null } });
                      updateQueryParams({ surfaceMin: null, surfaceMax: null });
                      setOpenSurface(false);
                    }}
                  />
                </PopoverContent>
              </Popover>
              {isSurfaceActive ? (
                <button
                  type="button"
                  aria-label="Réinitialiser la surface"
                  onClick={() => {
                    setFilters({ ...filters, surface: { min: null, max: null } });
                    updateQueryParams({ surfaceMin: null, surfaceMax: null });
                  }}
                  className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </div>

            {/* Ameublement */}
            <div
              className={cn(
                "inline-flex h-10 shrink-0 items-center rounded-full border transition-colors",
                isFurnituresActive
                  ? "border-darkBlueDK bg-darkBlueDK text-white shadow-sm"
                  : "border-stone-200 bg-white text-darkBlueDK shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-darkBlueDK",
              )}
            >
              <Popover open={openFurnitures} onOpenChange={setOpenFurnitures}>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    className="inline-flex h-full items-center px-4 text-sm font-medium focus-visible:outline-none"
                  >
                    {!isFurnituresActive ? (
                      <span>Ameublement</span>
                    ) : (
                      <span>{filters.furnitures.map((v) => t(v)).join(", ")}</span>
                    )}
                  </button>
                </PopoverTrigger>
                <PopoverContent
                  align="start"
                  className="w-[min(calc(100vw-2rem),340px)] rounded-2xl border-stone-200 shadow-elevated"
                >
                  <MultipleChoiceForm
                    labels={{ title: "Meublé ou non meublé ?" }}
                    choices={[
                      { label: t(PropertyFurnitures.FURNISHED), value: PropertyFurnitures.FURNISHED },
                      { label: t(PropertyFurnitures.NOT_FURNISHED), value: PropertyFurnitures.NOT_FURNISHED },
                    ]}
                    defaultChoices={filters.furnitures}
                    onValueSubmit={(values) => {
                      setFilters({ ...filters, furnitures: values });
                      updateQueryParams({ furnitures: values?.join(",") || null });
                      setOpenFurnitures(false);
                    }}
                    onReset={() => {
                      setFilters({ ...filters, furnitures: [] });
                      updateQueryParams({ furnitures: null });
                      setOpenFurnitures(false);
                    }}
                  />
                </PopoverContent>
              </Popover>
              {isFurnituresActive ? (
                <button
                  type="button"
                  aria-label="Réinitialiser l'ameublement"
                  onClick={() => {
                    setFilters({ ...filters, furnitures: [] });
                    updateQueryParams({ furnitures: null });
                  }}
                  className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </div>

            {/* Pièces */}
            <div
              className={cn(
                "inline-flex h-10 shrink-0 items-center rounded-full border transition-colors",
                isNbRoomsActive
                  ? "border-darkBlueDK bg-darkBlueDK text-white shadow-sm"
                  : "border-stone-200 bg-white text-darkBlueDK shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-darkBlueDK",
              )}
            >
              <Popover open={openRooms} onOpenChange={setOpenRooms}>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    className="inline-flex h-full items-center px-4 text-sm font-medium focus-visible:outline-none"
                  >
                    {!isNbRoomsActive ? (
                      <span>Pièces</span>
                    ) : (
                      <span>
                        {filters.nbRooms.map((r) => (r === "1" || r === "studio" ? "Studio" : `${r} p.`)).join(", ")}
                      </span>
                    )}
                  </button>
                </PopoverTrigger>
                <PopoverContent
                  align="start"
                  className="w-[min(calc(100vw-2rem),360px)] rounded-2xl border-stone-200 shadow-elevated"
                >
                  <MultipleChoiceForm
                    labels={{ title: "Nombre de pièces" }}
                    choices={[
                      { label: "Studio", value: "1" },
                      { label: "2 pièces", value: "2" },
                      { label: "3 pièces", value: "3" },
                      { label: "4 pièces", value: "4" },
                      { label: "5+ pièces", value: "5+" },
                    ]}
                    defaultChoices={filters.nbRooms}
                    onValueSubmit={(values) => {
                      setFilters({ ...filters, nbRooms: values });
                      updateQueryParams({ nbRooms: values?.join(",") || null });
                      setOpenRooms(false);
                    }}
                    onReset={() => {
                      setFilters({ ...filters, nbRooms: [] });
                      updateQueryParams({ nbRooms: null });
                      setOpenRooms(false);
                    }}
                  />
                </PopoverContent>
              </Popover>
              {isNbRoomsActive ? (
                <button
                  type="button"
                  aria-label="Réinitialiser le nombre de pièces"
                  onClick={() => {
                    setFilters({ ...filters, nbRooms: [] });
                    updateQueryParams({ nbRooms: null });
                  }}
                  className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex min-h-0 w-full flex-1">
        <div
          className={cn(
            "absolute z-10 h-full w-full lg:relative lg:w-[54%] lg:shrink-0 lg:border-r lg:border-stone-200/80",
            showList ? "" : "hidden lg:block",
          )}
        >
          <AppartmentList
            properties={filteredProperties}
            isLoading={isLoading}
            onHoverProperty={setHoveredPropertyId}
          />
        </div>

        <div className="fixed bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center justify-center lg:hidden">
          <Button
            className="rounded-full bg-darkBlueDK px-6 text-sm font-semibold text-white shadow-elevated hover:bg-pinkDK"
            onClick={() => setShowList((curr) => !curr)}
          >
            {showList ? "Afficher la carte" : "Afficher la liste"}
          </Button>
        </div>

        <div className="z-0 h-full w-full lg:w-[46%]">
          <AppartmentMap
            properties={filteredProperties}
            defaultPosition={lookupPosition}
            hoveredPropertyId={hoveredPropertyId}
            onMoveEnd={handleOnMoveEnd}
          />
        </div>
      </div>
    </div>
  );
}
