export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      alerts: {
        Row: {
          alert_filters: Json | null;
          alert_id: number;
          created_at: string | null;
          profile_id: string;
        };
        Insert: {
          alert_filters?: Json | null;
          alert_id?: number;
          created_at?: string | null;
          profile_id: string;
        };
        Update: {
          alert_filters?: Json | null;
          alert_id?: number;
          created_at?: string | null;
          profile_id?: string;
        };
      };
      applications: {
        Row: {
          application_id: number;
          created_at: string | null;
          property_id: number;
          status: string | null;
          tenant_file_id: number;
        };
        Insert: {
          application_id?: number;
          created_at?: string | null;
          property_id: number;
          status?: string | null;
          tenant_file_id: number;
        };
        Update: {
          application_id?: number;
          created_at?: string | null;
          property_id?: number;
          status?: string | null;
          tenant_file_id?: number;
        };
      };
      guarantors: {
        Row: {
          additional_informations: string | null;
          contract_ref: string | null;
          created_at: string | null;
          date_of_birth: string | null;
          email: string | null;
          firstname: string | null;
          guarantor_id: string;
          guarantor_situation: string | null;
          lastname: string | null;
          nationality: string | null;
          phone_number: string | null;
          professional_situation: string | null;
          rcs_number: string | null;
          salary: number | null;
          tenant_id: string;
          type: string | null;
        };
        Insert: {
          additional_informations?: string | null;
          contract_ref?: string | null;
          created_at?: string | null;
          date_of_birth?: string | null;
          email?: string | null;
          firstname?: string | null;
          guarantor_id?: string;
          guarantor_situation?: string | null;
          lastname?: string | null;
          nationality?: string | null;
          phone_number?: string | null;
          professional_situation?: string | null;
          rcs_number?: string | null;
          salary?: number | null;
          tenant_id: string;
          type?: string | null;
        };
        Update: {
          additional_informations?: string | null;
          contract_ref?: string | null;
          created_at?: string | null;
          date_of_birth?: string | null;
          email?: string | null;
          firstname?: string | null;
          guarantor_id?: string;
          guarantor_situation?: string | null;
          lastname?: string | null;
          nationality?: string | null;
          phone_number?: string | null;
          professional_situation?: string | null;
          rcs_number?: string | null;
          salary?: number | null;
          tenant_id?: string;
          type?: string | null;
        };
      };
      interventions: {
        Row: {
          cause: string;
          created_at: string | null;
          intervention_bill_owner_validation: boolean | null;
          intervention_bill_path: string | null;
          intervention_bill_status: boolean | null;
          intervention_datetime: string | null;
          intervention_id: number;
          intervention_medias: Json[] | null;
          intervention_status: boolean | null;
          intervention_type: string;
          payment_id: number | null;
          payment_status: boolean | null;
          property_id: number;
          quotation_owner_validation: boolean | null;
          quotation_path: string | null;
          quotation_status: boolean | null;
          review_status: boolean | null;
          tenant_file_id: number | null;
        };
        Insert: {
          cause: string;
          created_at?: string | null;
          intervention_bill_owner_validation?: boolean | null;
          intervention_bill_path?: string | null;
          intervention_bill_status?: boolean | null;
          intervention_datetime?: string | null;
          intervention_id?: number;
          intervention_medias?: Json[] | null;
          intervention_status?: boolean | null;
          intervention_type: string;
          payment_id?: number | null;
          payment_status?: boolean | null;
          property_id: number;
          quotation_owner_validation?: boolean | null;
          quotation_path?: string | null;
          quotation_status?: boolean | null;
          review_status?: boolean | null;
          tenant_file_id?: number | null;
        };
        Update: {
          cause?: string;
          created_at?: string | null;
          intervention_bill_owner_validation?: boolean | null;
          intervention_bill_path?: string | null;
          intervention_bill_status?: boolean | null;
          intervention_datetime?: string | null;
          intervention_id?: number;
          intervention_medias?: Json[] | null;
          intervention_status?: boolean | null;
          intervention_type?: string;
          payment_id?: number | null;
          payment_status?: boolean | null;
          property_id?: number;
          quotation_owner_validation?: boolean | null;
          quotation_path?: string | null;
          quotation_status?: boolean | null;
          review_status?: boolean | null;
          tenant_file_id?: number | null;
        };
      };
      payments: {
        Row: {
          amount: number;
          created_at: string | null;
          date: string;
          note: string | null;
          payment_id: number;
          property_id: number;
          receiver: string | null;
          sender: string;
          status: string;
          tenant_file_id: number;
          type: string;
        };
        Insert: {
          amount: number;
          created_at?: string | null;
          date: string;
          note?: string | null;
          payment_id?: number;
          property_id: number;
          receiver?: string | null;
          sender: string;
          status: string;
          tenant_file_id: number;
          type: string;
        };
        Update: {
          amount?: number;
          created_at?: string | null;
          date?: string;
          note?: string | null;
          payment_id?: number;
          property_id?: number;
          receiver?: string | null;
          sender?: string;
          status?: string;
          tenant_file_id?: number;
          type?: string;
        };
      };
      profiles: {
        Row: {
          avatar_url: string | null;
          first_name: string | null;
          last_name: string | null;
          profile_id: string;
          type: string | null;
          updated_at: string | null;
        };
        Insert: {
          avatar_url?: string | null;
          first_name?: string | null;
          last_name?: string | null;
          profile_id: string;
          type?: string | null;
          updated_at?: string | null;
        };
        Update: {
          avatar_url?: string | null;
          first_name?: string | null;
          last_name?: string | null;
          profile_id?: string;
          type?: string | null;
          updated_at?: string | null;
        };
      };
      properties: {
        Row: {
          address: string;
          construction_year: number | null;
          created_at: string | null;
          details: string | null;
          floor: string | null;
          floor_count: number | null;
          floor_nb: number | null;
          geo_coords: Json | null;
          has_cellar: boolean | null;
          has_elevator: boolean | null;
          has_garage: boolean;
          has_terrace: boolean | null;
          owner_id: string;
          price: number | null;
          property_id: number;
          property_medias: Json[] | null;
          property_meta: Json | null;
          surface: number | null;
        };
        Insert: {
          address: string;
          construction_year?: number | null;
          created_at?: string | null;
          details?: string | null;
          floor?: string | null;
          floor_count?: number | null;
          floor_nb?: number | null;
          geo_coords?: Json | null;
          has_cellar?: boolean | null;
          has_elevator?: boolean | null;
          has_garage: boolean;
          has_terrace?: boolean | null;
          owner_id: string;
          price?: number | null;
          property_id?: number;
          property_medias?: Json[] | null;
          property_meta?: Json | null;
          surface?: number | null;
        };
        Update: {
          address?: string;
          construction_year?: number | null;
          created_at?: string | null;
          details?: string | null;
          floor?: string | null;
          floor_count?: number | null;
          floor_nb?: number | null;
          geo_coords?: Json | null;
          has_cellar?: boolean | null;
          has_elevator?: boolean | null;
          has_garage?: boolean;
          has_terrace?: boolean | null;
          owner_id?: string;
          price?: number | null;
          property_id?: number;
          property_medias?: Json[] | null;
          property_meta?: Json | null;
          surface?: number | null;
        };
      };
      properties_documents: {
        Row: {
          created_at: string | null;
          energy_diagnostic_path: string | null;
          energy_diagnostic_status: string | null;
          housing_insurance_path: string | null;
          housing_insurance_status: boolean | null;
          kbis_path: string | null;
          kbis_status: boolean | null;
          last_call_for_funds_path: string | null;
          last_call_for_funds_status: boolean | null;
          last_property_tax_path: string | null;
          last_property_tax_status: boolean | null;
          last_statement_of_charges_path: string | null;
          last_statement_of_charges_status: boolean | null;
          owner_identity_card_path: string | null;
          owner_identity_card_status: boolean | null;
          owner_rib_path: string | null;
          owner_rib_status: boolean | null;
          property_documents_id: number;
          property_id: number;
          rules_of_co_ownership_path: string | null;
          rules_of_co_ownership_status: boolean | null;
          sci_path: string | null;
          sci_status: boolean | null;
          title_deed_path: string | null;
          title_deed_status: boolean | null;
        };
        Insert: {
          created_at?: string | null;
          energy_diagnostic_path?: string | null;
          energy_diagnostic_status?: string | null;
          housing_insurance_path?: string | null;
          housing_insurance_status?: boolean | null;
          kbis_path?: string | null;
          kbis_status?: boolean | null;
          last_call_for_funds_path?: string | null;
          last_call_for_funds_status?: boolean | null;
          last_property_tax_path?: string | null;
          last_property_tax_status?: boolean | null;
          last_statement_of_charges_path?: string | null;
          last_statement_of_charges_status?: boolean | null;
          owner_identity_card_path?: string | null;
          owner_identity_card_status?: boolean | null;
          owner_rib_path?: string | null;
          owner_rib_status?: boolean | null;
          property_documents_id?: number;
          property_id?: number;
          rules_of_co_ownership_path?: string | null;
          rules_of_co_ownership_status?: boolean | null;
          sci_path?: string | null;
          sci_status?: boolean | null;
          title_deed_path?: string | null;
          title_deed_status?: boolean | null;
        };
        Update: {
          created_at?: string | null;
          energy_diagnostic_path?: string | null;
          energy_diagnostic_status?: string | null;
          housing_insurance_path?: string | null;
          housing_insurance_status?: boolean | null;
          kbis_path?: string | null;
          kbis_status?: boolean | null;
          last_call_for_funds_path?: string | null;
          last_call_for_funds_status?: boolean | null;
          last_property_tax_path?: string | null;
          last_property_tax_status?: boolean | null;
          last_statement_of_charges_path?: string | null;
          last_statement_of_charges_status?: boolean | null;
          owner_identity_card_path?: string | null;
          owner_identity_card_status?: boolean | null;
          owner_rib_path?: string | null;
          owner_rib_status?: boolean | null;
          property_documents_id?: number;
          property_id?: number;
          rules_of_co_ownership_path?: string | null;
          rules_of_co_ownership_status?: boolean | null;
          sci_path?: string | null;
          sci_status?: boolean | null;
          title_deed_path?: string | null;
          title_deed_status?: boolean | null;
        };
      };
      tenant_files: {
        Row: {
          created_at: string | null;
          prefered_move_in_timescope: string | null;
          previous_city: string | null;
          previous_lessor_email: string | null;
          previous_lessor_fullname: string | null;
          previous_lessor_phone_number: string | null;
          previous_lessor_type: string | null;
          rental_end_date: string | null;
          rental_start_date: string;
          tenant_file_id: number;
          tenant_type: string | null;
          user_id: string;
        };
        Insert: {
          created_at?: string | null;
          prefered_move_in_timescope?: string | null;
          previous_city?: string | null;
          previous_lessor_email?: string | null;
          previous_lessor_fullname?: string | null;
          previous_lessor_phone_number?: string | null;
          previous_lessor_type?: string | null;
          rental_end_date?: string | null;
          rental_start_date: string;
          tenant_file_id?: number;
          tenant_type?: string | null;
          user_id: string;
        };
        Update: {
          created_at?: string | null;
          prefered_move_in_timescope?: string | null;
          previous_city?: string | null;
          previous_lessor_email?: string | null;
          previous_lessor_fullname?: string | null;
          previous_lessor_phone_number?: string | null;
          previous_lessor_type?: string | null;
          rental_end_date?: string | null;
          rental_start_date?: string;
          tenant_file_id?: number;
          tenant_type?: string | null;
          user_id?: string;
        };
      };
      tenants: {
        Row: {
          additional_informations: string | null;
          created_at: string | null;
          date_of_birth: string | null;
          email: string | null;
          employer_name: string | null;
          firstname: string;
          host_identity_card_path: string | null;
          host_identity_card_status: boolean | null;
          identity_card_path: string | null;
          identity_card_status: boolean | null;
          job_start_date: string | null;
          job_title: string | null;
          lastname: string | null;
          nationality: string | null;
          phone_number: string | null;
          place_of_birth: string | null;
          professional_situation: string;
          proof_of_income_path: string | null;
          proof_of_income_status: boolean | null;
          proof_of_residence_path: string | null;
          proof_of_residence_status: boolean | null;
          salary: number | null;
          tax_notice_path: string | null;
          tax_notice_status: boolean | null;
          tenant_file_id: number;
          tenant_id: string;
          tenant_situation: string | null;
          tenant_type: string;
          work_certificate_path: string | null;
          work_certificate_status: boolean | null;
        };
        Insert: {
          additional_informations?: string | null;
          created_at?: string | null;
          date_of_birth?: string | null;
          email?: string | null;
          employer_name?: string | null;
          firstname: string;
          host_identity_card_path?: string | null;
          host_identity_card_status?: boolean | null;
          identity_card_path?: string | null;
          identity_card_status?: boolean | null;
          job_start_date?: string | null;
          job_title?: string | null;
          lastname?: string | null;
          nationality?: string | null;
          phone_number?: string | null;
          place_of_birth?: string | null;
          professional_situation: string;
          proof_of_income_path?: string | null;
          proof_of_income_status?: boolean | null;
          proof_of_residence_path?: string | null;
          proof_of_residence_status?: boolean | null;
          salary?: number | null;
          tax_notice_path?: string | null;
          tax_notice_status?: boolean | null;
          tenant_file_id: number;
          tenant_id?: string;
          tenant_situation?: string | null;
          tenant_type: string;
          work_certificate_path?: string | null;
          work_certificate_status?: boolean | null;
        };
        Update: {
          additional_informations?: string | null;
          created_at?: string | null;
          date_of_birth?: string | null;
          email?: string | null;
          employer_name?: string | null;
          firstname?: string;
          host_identity_card_path?: string | null;
          host_identity_card_status?: boolean | null;
          identity_card_path?: string | null;
          identity_card_status?: boolean | null;
          job_start_date?: string | null;
          job_title?: string | null;
          lastname?: string | null;
          nationality?: string | null;
          phone_number?: string | null;
          place_of_birth?: string | null;
          professional_situation?: string;
          proof_of_income_path?: string | null;
          proof_of_income_status?: boolean | null;
          proof_of_residence_path?: string | null;
          proof_of_residence_status?: boolean | null;
          salary?: number | null;
          tax_notice_path?: string | null;
          tax_notice_status?: boolean | null;
          tenant_file_id?: number;
          tenant_id?: string;
          tenant_situation?: string | null;
          tenant_type?: string;
          work_certificate_path?: string | null;
          work_certificate_status?: boolean | null;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      delete_avatar: {
        Args: {
          avatar_url: string;
        };
        Returns: Record<string, unknown>;
      };
      delete_storage_object: {
        Args: {
          bucket: string;
          object: string;
        };
        Returns: Record<string, unknown>;
      };
      get_user_annual_profit_by_datetime: {
        Args: {
          p_user_id: string;
          p_start_datetime: string;
          p_end_datetime: string;
        };
        Returns: {
          month: string;
          total_profit: number;
        }[];
      };
      get_user_annually_profit: {
        Args: {
          p_user_id: string;
          p_year: string;
        };
        Returns: {
          date: string;
          profit: number;
        }[];
      };
      get_user_current_application_count: {
        Args: {
          p_user_id: string;
        };
        Returns: number;
      };
      get_user_current_intervention_count: {
        Args: {
          p_user_id: string;
        };
        Returns: number;
      };
      get_user_gains: {
        Args: {
          p_user_id: string;
        };
        Returns: {
          date: string;
          amount: number;
          status: string;
          type: string;
          sender: string;
          note: string;
        }[];
      };
      get_user_monthly_gains: {
        Args: {
          p_user_id: string;
          p_month: string;
        };
        Returns: {
          date: string;
          gains: number;
        }[];
      };
      get_user_monthly_gains_by_property: {
        Args: {
          p_user_id: string;
          p_month: string;
          p_property_id: number;
        };
        Returns: {
          date: string;
          gains: number;
        }[];
      };
      get_user_monthly_profit: {
        Args: {
          p_user_id: string;
          p_month: string;
        };
        Returns: {
          date: string;
          profit: number;
        }[];
      };
      get_user_monthly_profit_by_datetime: {
        Args: {
          p_user_id: string;
          p_start_datetime: string;
          p_end_datetime: string;
        };
        Returns: {
          month: string;
          total_profit: number;
        }[];
      };
      get_user_monthly_profit_by_property: {
        Args: {
          p_user_id: string;
          p_month: string;
          p_property_id: number;
        };
        Returns: {
          date: string;
          profit: number;
        }[];
      };
      get_user_profile: {
        Args: {
          p_user_id: string;
        };
        Returns: {
          profile_id: string;
          updated_at: string;
          type: string;
          first_name: string;
          last_name: string;
          avatar_url: string;
          email: string;
          raw_user_meta_data: Json;
        }[];
      };
      get_user_properties_payments_by_month: {
        Args: {
          p_user_id: string;
          p_month: string;
        };
        Returns: {
          total_amount: number;
          date: string;
          payment_type: string;
        }[];
      };
      get_user_spendings: {
        Args: {
          p_user_id: string;
        };
        Returns: {
          date: string;
          amount: number;
          status: string;
          type: string;
          sender: string;
          note: string;
        }[];
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      user_property_payments_by_month: {
        total_amount: number;
        date: string;
        payment_type: string;
      };
    };
  };
}
