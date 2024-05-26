import {
  AgencyMandateCancellationSteps,
  PropertyManagementTransferForm,
  PropertyManagerTypes,
  WhenToContactPreviousAgency,
  WhenToTerminateCurrentMandate,
} from "@/lib/property-management-transfer-utils";
import { Profiles } from "@/services/client/profile-service";
import { INTIAL_PROPERTY_MANAGEMENT_TRANSFER_FORM_DATA } from "@/lib/property-management-transfer-utils";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { propertiesServiceClient } from "@/services/supabase/properties/properties-service-client";
import { Properties, PropertiesWithAllRelations } from "@/services/supabase/properties/properties-service";

export type PropertyManagementTransferDocuments = {
  legal_representatives_mandate: File | null;
  title_deeds_mandate: File | null;
  other_document_mandate: File | null;
};

export type PropertiesState = {
  currentSearchProperties: PropertiesWithAllRelations[];

  userProperties: PropertiesWithAllRelations[];
  userPropertiesByMandateId: Properties["Row"][];
  // temp-error-type-fix?
  selectedProperty: PropertiesWithAllRelations | null;
  // selectedProperty: any;
  isUserPropertiesLoading: boolean;
  isUserPropertiesByMandateIdLoading: boolean;
  isSelectedPropertyLoading: boolean;

  currentPropertyTabIndex: number;

  propertyManagementTransferForm: PropertyManagementTransferForm;
  propertyManagementTransferDocuments: PropertyManagementTransferDocuments;
};

export type PropertiesActions = {
  setCurrentSearchProperties: (currentSearchProperties: PropertiesWithAllRelations[]) => void;
  setUserProperties: (userProperties: PropertiesWithAllRelations[]) => void;
  setUserPropertiesByMandateId: (userPropertiesByMandateId: Properties["Row"][]) => void;
  setSelectedProperty: (selectedProperty: PropertiesWithAllRelations) => void;
  setPropertyManagementTransferForm: (propertyManagementTransferForm: PropertyManagementTransferForm) => void;
  setPropertyManagementTransferDocuments: (
    propertyManagementTransferDocuments: PropertyManagementTransferDocuments,
  ) => void;
  setCurrentPropertyTabIndex: (currentPropertyTabIndex: number) => void;

  fetchPropertiesByCoords: (params: { lat: number; lon: number }) => Promise<void>;
  fetchUserProperties: (params: { userId: Profiles["Row"]["profile_id"] }) => Promise<void>;
  fetchUserPropertiesByMandateId: (params: {
    userId: Profiles["Row"]["profile_id"];
    // mandateId: Profiles["Row"]["last_mandate_id"];
  }) => Promise<void>;
  fetchUserPropertyById: (params: {
    userId: Profiles["Row"]["profile_id"];
    propertyId: PropertiesWithAllRelations["property_id"];
  }) => Promise<void>;
};

export type PropertiesStore = PropertiesState & PropertiesActions;

const initialPropertiesState: PropertiesState = {
  currentSearchProperties: [],
  userProperties: [],
  userPropertiesByMandateId: [],

  selectedProperty: null,

  isUserPropertiesLoading: true,
  isUserPropertiesByMandateIdLoading: true,
  isSelectedPropertyLoading: true,

  currentPropertyTabIndex: 0,

  propertyManagementTransferForm: {
    ...INTIAL_PROPERTY_MANAGEMENT_TRANSFER_FORM_DATA,
  },
  propertyManagementTransferDocuments: {
    legal_representatives_mandate: null,
    title_deeds_mandate: null,
    other_document_mandate: null,
  },
};

