import { set } from "date-fns";
import { Profiles } from "@/services/ProfileService";
import {
  PropertiesWithAllRelations,
  getUserPropertiesByIdWithAllRelations,
  getUserPropertiesWithAllRelations,
} from "@/services/PropertiesService";
import {
  INTIAL_PROPERTY_MANAGEMENT_TRANSFER_FORM_DATA,
  PropertyManagementTransferForm,
} from "@/utils/PropertyManagementTransferUtils";
import { create } from "zustand";
import { devtools } from "zustand/middleware";

export type PropertiesState = {
  userProperties: PropertiesWithAllRelations[];
  selectedProperty: PropertiesWithAllRelations | null;
  isUserPropertiesLoading: boolean;
  isSelectedPropertyLoading: boolean;

  propertyManagementTransferForm: PropertyManagementTransferForm;
};

export type PropertiesActions = {
  setUserProperties: (userProperties: PropertiesWithAllRelations[]) => void;
  setPropertyManagementTransferForm: (propertyManagementTransferForm: PropertyManagementTransferForm) => void;
  fetchUserProperties: (params: { userId: Profiles["Row"]["profile_id"] }) => Promise<void>;
  fetchUserPropertyById: (params: {
    userId: Profiles["Row"]["profile_id"];
    propertyId: PropertiesWithAllRelations["property_id"];
  }) => Promise<void>;
};

export type PropertiesStore = PropertiesState & PropertiesActions;

const initialPropertiesState: PropertiesState = {
  userProperties: [],
  selectedProperty: null,
  isUserPropertiesLoading: true,
  isSelectedPropertyLoading: true,

  propertyManagementTransferForm: {
    ...INTIAL_PROPERTY_MANAGEMENT_TRANSFER_FORM_DATA,
  },
};

export const usePropertiesStore = create<PropertiesStore>()(
  devtools(
    (set) => ({
      // STATES/GETTERS - Use for generic get logic
      ...initialPropertiesState,

      // ACTIONS/SETTERS - Use for custom/specific set logic
      setUserProperties: (userProperties: PropertiesWithAllRelations[]) => {
        set({ userProperties });
      },

      setCurrentSelectedProperty: (selectedProperty: PropertiesWithAllRelations) => {
        set({ selectedProperty });
      },

      setPropertyManagementTransferForm: (propertyManagementTransferForm: PropertyManagementTransferForm) => {
        set({ propertyManagementTransferForm });
      },

      // SIDE-EFFECTS - Use for async logic/logic while setting/altering state
      fetchUserProperties: async (params: { userId: Profiles["Row"]["profile_id"] }) => {
        set({ isUserPropertiesLoading: true });

        const _properties = await getUserPropertiesWithAllRelations({ userId: params.userId }).catch(() => {
          set({ isUserPropertiesLoading: false });
          return [];
        });

        if (!_properties || _properties.length === 0) {
          return console.warn("No properties found with this id found for this user");
        }

        set({ userProperties: _properties, isUserPropertiesLoading: false });
      },

      fetchUserPropertyById: async (params: {
        userId: Profiles["Row"]["profile_id"];
        propertyId: PropertiesWithAllRelations["property_id"];
      }) => {
        set({ isSelectedPropertyLoading: true });

        const _selectedProperty = await getUserPropertiesByIdWithAllRelations({
          propertyId: params.propertyId,
          userId: params.userId,
        }).catch(() => {
          set({ isSelectedPropertyLoading: false });
          return null;
        });

        if (!_selectedProperty) {
          return console.warn("No property found with this id found for this user");
        }

        set({ selectedProperty: _selectedProperty, isSelectedPropertyLoading: false });
      },
    }),
    {
      name: "PropertiesStore",
    }
  )
);
