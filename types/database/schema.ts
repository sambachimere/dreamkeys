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
        Relationships: [];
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
        Relationships: [
          {
            foreignKeyName: "applications_property_id_fkey";
            columns: ["property_id"];
            referencedRelation: "properties";
            referencedColumns: ["property_id"];
          },
          {
            foreignKeyName: "applications_tenant_file_id_fkey";
            columns: ["tenant_file_id"];
            referencedRelation: "tenant_files";
            referencedColumns: ["tenant_file_id"];
          }
        ];
      };
      guarantors: {
        Row: {
          additional_informations: string | null;
          company_name: string | null;
          completion_date_of_study: string | null;
          contract_ref: string | null;
          created_at: string | null;
          date_of_birth: string | null;
          date_of_creation: string | null;
          email: string | null;
          file_is_complete: boolean | null;
          firstname: string | null;
          guarantor_id: string;
          guarantor_situation: string | null;
          guarantor_type: string | null;
          identity_card_medias: Json[] | null;
          identity_card_medias_missing: string | null;
          identity_card_status: boolean | null;
          job_start_date: string | null;
          job_start_end: string | null;
          job_title: string | null;
          lastname: string | null;
          nationality: string | null;
          number_of_incomplete_documents: number | null;
          other_document_medias: Json[] | null;
          other_document_medias_missing: string | null;
          other_document_status: boolean | null;
          phone_number: string | null;
          place_of_birth: string | null;
          professional_situation: string | null;
          proof_of_income_medias: Json[] | null;
          proof_of_income_medias_missing: string | null;
          proof_of_income_status: boolean | null;
          proof_of_residence_medias: Json[] | null;
          proof_of_residence_medias_missing: string | null;
          proof_of_residence_status: boolean | null;
          rcs_number: string | null;
          residence_permit_duration: string | null;
          salary: number | null;
          tax_notice_medias: Json[] | null;
          tax_notice_medias_missing: string | null;
          tax_notice_status: boolean | null;
          tenant_id: string;
          thirdparty_name: string | null;
          trial_period: boolean | null;
          warranty_certificate_medias: Json[] | null;
          warranty_certificate_medias_missing: string | null;
          warranty_certificate_status: boolean | null;
          work_certificate_medias: Json[] | null;
          work_certificate_medias_missing: string | null;
          work_certificate_status: boolean | null;
        };
        Insert: {
          additional_informations?: string | null;
          company_name?: string | null;
          completion_date_of_study?: string | null;
          contract_ref?: string | null;
          created_at?: string | null;
          date_of_birth?: string | null;
          date_of_creation?: string | null;
          email?: string | null;
          file_is_complete?: boolean | null;
          firstname?: string | null;
          guarantor_id?: string;
          guarantor_situation?: string | null;
          guarantor_type?: string | null;
          identity_card_medias?: Json[] | null;
          identity_card_medias_missing?: string | null;
          identity_card_status?: boolean | null;
          job_start_date?: string | null;
          job_start_end?: string | null;
          job_title?: string | null;
          lastname?: string | null;
          nationality?: string | null;
          number_of_incomplete_documents?: number | null;
          other_document_medias?: Json[] | null;
          other_document_medias_missing?: string | null;
          other_document_status?: boolean | null;
          phone_number?: string | null;
          place_of_birth?: string | null;
          professional_situation?: string | null;
          proof_of_income_medias?: Json[] | null;
          proof_of_income_medias_missing?: string | null;
          proof_of_income_status?: boolean | null;
          proof_of_residence_medias?: Json[] | null;
          proof_of_residence_medias_missing?: string | null;
          proof_of_residence_status?: boolean | null;
          rcs_number?: string | null;
          residence_permit_duration?: string | null;
          salary?: number | null;
          tax_notice_medias?: Json[] | null;
          tax_notice_medias_missing?: string | null;
          tax_notice_status?: boolean | null;
          tenant_id: string;
          thirdparty_name?: string | null;
          trial_period?: boolean | null;
          warranty_certificate_medias?: Json[] | null;
          warranty_certificate_medias_missing?: string | null;
          warranty_certificate_status?: boolean | null;
          work_certificate_medias?: Json[] | null;
          work_certificate_medias_missing?: string | null;
          work_certificate_status?: boolean | null;
        };
        Update: {
          additional_informations?: string | null;
          company_name?: string | null;
          completion_date_of_study?: string | null;
          contract_ref?: string | null;
          created_at?: string | null;
          date_of_birth?: string | null;
          date_of_creation?: string | null;
          email?: string | null;
          file_is_complete?: boolean | null;
          firstname?: string | null;
          guarantor_id?: string;
          guarantor_situation?: string | null;
          guarantor_type?: string | null;
          identity_card_medias?: Json[] | null;
          identity_card_medias_missing?: string | null;
          identity_card_status?: boolean | null;
          job_start_date?: string | null;
          job_start_end?: string | null;
          job_title?: string | null;
          lastname?: string | null;
          nationality?: string | null;
          number_of_incomplete_documents?: number | null;
          other_document_medias?: Json[] | null;
          other_document_medias_missing?: string | null;
          other_document_status?: boolean | null;
          phone_number?: string | null;
          place_of_birth?: string | null;
          professional_situation?: string | null;
          proof_of_income_medias?: Json[] | null;
          proof_of_income_medias_missing?: string | null;
          proof_of_income_status?: boolean | null;
          proof_of_residence_medias?: Json[] | null;
          proof_of_residence_medias_missing?: string | null;
          proof_of_residence_status?: boolean | null;
          rcs_number?: string | null;
          residence_permit_duration?: string | null;
          salary?: number | null;
          tax_notice_medias?: Json[] | null;
          tax_notice_medias_missing?: string | null;
          tax_notice_status?: boolean | null;
          tenant_id?: string;
          thirdparty_name?: string | null;
          trial_period?: boolean | null;
          warranty_certificate_medias?: Json[] | null;
          warranty_certificate_medias_missing?: string | null;
          warranty_certificate_status?: boolean | null;
          work_certificate_medias?: Json[] | null;
          work_certificate_medias_missing?: string | null;
          work_certificate_status?: boolean | null;
        };
        Relationships: [
          {
            foreignKeyName: "guarantors_tenant_id_fkey";
            columns: ["tenant_id"];
            referencedRelation: "tenants";
            referencedColumns: ["tenant_id"];
          }
        ];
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
        Relationships: [
          {
            foreignKeyName: "interventions_payment_id_fkey";
            columns: ["payment_id"];
            referencedRelation: "payments";
            referencedColumns: ["payment_id"];
          },
          {
            foreignKeyName: "interventions_property_id_fkey";
            columns: ["property_id"];
            referencedRelation: "properties";
            referencedColumns: ["property_id"];
          },
          {
            foreignKeyName: "interventions_tenant_file_id_fkey";
            columns: ["tenant_file_id"];
            referencedRelation: "tenant_files";
            referencedColumns: ["tenant_file_id"];
          }
        ];
      };
      notifications: {
        Row: {
          application_id: number | null;
          created_at: string | null;
          description: string | null;
          gurantor_id: string | null;
          id: string;
          intervention_id: number | null;
          notification_type: string | null;
          payment_id: number | null;
          profile_id: string | null;
          property_document_id: number | null;
          property_id: number | null;
          redirection_text: string | null;
          redirection_url: string | null;
          tenant_file_id: number | null;
          tenant_id: string | null;
        };
        Insert: {
          application_id?: number | null;
          created_at?: string | null;
          description?: string | null;
          gurantor_id?: string | null;
          id: string;
          intervention_id?: number | null;
          notification_type?: string | null;
          payment_id?: number | null;
          profile_id?: string | null;
          property_document_id?: number | null;
          property_id?: number | null;
          redirection_text?: string | null;
          redirection_url?: string | null;
          tenant_file_id?: number | null;
          tenant_id?: string | null;
        };
        Update: {
          application_id?: number | null;
          created_at?: string | null;
          description?: string | null;
          gurantor_id?: string | null;
          id?: string;
          intervention_id?: number | null;
          notification_type?: string | null;
          payment_id?: number | null;
          profile_id?: string | null;
          property_document_id?: number | null;
          property_id?: number | null;
          redirection_text?: string | null;
          redirection_url?: string | null;
          tenant_file_id?: number | null;
          tenant_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "notifications_application_id_fkey";
            columns: ["application_id"];
            referencedRelation: "applications";
            referencedColumns: ["application_id"];
          },
          {
            foreignKeyName: "notifications_gurantor_id_fkey";
            columns: ["gurantor_id"];
            referencedRelation: "guarantors";
            referencedColumns: ["guarantor_id"];
          },
          {
            foreignKeyName: "notifications_intervention_id_fkey";
            columns: ["intervention_id"];
            referencedRelation: "interventions";
            referencedColumns: ["intervention_id"];
          },
          {
            foreignKeyName: "notifications_payment_id_fkey";
            columns: ["payment_id"];
            referencedRelation: "payments";
            referencedColumns: ["payment_id"];
          },
          {
            foreignKeyName: "notifications_profile_id_fkey";
            columns: ["profile_id"];
            referencedRelation: "profiles";
            referencedColumns: ["profile_id"];
          },
          {
            foreignKeyName: "notifications_property_document_id_fkey";
            columns: ["property_document_id"];
            referencedRelation: "properties_documents";
            referencedColumns: ["property_documents_id"];
          },
          {
            foreignKeyName: "notifications_property_id_fkey";
            columns: ["property_id"];
            referencedRelation: "properties";
            referencedColumns: ["property_id"];
          },
          {
            foreignKeyName: "notifications_tenant_file_id_fkey";
            columns: ["tenant_file_id"];
            referencedRelation: "tenant_files";
            referencedColumns: ["tenant_file_id"];
          },
          {
            foreignKeyName: "notifications_tenant_id_fkey";
            columns: ["tenant_id"];
            referencedRelation: "tenants";
            referencedColumns: ["tenant_id"];
          }
        ];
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
        Relationships: [
          {
            foreignKeyName: "payments_property_id_fkey";
            columns: ["property_id"];
            referencedRelation: "properties";
            referencedColumns: ["property_id"];
          },
          {
            foreignKeyName: "payments_tenant_file_id_fkey";
            columns: ["tenant_file_id"];
            referencedRelation: "tenant_files";
            referencedColumns: ["tenant_file_id"];
          }
        ];
      };
      profile_settings: {
        Row: {
          alerts_admin_documents_email: boolean | null;
          alerts_admin_documents_push: boolean | null;
          alerts_avantages_email: boolean | null;
          alerts_avantages_push: boolean | null;
          alerts_finances_email: boolean | null;
          alerts_finances_push: boolean | null;
          alerts_finances_sms: boolean | null;
          alerts_incidents_email: boolean | null;
          alerts_incidents_push: boolean | null;
          alerts_incidents_sms: boolean | null;
          alerts_property_email: boolean | null;
          alerts_property_push: boolean | null;
          alerts_settings_email: boolean | null;
          alerts_settings_push: boolean | null;
          alerts_tenant_search_email: boolean | null;
          alerts_tenant_search_push: boolean | null;
          alerts_tenant_search_sms: boolean | null;
          created_at: string | null;
          id: number;
          profile_id: string | null;
        };
        Insert: {
          alerts_admin_documents_email?: boolean | null;
          alerts_admin_documents_push?: boolean | null;
          alerts_avantages_email?: boolean | null;
          alerts_avantages_push?: boolean | null;
          alerts_finances_email?: boolean | null;
          alerts_finances_push?: boolean | null;
          alerts_finances_sms?: boolean | null;
          alerts_incidents_email?: boolean | null;
          alerts_incidents_push?: boolean | null;
          alerts_incidents_sms?: boolean | null;
          alerts_property_email?: boolean | null;
          alerts_property_push?: boolean | null;
          alerts_settings_email?: boolean | null;
          alerts_settings_push?: boolean | null;
          alerts_tenant_search_email?: boolean | null;
          alerts_tenant_search_push?: boolean | null;
          alerts_tenant_search_sms?: boolean | null;
          created_at?: string | null;
          id?: number;
          profile_id?: string | null;
        };
        Update: {
          alerts_admin_documents_email?: boolean | null;
          alerts_admin_documents_push?: boolean | null;
          alerts_avantages_email?: boolean | null;
          alerts_avantages_push?: boolean | null;
          alerts_finances_email?: boolean | null;
          alerts_finances_push?: boolean | null;
          alerts_finances_sms?: boolean | null;
          alerts_incidents_email?: boolean | null;
          alerts_incidents_push?: boolean | null;
          alerts_incidents_sms?: boolean | null;
          alerts_property_email?: boolean | null;
          alerts_property_push?: boolean | null;
          alerts_settings_email?: boolean | null;
          alerts_settings_push?: boolean | null;
          alerts_tenant_search_email?: boolean | null;
          alerts_tenant_search_push?: boolean | null;
          alerts_tenant_search_sms?: boolean | null;
          created_at?: string | null;
          id?: number;
          profile_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "profile_settings_profile_id_fkey";
            columns: ["profile_id"];
            referencedRelation: "profiles";
            referencedColumns: ["profile_id"];
          }
        ];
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
        Relationships: [
          {
            foreignKeyName: "profiles_profile_id_fkey";
            columns: ["profile_id"];
            referencedRelation: "users";
            referencedColumns: ["id"];
          }
        ];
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
        Relationships: [
          {
            foreignKeyName: "properties_owner_id_fkey";
            columns: ["owner_id"];
            referencedRelation: "profiles";
            referencedColumns: ["profile_id"];
          }
        ];
      };
      properties_documents: {
        Row: {
          asbestos_diagnosis_private_parts_details: string | null;
          asbestos_diagnosis_private_parts_path: string | null;
          asbestos_diagnosis_private_parts_status: boolean | null;
          asbestos_diagnosis_private_parts_updated_at: string | null;
          certificate_of_actual_living_space_details: string | null;
          certificate_of_actual_living_space_path: string | null;
          certificate_of_actual_living_space_status: boolean | null;
          certificate_of_actual_living_space_updated_at: string | null;
          condition_of_interior_electrical_installations_details: string | null;
          condition_of_interior_electrical_installations_path: string | null;
          condition_of_interior_electrical_installations_status: boolean | null;
          condition_of_interior_electrical_installations_updated_at: string | null;
          created_at: string | null;
          current_lease_details: string | null;
          current_lease_path: string | null;
          current_lease_status: boolean | null;
          current_lease_updated_at: string | null;
          energy_diagnostic_details: string | null;
          energy_diagnostic_path: string | null;
          energy_diagnostic_status: string | null;
          energy_diagnostic_updated_at: string | null;
          housing_insurance_details: string | null;
          housing_insurance_path: string | null;
          housing_insurance_status: boolean | null;
          housing_insurance_updated_at: string | null;
          kbis_details: string | null;
          kbis_path: string | null;
          kbis_status: boolean | null;
          kbis_updated_at: string | null;
          last_call_for_funds_details: string | null;
          last_call_for_funds_path: string | null;
          last_call_for_funds_status: boolean | null;
          last_call_for_funds_updated_at: string | null;
          last_property_tax_details: string | null;
          last_property_tax_path: string | null;
          last_property_tax_status: boolean | null;
          last_property_tax_updated_at: string | null;
          last_statement_of_charges_details: string | null;
          last_statement_of_charges_path: string | null;
          last_statement_of_charges_status: boolean | null;
          last_statement_of_charges_updated_at: string | null;
          lead_exposure_risk_report_details: string | null;
          lead_exposure_risk_report_path: string | null;
          lead_exposure_risk_report_status: boolean | null;
          lead_exposure_risk_report_updated_at: string | null;
          management_mandate_details: string | null;
          management_mandate_path: string | null;
          management_mandate_status: boolean | null;
          management_mandate_updated_at: string | null;
          owner_identity_card_details: string | null;
          owner_identity_card_path: string | null;
          owner_identity_card_status: boolean | null;
          owner_identity_card_updated_at: string | null;
          owner_rib_details: string | null;
          owner_rib_path: string | null;
          owner_rib_status: boolean | null;
          owner_rib_updated_at: string | null;
          property_documents_id: number;
          property_id: number;
          rules_of_co_ownership_details: string | null;
          rules_of_co_ownership_path: string | null;
          rules_of_co_ownership_status: boolean | null;
          rules_of_co_ownership_updated_at: string | null;
          sci_path: string | null;
          sci_status: boolean | null;
          sci_status_details: string | null;
          sci_status_updated_at: string | null;
          state_of_interior_gas_installations_details: string | null;
          state_of_interior_gas_installations_path: string | null;
          state_of_interior_gas_installations_status: boolean | null;
          state_of_interior_gas_installations_updated_at: string | null;
          state_of_risks_and_pollution_details: string | null;
          state_of_risks_and_pollution_path: string | null;
          state_of_risks_and_pollution_status: boolean | null;
          state_of_risks_and_pollution_updated_at: string | null;
          title_deed_details: string | null;
          title_deed_path: string | null;
          title_deed_status: boolean | null;
          title_deed_updated_at: string | null;
        };
        Insert: {
          asbestos_diagnosis_private_parts_details?: string | null;
          asbestos_diagnosis_private_parts_path?: string | null;
          asbestos_diagnosis_private_parts_status?: boolean | null;
          asbestos_diagnosis_private_parts_updated_at?: string | null;
          certificate_of_actual_living_space_details?: string | null;
          certificate_of_actual_living_space_path?: string | null;
          certificate_of_actual_living_space_status?: boolean | null;
          certificate_of_actual_living_space_updated_at?: string | null;
          condition_of_interior_electrical_installations_details?: string | null;
          condition_of_interior_electrical_installations_path?: string | null;
          condition_of_interior_electrical_installations_status?: boolean | null;
          condition_of_interior_electrical_installations_updated_at?: string | null;
          created_at?: string | null;
          current_lease_details?: string | null;
          current_lease_path?: string | null;
          current_lease_status?: boolean | null;
          current_lease_updated_at?: string | null;
          energy_diagnostic_details?: string | null;
          energy_diagnostic_path?: string | null;
          energy_diagnostic_status?: string | null;
          energy_diagnostic_updated_at?: string | null;
          housing_insurance_details?: string | null;
          housing_insurance_path?: string | null;
          housing_insurance_status?: boolean | null;
          housing_insurance_updated_at?: string | null;
          kbis_details?: string | null;
          kbis_path?: string | null;
          kbis_status?: boolean | null;
          kbis_updated_at?: string | null;
          last_call_for_funds_details?: string | null;
          last_call_for_funds_path?: string | null;
          last_call_for_funds_status?: boolean | null;
          last_call_for_funds_updated_at?: string | null;
          last_property_tax_details?: string | null;
          last_property_tax_path?: string | null;
          last_property_tax_status?: boolean | null;
          last_property_tax_updated_at?: string | null;
          last_statement_of_charges_details?: string | null;
          last_statement_of_charges_path?: string | null;
          last_statement_of_charges_status?: boolean | null;
          last_statement_of_charges_updated_at?: string | null;
          lead_exposure_risk_report_details?: string | null;
          lead_exposure_risk_report_path?: string | null;
          lead_exposure_risk_report_status?: boolean | null;
          lead_exposure_risk_report_updated_at?: string | null;
          management_mandate_details?: string | null;
          management_mandate_path?: string | null;
          management_mandate_status?: boolean | null;
          management_mandate_updated_at?: string | null;
          owner_identity_card_details?: string | null;
          owner_identity_card_path?: string | null;
          owner_identity_card_status?: boolean | null;
          owner_identity_card_updated_at?: string | null;
          owner_rib_details?: string | null;
          owner_rib_path?: string | null;
          owner_rib_status?: boolean | null;
          owner_rib_updated_at?: string | null;
          property_documents_id?: number;
          property_id?: number;
          rules_of_co_ownership_details?: string | null;
          rules_of_co_ownership_path?: string | null;
          rules_of_co_ownership_status?: boolean | null;
          rules_of_co_ownership_updated_at?: string | null;
          sci_path?: string | null;
          sci_status?: boolean | null;
          sci_status_details?: string | null;
          sci_status_updated_at?: string | null;
          state_of_interior_gas_installations_details?: string | null;
          state_of_interior_gas_installations_path?: string | null;
          state_of_interior_gas_installations_status?: boolean | null;
          state_of_interior_gas_installations_updated_at?: string | null;
          state_of_risks_and_pollution_details?: string | null;
          state_of_risks_and_pollution_path?: string | null;
          state_of_risks_and_pollution_status?: boolean | null;
          state_of_risks_and_pollution_updated_at?: string | null;
          title_deed_details?: string | null;
          title_deed_path?: string | null;
          title_deed_status?: boolean | null;
          title_deed_updated_at?: string | null;
        };
        Update: {
          asbestos_diagnosis_private_parts_details?: string | null;
          asbestos_diagnosis_private_parts_path?: string | null;
          asbestos_diagnosis_private_parts_status?: boolean | null;
          asbestos_diagnosis_private_parts_updated_at?: string | null;
          certificate_of_actual_living_space_details?: string | null;
          certificate_of_actual_living_space_path?: string | null;
          certificate_of_actual_living_space_status?: boolean | null;
          certificate_of_actual_living_space_updated_at?: string | null;
          condition_of_interior_electrical_installations_details?: string | null;
          condition_of_interior_electrical_installations_path?: string | null;
          condition_of_interior_electrical_installations_status?: boolean | null;
          condition_of_interior_electrical_installations_updated_at?: string | null;
          created_at?: string | null;
          current_lease_details?: string | null;
          current_lease_path?: string | null;
          current_lease_status?: boolean | null;
          current_lease_updated_at?: string | null;
          energy_diagnostic_details?: string | null;
          energy_diagnostic_path?: string | null;
          energy_diagnostic_status?: string | null;
          energy_diagnostic_updated_at?: string | null;
          housing_insurance_details?: string | null;
          housing_insurance_path?: string | null;
          housing_insurance_status?: boolean | null;
          housing_insurance_updated_at?: string | null;
          kbis_details?: string | null;
          kbis_path?: string | null;
          kbis_status?: boolean | null;
          kbis_updated_at?: string | null;
          last_call_for_funds_details?: string | null;
          last_call_for_funds_path?: string | null;
          last_call_for_funds_status?: boolean | null;
          last_call_for_funds_updated_at?: string | null;
          last_property_tax_details?: string | null;
          last_property_tax_path?: string | null;
          last_property_tax_status?: boolean | null;
          last_property_tax_updated_at?: string | null;
          last_statement_of_charges_details?: string | null;
          last_statement_of_charges_path?: string | null;
          last_statement_of_charges_status?: boolean | null;
          last_statement_of_charges_updated_at?: string | null;
          lead_exposure_risk_report_details?: string | null;
          lead_exposure_risk_report_path?: string | null;
          lead_exposure_risk_report_status?: boolean | null;
          lead_exposure_risk_report_updated_at?: string | null;
          management_mandate_details?: string | null;
          management_mandate_path?: string | null;
          management_mandate_status?: boolean | null;
          management_mandate_updated_at?: string | null;
          owner_identity_card_details?: string | null;
          owner_identity_card_path?: string | null;
          owner_identity_card_status?: boolean | null;
          owner_identity_card_updated_at?: string | null;
          owner_rib_details?: string | null;
          owner_rib_path?: string | null;
          owner_rib_status?: boolean | null;
          owner_rib_updated_at?: string | null;
          property_documents_id?: number;
          property_id?: number;
          rules_of_co_ownership_details?: string | null;
          rules_of_co_ownership_path?: string | null;
          rules_of_co_ownership_status?: boolean | null;
          rules_of_co_ownership_updated_at?: string | null;
          sci_path?: string | null;
          sci_status?: boolean | null;
          sci_status_details?: string | null;
          sci_status_updated_at?: string | null;
          state_of_interior_gas_installations_details?: string | null;
          state_of_interior_gas_installations_path?: string | null;
          state_of_interior_gas_installations_status?: boolean | null;
          state_of_interior_gas_installations_updated_at?: string | null;
          state_of_risks_and_pollution_details?: string | null;
          state_of_risks_and_pollution_path?: string | null;
          state_of_risks_and_pollution_status?: boolean | null;
          state_of_risks_and_pollution_updated_at?: string | null;
          title_deed_details?: string | null;
          title_deed_path?: string | null;
          title_deed_status?: boolean | null;
          title_deed_updated_at?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "properties_documents_property_id_fkey";
            columns: ["property_id"];
            referencedRelation: "properties";
            referencedColumns: ["property_id"];
          }
        ];
      };
      tenant_files: {
        Row: {
          created_at: string | null;
          file_is_complete: boolean | null;
          number_of_adults: number;
          number_of_children: number;
          number_of_roommates: number;
          prefered_move_in_timescope: string | null;
          prefered_rental_duration: string | null;
          previous_city: string | null;
          previous_lessor_email: string | null;
          previous_lessor_firstname: string | null;
          previous_lessor_fullname: string | null;
          previous_lessor_lastname: string | null;
          previous_lessor_phone_number: string | null;
          previous_lessor_type: string | null;
          rental_composition: string | null;
          rental_end_date: string | null;
          rental_start_date: string | null;
          tenant_file_id: number;
          tenant_type: string | null;
          user_id: string;
        };
        Insert: {
          created_at?: string | null;
          file_is_complete?: boolean | null;
          number_of_adults?: number;
          number_of_children?: number;
          number_of_roommates?: number;
          prefered_move_in_timescope?: string | null;
          prefered_rental_duration?: string | null;
          previous_city?: string | null;
          previous_lessor_email?: string | null;
          previous_lessor_firstname?: string | null;
          previous_lessor_fullname?: string | null;
          previous_lessor_lastname?: string | null;
          previous_lessor_phone_number?: string | null;
          previous_lessor_type?: string | null;
          rental_composition?: string | null;
          rental_end_date?: string | null;
          rental_start_date?: string | null;
          tenant_file_id?: number;
          tenant_type?: string | null;
          user_id: string;
        };
        Update: {
          created_at?: string | null;
          file_is_complete?: boolean | null;
          number_of_adults?: number;
          number_of_children?: number;
          number_of_roommates?: number;
          prefered_move_in_timescope?: string | null;
          prefered_rental_duration?: string | null;
          previous_city?: string | null;
          previous_lessor_email?: string | null;
          previous_lessor_firstname?: string | null;
          previous_lessor_fullname?: string | null;
          previous_lessor_lastname?: string | null;
          previous_lessor_phone_number?: string | null;
          previous_lessor_type?: string | null;
          rental_composition?: string | null;
          rental_end_date?: string | null;
          rental_start_date?: string | null;
          tenant_file_id?: number;
          tenant_type?: string | null;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "tenant_files_user_id_fkey";
            columns: ["user_id"];
            referencedRelation: "profiles";
            referencedColumns: ["profile_id"];
          }
        ];
      };
      tenants: {
        Row: {
          additional_informations: string | null;
          company_name: string | null;
          completion_date_of_study: string | null;
          created_at: string | null;
          date_of_birth: string | null;
          date_of_creation: string | null;
          email: string | null;
          file_is_complete: boolean | null;
          firstname: string | null;
          host_identity_card_path: string | null;
          host_identity_card_status: boolean | null;
          identity_card_medias: Json[] | null;
          identity_card_medias_missing: string | null;
          identity_card_path: string | null;
          identity_card_status: boolean | null;
          job_start_date: string | null;
          job_start_end: string | null;
          job_title: string | null;
          lastname: string | null;
          nationality: string | null;
          number_of_incomplete_documents: number | null;
          other_document_medias: Json[] | null;
          other_document_medias_missing: string | null;
          other_document_status: boolean | null;
          phone_number: string | null;
          place_of_birth: string | null;
          professional_situation: string | null;
          proof_of_income_medias: Json[] | null;
          proof_of_income_medias_missing: string | null;
          proof_of_income_path: string | null;
          proof_of_income_status: boolean | null;
          proof_of_residence_medias: Json[] | null;
          proof_of_residence_medias_missing: string | null;
          proof_of_residence_path: string | null;
          proof_of_residence_status: boolean | null;
          rcs_number: string | null;
          residence_permit_duration: string | null;
          salary: number | null;
          tax_notice_medias: Json[] | null;
          tax_notice_medias_missing: string | null;
          tax_notice_path: string | null;
          tax_notice_status: boolean | null;
          tenant_file_id: number;
          tenant_id: string;
          tenant_situation: string | null;
          tenant_type: string;
          trial_period: boolean | null;
          work_certificate_medias: Json[] | null;
          work_certificate_medias_missing: string | null;
          work_certificate_path: string | null;
          work_certificate_status: boolean | null;
        };
        Insert: {
          additional_informations?: string | null;
          company_name?: string | null;
          completion_date_of_study?: string | null;
          created_at?: string | null;
          date_of_birth?: string | null;
          date_of_creation?: string | null;
          email?: string | null;
          file_is_complete?: boolean | null;
          firstname?: string | null;
          host_identity_card_path?: string | null;
          host_identity_card_status?: boolean | null;
          identity_card_medias?: Json[] | null;
          identity_card_medias_missing?: string | null;
          identity_card_path?: string | null;
          identity_card_status?: boolean | null;
          job_start_date?: string | null;
          job_start_end?: string | null;
          job_title?: string | null;
          lastname?: string | null;
          nationality?: string | null;
          number_of_incomplete_documents?: number | null;
          other_document_medias?: Json[] | null;
          other_document_medias_missing?: string | null;
          other_document_status?: boolean | null;
          phone_number?: string | null;
          place_of_birth?: string | null;
          professional_situation?: string | null;
          proof_of_income_medias?: Json[] | null;
          proof_of_income_medias_missing?: string | null;
          proof_of_income_path?: string | null;
          proof_of_income_status?: boolean | null;
          proof_of_residence_medias?: Json[] | null;
          proof_of_residence_medias_missing?: string | null;
          proof_of_residence_path?: string | null;
          proof_of_residence_status?: boolean | null;
          rcs_number?: string | null;
          residence_permit_duration?: string | null;
          salary?: number | null;
          tax_notice_medias?: Json[] | null;
          tax_notice_medias_missing?: string | null;
          tax_notice_path?: string | null;
          tax_notice_status?: boolean | null;
          tenant_file_id: number;
          tenant_id?: string;
          tenant_situation?: string | null;
          tenant_type: string;
          trial_period?: boolean | null;
          work_certificate_medias?: Json[] | null;
          work_certificate_medias_missing?: string | null;
          work_certificate_path?: string | null;
          work_certificate_status?: boolean | null;
        };
        Update: {
          additional_informations?: string | null;
          company_name?: string | null;
          completion_date_of_study?: string | null;
          created_at?: string | null;
          date_of_birth?: string | null;
          date_of_creation?: string | null;
          email?: string | null;
          file_is_complete?: boolean | null;
          firstname?: string | null;
          host_identity_card_path?: string | null;
          host_identity_card_status?: boolean | null;
          identity_card_medias?: Json[] | null;
          identity_card_medias_missing?: string | null;
          identity_card_path?: string | null;
          identity_card_status?: boolean | null;
          job_start_date?: string | null;
          job_start_end?: string | null;
          job_title?: string | null;
          lastname?: string | null;
          nationality?: string | null;
          number_of_incomplete_documents?: number | null;
          other_document_medias?: Json[] | null;
          other_document_medias_missing?: string | null;
          other_document_status?: boolean | null;
          phone_number?: string | null;
          place_of_birth?: string | null;
          professional_situation?: string | null;
          proof_of_income_medias?: Json[] | null;
          proof_of_income_medias_missing?: string | null;
          proof_of_income_path?: string | null;
          proof_of_income_status?: boolean | null;
          proof_of_residence_medias?: Json[] | null;
          proof_of_residence_medias_missing?: string | null;
          proof_of_residence_path?: string | null;
          proof_of_residence_status?: boolean | null;
          rcs_number?: string | null;
          residence_permit_duration?: string | null;
          salary?: number | null;
          tax_notice_medias?: Json[] | null;
          tax_notice_medias_missing?: string | null;
          tax_notice_path?: string | null;
          tax_notice_status?: boolean | null;
          tenant_file_id?: number;
          tenant_id?: string;
          tenant_situation?: string | null;
          tenant_type?: string;
          trial_period?: boolean | null;
          work_certificate_medias?: Json[] | null;
          work_certificate_medias_missing?: string | null;
          work_certificate_path?: string | null;
          work_certificate_status?: boolean | null;
        };
        Relationships: [
          {
            foreignKeyName: "tenants_tenant_file_id_fkey";
            columns: ["tenant_file_id"];
            referencedRelation: "tenant_files";
            referencedColumns: ["tenant_file_id"];
          }
        ];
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