export const usePropertiesStore = create<PropertiesStore>()(
  devtools(
    (set) => ({
      // STATES/GETTERS - Use for generic get logic
      ...initialPropertiesState,

      // ACTIONS/SETTERS - Use for custom/specific set logic
      setCurrentSearchProperties: (currentSearchProperties: PropertiesWithAllRelations[]) => {
        set({ currentSearchProperties });
      },

      setUserProperties: (userProperties: PropertiesWithAllRelations[]) => {
        set({ userProperties });
      },

      setUserPropertiesByMandateId: (userPropertiesByMandateId: Properties["Row"][]) => {
        set({ userPropertiesByMandateId });
      },

      // setCurrentSelectedProperty: (selectedProperty: PropertiesWithAllRelations) => {
      setSelectedProperty: (selectedProperty: PropertiesWithAllRelations) => {
        set({ selectedProperty });
      },

      setPropertyManagementTransferForm: (propertyManagementTransferForm: PropertyManagementTransferForm) => {
        set({ propertyManagementTransferForm });
      },

      setPropertyManagementTransferDocuments: (
        propertyManagementTransferDocuments: PropertyManagementTransferDocuments,
      ) => {
        set({ propertyManagementTransferDocuments });
      },

      setCurrentPropertyTabIndex: (currentPropertyTabIndex: number) => {
        set({ currentPropertyTabIndex });
      },

      // SIDE-EFFECTS - Use for async logic/logic while setting/altering state
      fetchPropertiesByCoords: async (params: { lat: number; lon: number }) => {
        // TODO - Fetch properties by coords (bounds)
      },

      fetchPropertyByWebpageSlug: async (params: { webpageSlug: string }) => {
        // TODO - Fetch property by webpage slug
      },

      fetchUserProperties: async (params: { userId: Profiles["Row"]["profile_id"] }) => {
        set({ isUserPropertiesLoading: true });

        const _properties = await propertiesServiceClient
          .getUserPropertiesWithAllRelations({ userId: params.userId })
          .catch(() => {
            set({ isUserPropertiesLoading: false });
            return [];
          });

        if (!_properties || _properties.length === 0) {
          set({ isUserPropertiesLoading: false });
          return console.warn("No properties found with this id found for this user");
        }

        set({ userProperties: _properties, isUserPropertiesLoading: false });
      },

      fetchUserPropertiesByMandateId: async (params: {
        userId: Profiles["Row"]["profile_id"];
        // mandateId: Profiles["Row"]["last_mandate_id"];
      }) => {
        set({ isUserPropertiesByMandateIdLoading: true });

        console.log("fetchUserPropertiesByMandateId -> params", params);

        if (!params.userId) {
          set({ isUserPropertiesByMandateIdLoading: false });
          return console.warn("Unable to retrieve user properties by mandate id: missing params");
        }

        const _propertiesByMandateId = await propertiesServiceClient
          .getUserPropertiesByMandateId({
            userId: params.userId,
            // mandateId: params.mandateId,
          })
          .catch(() => {
            set({ isUserPropertiesByMandateIdLoading: false });
            return [];
          });

        if (!_propertiesByMandateId || _propertiesByMandateId.length === 0) {
          set({ isUserPropertiesByMandateIdLoading: false });
          return console.warn("No properties found with this id found for this user");
        }

        console.log("properties by mandate id", _propertiesByMandateId);

        set({ userPropertiesByMandateId: _propertiesByMandateId, isUserPropertiesByMandateIdLoading: false });
      },

      // fetchPropertyByReference: async (params: {
      //   userId: Profiles["Row"]["profile_id"];
      //   propertyId: PropertiesWithAllRelations["property_id"];
      // }) => {},

      fetchUserPropertyById: async (params: {
        userId: Profiles["Row"]["profile_id"];
        propertyId: PropertiesWithAllRelations["property_id"];
      }) => {
        set({ isSelectedPropertyLoading: true });

        console.log("fetchUserPropertyById");

        const _selectedProperty = await propertiesServiceClient
          .getUserPropertiesByIdWithAllRelations({
            propertyId: params.propertyId,
            userId: params.userId,
          })
          .catch(() => {
            set({ isSelectedPropertyLoading: false });
            return null;
          });

        if (!_selectedProperty) {
          return console.warn("No property found with this id found for this user");
        }

        const _propertyManagementTransferForm: PropertyManagementTransferForm = {
          property_manager_type: _selectedProperty.property_manager_type as PropertyManagerTypes,
          agency_name: _selectedProperty.agency_name || "",
          agency_address: _selectedProperty.agency_address || "",
          agent_fullname: _selectedProperty.agent_fullname || "",
          agent_phone_number: _selectedProperty.agent_phone_number || "",
          agent_email: _selectedProperty.agent_email || "",
          agency_mandate_cancellation_step:
            _selectedProperty.agency_mandate_cancellation_step as AgencyMandateCancellationSteps,
          when_to_contact_previous_agency:
            _selectedProperty.when_to_contact_previous_agency as WhenToContactPreviousAgency,
          when_to_terminate_current_mandate:
            _selectedProperty.when_to_terminate_current_mandate as WhenToTerminateCurrentMandate,
          mandate_signature_date: _selectedProperty.mandate_signature_date || "",
          forget_mandate_signature_date: Boolean(_selectedProperty.forget_mandate_signature_date),
        };

        set({
          selectedProperty: _selectedProperty,
          isSelectedPropertyLoading: false,
          propertyManagementTransferForm: _propertyManagementTransferForm,
        });
      },
    }),
    {
      name: "PropertiesStore",
      store: "PropertiesStore",
    },
  ),
);
