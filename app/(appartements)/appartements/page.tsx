"use client";

import { memo, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Squares2X2Icon, XCircleIcon } from "@heroicons/react/20/solid";
import { GeoSearch } from "@/components/ui/custom/geo-search/geo-search";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { RangeForm } from "@/components/ui/custom/forms/range-form";
import { MultipleChoiceForm } from "@/components/ui/custom/forms/multiple-choice-form";
import { useAppartmentsMapStore } from "@/stores/AppartementsMapStore";
import { PropertyFurnitures } from "@/types/database/Properties/PropertyFurnitures";
import { Lookup } from "@/types/lib/HERE/lookup";
import { LatLngBounds } from "@/types/core/map/lat-lng-bounds";
import { classNames } from "@/lib/classNames";
import { AppartmentList } from "@/components/views/appartments/appartment-list";

// FOR PRODUCTION BUILDS
import dynamic from "next/dynamic";
import { useRouter, useSearchParams } from "next/navigation";
import useQueryParams from "@/hooks/useQueryParams";
const AppartmentMap = memo(dynamic(() => import("@/components/views/appartments/appartment-map"), { ssr: false }));

// FOR DEV - To prevent MapContainer is already initialized error on hot reload
// import AppartmentMap from "@/components/Appartments/AppartmentMap";

const DEFAULT_POSITION = { lat: 48.85717, lng: 2.3414 };

