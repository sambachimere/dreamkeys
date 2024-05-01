import { getAvailablePropertiesByCoordinates, Properties } from "@/services/client/properties-service";
import { Lookup, Position } from "@/types/lib/HERE/lookup";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { MapFilters } from "@/types/core/map/map-filters";
import { LatLngBounds } from "@/types/core/map/lat-lng-bounds";

const DEFAULT_POSITION = { lat: 48.85717, lng: 2.3414 };
const DEFAULT_BOUNDS: LatLngBounds = {
  northEast: {
    lat: 48.92892817257389,
    lng: 2.4489212036132817,
  },
  southWest: {
    lat: 48.78549131191832,
    lng: 2.234001159667969,
  },
};

export type AppartmentsMapState = {
  lookupResult: Lookup;
  lookupPosition: Position;
  mapBounds: LatLngBounds;
  filters: MapFilters;
  sortBy: "price_asc" | "price_dsc" | "surface_asc" | "surface_dsc" | "price_surface_asc" | "price_surface_dsc";
  properties: Properties["Row"][];
};

export type AppartmentsMapActions = {
  setLookupResult: (lookupResult: Lookup) => void;
  setLookupPosition: (lookupPosition: Position) => void;
  setMapBounds: (mapBounds: LatLngBounds) => void;
  setProperties: (properties: Properties["Row"][]) => void;
  setFilters: (filters: MapFilters) => void;
  fetchPropertiesByCoordinates: (params: { mapBounds: LatLngBounds; filters?: MapFilters }) => Promise<void>;
};

export type AppartmentsMapStore = AppartmentsMapState & AppartmentsMapActions;

const initialAppartmentsMapState: AppartmentsMapState = {
  lookupResult: null,
  lookupPosition: DEFAULT_POSITION,
  mapBounds: DEFAULT_BOUNDS,
  filters: {
    rent: {
      min: null,
      max: null,
    },
    surface: {
      min: null,
      max: null,
    },
    nbRooms: [],
    nbFloor: {
      min: null,
      max: null,
    },
    furnitures: [],
    hasElevator: null,
    hasGarage: null,
  },
  sortBy: "price_asc",
  properties: [],
};

export const useAppartmentsMapStore = create<AppartmentsMapStore>()(
  devtools(
    (set) => ({
      // STATES/GETTERS - Use for generic get logic
      ...initialAppartmentsMapState,

      // ACTIONS/SETTERS - Use for custom/specific set logic
      setLookupResult: (lookupResult: Lookup) => {
        set({ lookupResult });
      },
      setLookupPosition: (lookupPosition: Position) => {
        set({ lookupPosition });
      },
      setMapBounds: (mapBounds: LatLngBounds) => {
        set({ mapBounds });
      },
      setProperties: (properties: Properties["Row"][]) => {
        set({ properties });
      },
      setFilters: (filters: MapFilters) => {
        set({ filters });
      },

      // SIDE-EFFECTS - Use for async logic/logic while setting/altering state
      fetchPropertiesByCoordinates: async (params: { mapBounds: LatLngBounds; filters?: MapFilters }) => {
        const { mapBounds, filters } = params;
        const properties = await getAvailablePropertiesByCoordinates({ mapBounds });

        console.log("fetched properties", properties);
        // filter fetched properties
        const filteredProperties =
          filters != null
            ? properties.filter((property) => {
                const { rent, surface, number_of_rooms, floor_count, furnished, has_elevator, has_garage } = property;

                const isPriceInRange =
                  filters.rent.min !== null && filters.rent.max !== null
                    ? rent >= filters.rent.min && rent <= filters.rent.max
                    : true;
                const isSurfaceInRange =
                  filters.surface.min !== null && filters.surface.max !== null
                    ? surface >= filters.surface.min && surface <= filters.surface.max
                    : true;
                const isNbFloorInRange =
                  filters.nbFloor.min !== null && filters.nbFloor.max !== null
                    ? floor_count >= filters.nbFloor.min && floor_count <= filters.nbFloor.max
                    : true;
                const isNbRoomsValid = filters.nbRooms.length > 0 ? filters.nbRooms.includes(number_of_rooms) : true;
                const isFurnituresValid = filters.furnitures.length > 0 ? filters.furnitures.includes(furnished) : true;
                const isHasElevatorValid = filters.hasElevator !== null ? filters.hasElevator === has_elevator : true;
                const isHasGarageValid = filters.hasGarage !== null ? filters.hasGarage === has_garage : true;

                // console.log({
                //   isPriceInRange,
                //   isSurfaceInRange,
                //   isNbFloorInRange,
                //   isNbRoomsValid,
                //   isFurnituresValid,
                //   isHasElevatorValid,
                //   isHasGarageValid,
                // });

                return (
                  isPriceInRange &&
                  isSurfaceInRange &&
                  isNbFloorInRange &&
                  isNbRoomsValid &&
                  isFurnituresValid &&
                  isHasElevatorValid &&
                  isHasGarageValid
                );
              })
            : properties;

        // console.log("fetched filteredProperties", filteredProperties);

        set({ properties: filteredProperties });
      },
    }),
    {
      name: "AppartmentsMapStore",
      store: "AppartmentsMapStore",
    },
  ),
);
