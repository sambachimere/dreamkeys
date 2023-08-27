export type Mandate = {
  availability_to_discuss: string;
  company_name: string;
  company_postal_address: string;
  execute_contract: boolean;
  housings_infos: string;
  housings_managers: string[];
  most_important_factor: string;
  multiple_housings: boolean;
  num_of_housings: number;
  owner_status: string;
  promotionnal_code: boolean;
  quote_complete_rental_management_service: string;
  quote_tenant_search_service: string;
  quote_unpaid_rent_insurance_service: string;
  siren_number: string;
  special_needs_due_to_situation: string;
  the_promotionnal_code: string;
};

export const INITIAL_MANDATE_FORM_DATA: Mandate = {
  availability_to_discuss: "",
  company_name: "",
  company_postal_address: "",
  execute_contract: true,
  housings_infos: "",
  housings_managers: [],
  most_important_factor: "",
  multiple_housings: false,
  num_of_housings: 2,
  owner_status: "",
  promotionnal_code: false,
  quote_complete_rental_management_service: "",
  quote_tenant_search_service: "",
  quote_unpaid_rent_insurance_service: "",
  siren_number: "",
  special_needs_due_to_situation: "",
  the_promotionnal_code: "",
};
