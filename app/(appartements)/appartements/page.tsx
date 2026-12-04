"use client";

import { memo, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Squares2X2Icon, XCircleIcon } from "@heroicons/react/20/solid";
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

// FOR PRODUCTION BUILDS
import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import useQueryParams from "@/hooks/useQueryParams";
const AppartmentMap = memo(dynamic(() => import("@/components/views/appartments/appartment-map"), { ssr: false }));

// FOR DEV - To prevent MapContainer is already initialized error on hot reload
// import AppartmentMap from "@/components/views/appartments/appartment-map";

const DEFAULT_POSITION = { lat: 46.603354, lng: 2.3522 };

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

  const filteredProperties = useMemo(() => {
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

      const isNbRoomsValid = filters.nbRooms.length > 0 ? filters.nbRooms.includes(number_of_rooms) : true;
      const isFurnituresValid = filters.furnitures.length > 0 ? filters.furnitures.includes(furnished) : true;
      const isHasElevatorValid = filters.hasElevator !== null ? filters.hasElevator === has_elevator : true;
      const isHasGarageValid = filters.hasGarage !== null ? filters.hasGarage === has_garage : true;

      return (
        isPriceInRange &&
        isSurfaceInRange &&
        isNbFloorInRange &&
        isNbRoomsValid &&
        isFurnituresValid &&
        isHasElevatorValid &&
        isHasGarageValid
      );
    });
  }, [properties, filters, mapBounds, queryParamsObject]);

  useEffect(() => {
    async function initAppartmentsMapStoreFromQueryParams() {
      const rentMin = queryParamsObject["rentMin"];
      const rentMax = queryParamsObject["rentMax"];
      const surfaceMin = queryParamsObject["surfaceMin"];
      const surfaceMax = queryParamsObject["surfaceMax"];
      const furnitures = queryParamsObject["furnitures"]?.split(",") || [];
      const nbRooms = queryParamsObject["nbRooms"]?.split(",") || [];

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
    }
    initAppartmentsMapStoreFromQueryParams();
  }, [queryParamsObject]);

  useEffect(() => {
    console.log("INIT");
    setLookupPosition({ ...DEFAULT_POSITION });
    fetchProperties();
  }, []);

  useEffect(() => {
    console.log("map bounds or filters changed", { mapBounds, filters });
    fetchProperties();
  }, [mapBounds]);

  async function fetchProperties() {
    console.log("fetchProperties", {
      lookupPosition,
      mapBounds,
    });

    fetchPropertiesByCoordinates({ mapBounds, filters });
  }

  function handleLookupResult(lookupResult: Lookup) {
    if (!lookupResult?.position) return;

    const { lat, lng } = lookupResult.position;
    setLookupPosition({ lat, lng });
  }

  function handleOnMoveEnd(bounds: L.LatLngBounds) {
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
    <div className="flex h-[calc(100vh-4.5rem)] w-full flex-col">
      <div className="sticky top-0 z-40 flex flex-wrap items-center gap-3 border-b border-stone-200/80 bg-white px-5 py-3.5 sm:px-7">
        <div className="flex w-full flex-wrap items-center gap-3 lg:flex-nowrap">
          <GeoSearch
            defaultValue={queryParamsObject["locationQuery"]}
            onLookupResult={handleLookupResult}
            className="lg:w-[340px] lg:shrink-0"
            inputClassName="h-10 rounded-full border-stone-200 bg-[#F7F5F2]/70 text-sm focus:bg-white"
          />
          <div className="flex w-full items-center gap-2.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
            <Popover>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  className={cn(
                    "inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK",
                    isRentActive
                      ? "border-darkBlueDK bg-darkBlueDK text-white shadow-sm"
                      : "border-stone-200 bg-white text-darkBlueDK shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-darkBlueDK",
                  )}
                >
                  {!isRentActive ? (
                    <span>Budget</span>
                  ) : (
                    <>
                      <span className="tabular-nums">
                        {filters.rent.min ?? 0} – {filters.rent.max ?? "∞"}&nbsp;€
                      </span>
                      <span
                        role="button"
                        aria-label="Réinitialiser le budget"
                        onClick={(e) => {
                          e.stopPropagation();
                          setFilters({ ...filters, rent: { min: null, max: null } });
                          updateQueryParams({ rentMin: null, rentMax: null });
                        }}
                      >
                        <XCircleIcon className="h-4 w-4 text-white/80 hover:text-white" />
                      </span>
                    </>
                  )}
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-96 rounded-2xl border-stone-200 shadow-elevated sm:w-[390px]">
                <RangeForm
                  labels={{
                    title: "Quel est votre budget ?",
                    min: "€ min",
                    max: "€ max",
                  }}
                  values={[filters.rent.min, filters.rent.max]}
                  onValueSubmit={(values) => {
                    setFilters({
                      ...filters,
                      rent: { min: values[0], max: values[1] },
                    });
                    if (values[0] || values[1]) {
                      updateQueryParams({ rentMin: String(values[0]), rentMax: String(values[1]) });
                    } else {
                      updateQueryParams({ rentMin: null, rentMax: null });
                    }
                  }}
                  onReset={() => {
                    setFilters({ ...filters, rent: { min: null, max: null } });
                    updateQueryParams({ rentMin: null, rentMax: null });
                  }}
                />
              </PopoverContent>
            </Popover>

            <Popover>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  className={cn(
                    "inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK",
                    isSurfaceActive
                      ? "border-darkBlueDK bg-darkBlueDK text-white shadow-sm"
                      : "border-stone-200 bg-white text-darkBlueDK shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-darkBlueDK",
                  )}
                >
                  {!isSurfaceActive ? (
                    <span>Surface</span>
                  ) : (
                    <>
                      <span className="tabular-nums">
                        {filters.surface.min ?? 0} – {filters.surface.max ?? "∞"}&nbsp;m²
                      </span>
                      <span
                        role="button"
                        aria-label="Réinitialiser la surface"
                        onClick={(e) => {
                          e.stopPropagation();
                          setFilters({ ...filters, surface: { min: null, max: null } });
                          updateQueryParams({ surfaceMin: null, surfaceMax: null });
                        }}
                      >
                        <XCircleIcon className="h-4 w-4 text-white/80 hover:text-white" />
                      </span>
                    </>
                  )}
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-96 rounded-2xl border-stone-200 shadow-elevated sm:w-[430px]">
                <RangeForm
                  labels={{
                    title: "Quelle surface souhaitez-vous ?",
                    min: "m² min",
                    max: "m² max",
                  }}
                  min={0}
                  max={500}
                  values={[filters.surface.min, filters.surface.max]}
                  onValueSubmit={(values) => {
                    setFilters({
                      ...filters,
                      surface: { min: values[0], max: values[1] },
                    });
                    updateQueryParams({ surfaceMin: String(values[0]), surfaceMax: String(values[1]) });
                  }}
                  onReset={() => {
                    setFilters({ ...filters, surface: { min: null, max: null } });
                    updateQueryParams({ surfaceMin: null, surfaceMax: null });
                  }}
                />
              </PopoverContent>
            </Popover>

            <Popover>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  className={cn(
                    "inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK",
                    isFurnituresActive
                      ? "border-darkBlueDK bg-darkBlueDK text-white shadow-sm"
                      : "border-stone-200 bg-white text-darkBlueDK shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-darkBlueDK",
                  )}
                >
                  {!isFurnituresActive ? (
                    <span>Ameublement</span>
                  ) : (
                    <>
                      <span>{filters.furnitures.map((v) => t(v)).join(", ")}</span>
                      <span
                        role="button"
                        aria-label="Réinitialiser l'ameublement"
                        onClick={(e) => {
                          e.stopPropagation();
                          setFilters({ ...filters, furnitures: [] });
                          updateQueryParams({ furnitures: null });
                        }}
                      >
                        <XCircleIcon className="h-4 w-4 text-white/80 hover:text-white" />
                      </span>
                    </>
                  )}
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-96 rounded-2xl border-stone-200 shadow-elevated">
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
                  }}
                  onReset={() => {
                    setFilters({ ...filters, furnitures: [] });
                    updateQueryParams({ furnitures: null });
                  }}
                />
              </PopoverContent>
            </Popover>

            <Popover>
              <PopoverTrigger asChild>
                <button
                  type="button"
                  className={cn(
                    "hidden h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK sm:inline-flex",
                    isNbRoomsActive
                      ? "border-darkBlueDK bg-darkBlueDK text-white shadow-sm"
                      : "border-stone-200 bg-white text-darkBlueDK shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-darkBlueDK",
                  )}
                >
                  {!isNbRoomsActive ? (
                    <>
                      <Squares2X2Icon className="h-4 w-4 text-slate-400" aria-hidden="true" />
                      <span>Pièces</span>
                    </>
                  ) : (
                    <>
                      <span>{filters.nbRooms.join(", ")} pièces</span>
                      <span
                        role="button"
                        aria-label="Réinitialiser le nombre de pièces"
                        onClick={(e) => {
                          e.stopPropagation();
                          setFilters({ ...filters, nbRooms: [] });
                          updateQueryParams({ nbRooms: null });
                        }}
                      >
                        <XCircleIcon className="h-4 w-4 text-white/80 hover:text-white" />
                      </span>
                    </>
                  )}
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-96 rounded-2xl border-stone-200 shadow-elevated">
                <MultipleChoiceForm
                  labels={{ title: "Combien de pièces ?" }}
                  choices={[
                    { label: "Studio", value: "studio" },
                    { value: "1" },
                    { value: "2" },
                    { value: "3" },
                    { value: "4" },
                    { value: "5+" },
                  ]}
                  defaultChoices={filters.nbRooms}
                  onValueSubmit={(values) => {
                    setFilters({ ...filters, nbRooms: values });
                    updateQueryParams({ nbRooms: values?.join(",") || null });
                  }}
                  onReset={() => {
                    setFilters({ ...filters, nbRooms: [] });
                    updateQueryParams({ nbRooms: null });
                  }}
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 w-full">
        <div
          className={cn(
            "absolute z-10 h-full w-full lg:relative lg:w-[54%] lg:shrink-0 lg:border-r lg:border-stone-200/80",
            showList ? "" : "hidden lg:block",
          )}
        >
          <AppartmentList properties={filteredProperties} isLoading={isLoading} />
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
          <AppartmentMap properties={filteredProperties} defaultPosition={lookupPosition} onMoveEnd={handleOnMoveEnd} />
        </div>
      </div>
    </div>
  );
}