export default function AppartmentPage() {
  const { t } = useTranslation();
  const {
    lookupPosition, // The position of the last lookup, used to center the map (AppartmentMap) via defaultPosition prop with useEffect
    mapBounds,
    properties,
    filters,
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
          ? rent >= filters.rent.min && rent <= filters.rent.max
          : true;
      const isSurfaceInRange =
        filters.surface?.min !== null || filters.surface?.max !== null
          ? surface >= filters.surface.min && surface <= filters.surface.max
          : true;
      const isNbFloorInRange =
        filters.nbFloor?.min !== null || filters.nbFloor?.max !== null
          ? floor_count >= filters.nbFloor.min && floor_count <= filters.nbFloor.max
          : true;

      // ! TODO Room filter might not be consistent with the database
      const isNbRoomsValid = filters.nbRooms.length > 0 ? filters.nbRooms.includes(number_of_rooms) : true;
      const isFurnituresValid = filters.furnitures.length > 0 ? filters.furnitures.includes(furnished) : true;
      const isHasElevatorValid = filters.hasElevator !== null ? filters.hasElevator === has_elevator : true;
      const isHasGarageValid = filters.hasGarage !== null ? filters.hasGarage === has_garage : true;

      console.log("WTF", {
        isPriceInRange: { rent, filtersRentMin: filters.rent.min, filtersRentMax: filters.rent.max, isPriceInRange },
        isSurfaceInRange: {
          surface,
          filtersSurfaceMin: filters.surface.min,
          filtersSurfaceMax: filters.surface.max,
          isSurfaceInRange,
        },
        isNbFloorInRange: {
          floor_count,
          filtersNbFloorMin: filters.nbFloor.min,
          filtersNbFloorMax: filters.nbFloor.max,
          isNbFloorInRange,
        },
        isNbRoomsValid: { number_of_rooms, filtersNbRooms: filters.nbRooms, isNbRoomsValid },
        isFurnituresValid: { furnished, filtersFurnitures: filters.furnitures, isFurnituresValid },
        isHasElevatorValid: { has_elevator, filtersHasElevator: filters.hasElevator, isHasElevatorValid },
        isHasGarageValid: { has_garage, filtersHasGarage: filters.hasGarage, isHasGarageValid },
      });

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

  return (
    <div className="flex h-[calc(100vh-64px)] w-full flex-col">
      <div className="sticky top-0 z-50 flex flex-wrap items-center gap-4 border bg-white p-4">
        <GeoSearch defaultValue={queryParamsObject["locationQuery"]} onLookupResult={handleLookupResult} />

        <div className="flex flex-wrap gap-2">
          <Popover>
            <PopoverTrigger asChild>
              <div
                className={classNames(
                  "cursor-pointer rounded-full border px-4 py-2 hover:border-pinkDK hover:text-pinkDK",
                  filters.rent.min === null && filters.rent.max === null
                    ? "border-dashed border-gray-400"
                    : "border border-pinkDK font-bold text-pinkDK",
                )}
              >
                {filters.rent.min === null && filters.rent.max === null ? (
                  <p>€ Loyer</p>
                ) : (
                  <div className="flex items-center gap-2">
                    <p>
                      {filters.rent.min} - {filters.rent.max} €
                    </p>
                    <button
                      className="cursor-pointer text-sm font-light"
                      onClick={(e) => {
                        e.stopPropagation();
                        setFilters({
                          ...filters,
                          rent: {
                            min: null,
                            max: null,
                          },
                        });
                        updateQueryParams({ rentMin: null, rentMax: null });
                      }}
                    >
                      <XCircleIcon className="h-4 w-4 text-pinkDK hover:text-pinkDK" />
                    </button>
                  </div>
                )}
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-96 sm:w-[390px]">
              <RangeForm
                labels={{
                  title: "Quel est votre budget ?",
                  min: "€ Min",
                  max: "€ Max",
                }}
                values={[filters.rent.min, filters.rent.max]}
                onValueSubmit={(values) => {
                  console.log("rent RangeForm values", values);
                  setFilters({
                    ...filters,
                    rent: {
                      min: values[0],
                      max: values[1],
                    },
                  });
                  if (values[0] || values[1]) {
                    updateQueryParams({ rentMin: String(values[0]), rentMax: String(values[1]) });
                  } else {
                    updateQueryParams({ rentMin: null });
                  }
                }}
                onReset={() => {
                  setFilters({
                    ...filters,
                    rent: {
                      min: null,
                      max: null,
                    },
                  });
                  updateQueryParams({ rentMin: null, rentMax: null });
                }}
              />
            </PopoverContent>
          </Popover>

          <Popover>
            <PopoverTrigger asChild>
              <div
                className={classNames(
                  "cursor-pointer rounded-full border px-4 py-2 hover:border-pinkDK hover:text-pinkDK",
                  filters.surface.min === null && filters.surface.max === null
                    ? "border-dashed border-gray-400"
                    : "border border-pinkDK font-bold text-pinkDK",
                )}
              >
                {filters.surface.min === null && filters.surface.max === null ? (
                  <div className="flex items-center gap-2">
                    <svg
                      className="h-4 w-4  hover:text-pinkDK"
                      aria-hidden="true"
                      focusable="false"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 512 512"
                    >
                      <path
                        fill="currentColor"
                        d="M512 128V32c0-17.67-14.33-32-32-32h-96c-17.67 0-32 14.33-32 32H160c0-17.67-14.33-32-32-32H32C14.33 0 0 14.33 0 32v96c0 17.67 14.33 32 32 32v192c-17.67 0-32 14.33-32 32v96c0 17.67 14.33 32 32 32h96c17.67 0 32-14.33 32-32h192c0 17.67 14.33 32 32 32h96c17.67 0 32-14.33 32-32v-96c0-17.67-14.33-32-32-32V160c17.67 0 32-14.33 32-32zm-96-64h32v32h-32V64zM64 64h32v32H64V64zm32 384H64v-32h32v32zm352 0h-32v-32h32v32zm-32-96h-32c-17.67 0-32 14.33-32 32v32H160v-32c0-17.67-14.33-32-32-32H96V160h32c17.67 0 32-14.33 32-32V96h192v32c0 17.67 14.33 32 32 32h32v192z"
                      ></path>
                    </svg>
                    <p>Surface</p>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <p>
                      {filters.surface.min} - {filters.surface.max} m²
                    </p>
                    <button
                      className="text-sm font-light"
                      onClick={() => {
                        setFilters({
                          ...filters,
                          surface: {
                            min: null,
                            max: null,
                          },
                        });
                        updateQueryParams({ surfaceMin: null, surfaceMax: null });
                      }}
                    >
                      <XCircleIcon className="h-4 w-4 text-pinkDK hover:text-pinkDK" />
                    </button>
                  </div>
                )}
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-96 sm:w-[430px]">
              <RangeForm
                labels={{
                  title: "Quelle surface souhaitez-vous?",
                  min: "m² min",
                  max: "m² min",
                }}
                min={0}
                max={500}
                values={[filters.surface.min, filters.surface.max]}
                onValueSubmit={(values) => {
                  console.log("Surface RangeForm values", values);
                  setFilters({
                    ...filters,
                    surface: {
                      min: values[0],
                      max: values[1],
                    },
                  });
                  updateQueryParams({ surfaceMin: String(values[0]), surfaceMax: String(values[1]) });
                }}
                onReset={() => {
                  setFilters({
                    ...filters,
                    surface: {
                      min: null,
                      max: null,
                    },
                  });
                  updateQueryParams({ surfaceMin: null, surfaceMax: null });
                }}
              />
            </PopoverContent>
          </Popover>

          <Popover>
            <PopoverTrigger asChild>
              <div
                className={classNames(
                  "cursor-pointer rounded-full border px-4 py-2 hover:border-pinkDK hover:text-pinkDK",
                  filters.furnitures.length <= 0
                    ? "border-dashed border-gray-400"
                    : "border border-pinkDK font-bold text-pinkDK",
                )}
              >
                {filters.furnitures.length <= 0 ? (
                  <div className="flex items-center gap-2">
                    <svg
                      aria-hidden="true"
                      focusable="false"
                      role="img"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 640 512"
                      className="h-5 w-5  hover:text-pinkDK"
                    >
                      <path
                        fill="currentColor"
                        d="M160 224v64h320v-64c0-35.3 28.7-64 64-64h32c0-53-43-96-96-96H160c-53 0-96 43-96 96h32c35.3 0 64 28.7 64 64zm416-32h-32c-17.7 0-32 14.3-32 32v96H128v-96c0-17.7-14.3-32-32-32H64c-35.3 0-64 28.7-64 64 0 23.6 13 44 32 55.1V432c0 8.8 7.2 16 16 16h64c8.8 0 16-7.2 16-16v-16h384v16c0 8.8 7.2 16 16 16h64c8.8 0 16-7.2 16-16V311.1c19-11.1 32-31.5 32-55.1 0-35.3-28.7-64-64-64z"
                      ></path>
                    </svg>
                    <p>Meublé</p>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <p>🪑 {filters.furnitures.map((hasFurnitureString) => t(hasFurnitureString)).join(", ")}</p>
                    <button
                      className="text-sm font-light"
                      onClick={() => {
                        setFilters({
                          ...filters,
                          furnitures: [],
                        });
                        updateQueryParams({ furnitures: null });
                      }}
                    >
                      <XCircleIcon className="h-4 w-4 text-pinkDK hover:text-pinkDK" />
                    </button>
                  </div>
                )}
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-96">
              <MultipleChoiceForm
                labels={{ title: "Combien de pièces ?" }}
                choices={[
                  {
                    label: t(PropertyFurnitures.FURNISHED),
                    value: PropertyFurnitures.FURNISHED,
                  },
                  {
                    label: t(PropertyFurnitures.NOT_FURNISHED),
                    value: PropertyFurnitures.NOT_FURNISHED,
                  },
                ]}
                defaultChoices={filters.nbRooms}
                onValueSubmit={(values) => {
                  console.log("hasFurniture onValueSubmit", values);

                  setFilters({
                    ...filters,
                    furnitures: values,
                  });
                  updateQueryParams({ furnitures: values?.join(",") || null });
                }}
                onReset={() => {
                  setFilters({
                    ...filters,
                    furnitures: [],
                  });
                  updateQueryParams({ furnitures: null });
                }}
              />
            </PopoverContent>
          </Popover>

          <Popover>
            <PopoverTrigger asChild>
              <div
                className={classNames(
                  "hidden cursor-pointer rounded-full border px-4 py-2 hover:border-pinkDK hover:text-pinkDK sm:block",
                  filters.nbRooms.length <= 0
                    ? "border-dashed border-gray-400"
                    : "border border-pinkDK font-bold text-pinkDK",
                )}
              >
                {filters.nbRooms.length <= 0 ? (
                  <div className="flex items-center gap-2">
                    <Squares2X2Icon className="h-4 w-4  hover:text-pinkDK" />
                    <p>Nombre de pièces</p>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <p>🧱 {filters.nbRooms.join(", ")} pièces</p>
                    <button
                      className="text-sm font-light"
                      onClick={() => {
                        setFilters({
                          ...filters,
                          nbRooms: [],
                        });
                        updateQueryParams({ nbRooms: null });
                      }}
                    >
                      <XCircleIcon className="h-4 w-4 text-pinkDK hover:text-pinkDK" />
                    </button>
                  </div>
                )}
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-96">
              <MultipleChoiceForm
                labels={{ title: "Combien de pièces ?" }}
                choices={[
                  { label: "studio", value: "studio" },
                  { value: "1" },
                  { value: "2" },
                  { value: "3" },
                  { value: "4" },
                  { value: "5+" },
                ]}
                defaultChoices={filters.nbRooms}
                onValueSubmit={(values) => {
                  console.log("nbRooms onValueSubmit", values);
                  setFilters({
                    ...filters,
                    nbRooms: values,
                  });
                  updateQueryParams({ nbRooms: values?.join(",") || null });
                }}
                onReset={() => {
                  setFilters({
                    ...filters,
                    nbRooms: [],
                  });
                  updateQueryParams({ nbRooms: null });
                }}
              />
            </PopoverContent>
          </Popover>

          {/* <Popover>
            <PopoverTrigger asChild>
              <div
                className={classNames(
                  "px-4 py-2 border border-dashed border-gray-400 hover:border-pinkDK hover:text-pinkDK rounded-full cursor-pointer"
                )}
              >
                <p>➕ Plus de filtres</p>
              </div>
            </PopoverTrigger>
            <PopoverContent className="w-96">
              <div>TODO</div>
            </PopoverContent>
          </Popover> */}
          {/*
          <button className="border-2 border-pinkDK bg-white hover:bg-pinkDK text-pinkDK hover:text-white px-4 py-2 rounded-full">
            Créer une alerte
          </button> */}
        </div>
      </div>

      <div className="relative flex h-full w-full">
        <div
          className={classNames(
            "absolute z-10 h-full w-full lg:relative", //
            showList ? "" : "hidden lg:block",
          )}
        >
          <AppartmentList properties={filteredProperties} />
        </div>

        <div className="fixed bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center justify-center lg:hidden">
          {showList ? (
            <Button className="bg-pinkDK font-bold" onClick={(e) => setShowList((curr) => !curr)}>
              Afficher la carte
            </Button>
          ) : (
            <Button className="bg-pinkDK font-bold" onClick={(e) => setShowList((curr) => !curr)}>
              Afficher la liste
            </Button>
          )}
        </div>

        <div className="z-0 w-full">
          <AppartmentMap properties={filteredProperties} defaultPosition={lookupPosition} onMoveEnd={handleOnMoveEnd} />
        </div>
      </div>
    </div>
  );
}
