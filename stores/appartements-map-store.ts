import { getAvailablePropertiesByCoordinates, Properties } from "@/services/client/properties-service";
import { Lookup, Position } from "@/types/lib/HERE/lookup";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { MapFilters } from "@/types/core/map/map-filters";
import { LatLngBounds } from "@/types/core/map/lat-lng-bounds";

const DEFAULT_POSITION = { lat: 46.603354, lng: 2.3522 };
const DEFAULT_BOUNDS: LatLngBounds = {
  northEast: {
    lat: 51.2,
    lng: 9.6,
  },
  southWest: {
    lat: 41.3,
    lng: -5.2,
  },
};

export type AppartmentsMapState = {
  lookupResult: Lookup;
  lookupPosition: Position;
  mapBounds: LatLngBounds;
  filters: MapFilters;
  sortBy: "price_asc" | "price_dsc" | "surface_asc" | "surface_dsc" | "price_surface_asc" | "price_surface_dsc";
  properties: Properties["Row"][];
  isLoading: boolean;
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
  isLoading: true,
};

export const useAppartmentsMapStore = create<AppartmentsMapStore>()(
  devtools(
    (set, get) => ({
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
        if (get().properties.length === 0) {
          set({ isLoading: true });
        }
        try {
          const { mapBounds, filters } = params;
          const properties = (await getAvailablePropertiesByCoordinates({ mapBounds })) || [];

          const filteredProperties =
            filters != null
              ? properties.filter((property) => {
                  const { rent, surface, number_of_rooms, floor_count, furnished, has_elevator, has_garage } = property;

                  const isPriceInRange =
                    filters.rent?.min !== null || filters.rent?.max !== null
                      ? rent >= (filters.rent.min ?? 0) && rent <= (filters.rent.max ?? Number.POSITIVE_INFINITY)
                      : true;
                  const isSurfaceInRange =
                    filters.surface?.min !== null || filters.surface?.max !== null
                      ? surface >= (filters.surface.min ?? 0) &&
                        surface <= (filters.surface.max ?? Number.POSITIVE_INFINITY)
                      : true;
                  const isNbFloorInRange =
                    filters.nbFloor?.min !== null || filters.nbFloor?.max !== null
                      ? floor_count >= (filters.nbFloor.min ?? 0) &&
                        floor_count <= (filters.nbFloor.max ?? Number.POSITIVE_INFINITY)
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
                })
              : properties;

          set({ properties: filteredProperties, isLoading: false });
        } catch {
          set({ isLoading: false });
        }
      },
    }),
    {
      name: "AppartmentsMapStore",
      store: "AppartmentsMapStore",
    },
  ),
);
