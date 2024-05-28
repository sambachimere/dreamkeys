export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      alerts: {
        Row: {
          alert_filters: Json | null
          alert_id: number
          created_at: string | null
          profile_id: string
        }
        Insert: {
          alert_filters?: Json | null
          alert_id?: number
          created_at?: string | null
          profile_id: string
        }
        Update: {
          alert_filters?: Json | null
          alert_id?: number
          created_at?: string | null
          profile_id?: string
        }
        Relationships: []
      }
      applications: {
        Row: {
          application_id: number
          created_at: string | null
          lease_document_metadata: Json | null
          name: string | null
          property_id: number
          rental_end_date: string | null
          rental_start_date: string | null
          show_to_owner: boolean | null
          status: string | null
          tenant_file_id: number
        }
        Insert: {
          application_id?: number
          created_at?: string | null
          lease_document_metadata?: Json | null
          name?: string | null
          property_id: number
          rental_end_date?: string | null
          rental_start_date?: string | null
          show_to_owner?: boolean | null
          status?: string | null
          tenant_file_id: number
        }
        Update: {
          application_id?: number
          created_at?: string | null
          lease_document_metadata?: Json | null
          name?: string | null
          property_id?: number
          rental_end_date?: string | null
          rental_start_date?: string | null
          show_to_owner?: boolean | null
          status?: string | null
          tenant_file_id?: number
        }
        Relationships: [
          {
            foreignKeyName: "applications_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["property_id"]
          },
          {
            foreignKeyName: "applications_tenant_file_id_fkey"
            columns: ["tenant_file_id"]
            isOneToOne: false
            referencedRelation: "tenant_files"
            referencedColumns: ["tenant_file_id"]
          },
        ]
      }
      guarantors: {
        Row: {
          additional_informations: string | null
          company_name: string | null
          completion_date_of_study: string | null
          contract_ref: string | null
          created_at: string | null
          date_of_birth: string | null
          date_of_creation: string | null
          documents_rejects_reasons: Json | null
          email: string | null
          file_is_complete: boolean | null
          firstname: string | null
          guarantor_id: string
          guarantor_situation: string | null
          guarantor_type: string | null
          identity_card_medias: Json[] | null
          identity_card_medias_missing: string | null
          identity_card_status: boolean | null
          job_start_date: string | null
          job_start_end: string | null
          job_title: string | null
          lastname: string | null
          nationality: string | null
          number_of_incomplete_documents: number | null
          other_document_medias: Json[] | null
          other_document_medias_missing: string | null
          other_document_status: boolean | null
          phone_number: string | null
          place_of_birth: string | null
          professional_situation: string | null
          proof_of_income_medias: Json[] | null
          proof_of_income_medias_missing: string | null
          proof_of_income_status: boolean | null
          proof_of_residence_medias: Json[] | null
          proof_of_residence_medias_missing: string | null
          proof_of_residence_status: boolean | null
          rcs_number: string | null
          residence_permit_duration: string | null
          salary: number | null
          tax_notice_medias: Json[] | null
          tax_notice_medias_missing: string | null
          tax_notice_status: boolean | null
          tenant_id: string
          thirdparty_name: string | null
          trial_period: boolean | null
          warranty_certificate_medias: Json[] | null
          warranty_certificate_medias_missing: string | null
          warranty_certificate_status: boolean | null
          work_certificate_medias: Json[] | null
          work_certificate_medias_missing: string | null
          work_certificate_status: boolean | null
        }
        Insert: {
          additional_informations?: string | null
          company_name?: string | null
          completion_date_of_study?: string | null
          contract_ref?: string | null
          created_at?: string | null
          date_of_birth?: string | null
          date_of_creation?: string | null
          documents_rejects_reasons?: Json | null
          email?: string | null
          file_is_complete?: boolean | null
          firstname?: string | null
          guarantor_id?: string
          guarantor_situation?: string | null
          guarantor_type?: string | null
          identity_card_medias?: Json[] | null
          identity_card_medias_missing?: string | null
          identity_card_status?: boolean | null
          job_start_date?: string | null
          job_start_end?: string | null
          job_title?: string | null
          lastname?: string | null
          nationality?: string | null
          number_of_incomplete_documents?: number | null
          other_document_medias?: Json[] | null
          other_document_medias_missing?: string | null
          other_document_status?: boolean | null
          phone_number?: string | null
          place_of_birth?: string | null
          professional_situation?: string | null
          proof_of_income_medias?: Json[] | null
          proof_of_income_medias_missing?: string | null
          proof_of_income_status?: boolean | null
          proof_of_residence_medias?: Json[] | null
          proof_of_residence_medias_missing?: string | null
          proof_of_residence_status?: boolean | null
          rcs_number?: string | null
          residence_permit_duration?: string | null
          salary?: number | null
          tax_notice_medias?: Json[] | null
          tax_notice_medias_missing?: string | null
          tax_notice_status?: boolean | null
          tenant_id: string
          thirdparty_name?: string | null
          trial_period?: boolean | null
          warranty_certificate_medias?: Json[] | null
          warranty_certificate_medias_missing?: string | null
          warranty_certificate_status?: boolean | null
          work_certificate_medias?: Json[] | null
          work_certificate_medias_missing?: string | null
          work_certificate_status?: boolean | null
        }
        Update: {
          additional_informations?: string | null
          company_name?: string | null
          completion_date_of_study?: string | null
          contract_ref?: string | null
          created_at?: string | null
          date_of_birth?: string | null
          date_of_creation?: string | null
          documents_rejects_reasons?: Json | null
          email?: string | null
          file_is_complete?: boolean | null
          firstname?: string | null
          guarantor_id?: string
          guarantor_situation?: string | null
          guarantor_type?: string | null
          identity_card_medias?: Json[] | null
          identity_card_medias_missing?: string | null
          identity_card_status?: boolean | null
          job_start_date?: string | null
          job_start_end?: string | null
          job_title?: string | null
          lastname?: string | null
          nationality?: string | null
          number_of_incomplete_documents?: number | null
          other_document_medias?: Json[] | null
          other_document_medias_missing?: string | null
          other_document_status?: boolean | null
          phone_number?: string | null
          place_of_birth?: string | null
          professional_situation?: string | null
          proof_of_income_medias?: Json[] | null
          proof_of_income_medias_missing?: string | null
          proof_of_income_status?: boolean | null
          proof_of_residence_medias?: Json[] | null
          proof_of_residence_medias_missing?: string | null
          proof_of_residence_status?: boolean | null
          rcs_number?: string | null
          residence_permit_duration?: string | null
          salary?: number | null
          tax_notice_medias?: Json[] | null
          tax_notice_medias_missing?: string | null
          tax_notice_status?: boolean | null
          tenant_id?: string
          thirdparty_name?: string | null
          trial_period?: boolean | null
          warranty_certificate_medias?: Json[] | null
          warranty_certificate_medias_missing?: string | null
          warranty_certificate_status?: boolean | null
          work_certificate_medias?: Json[] | null
          work_certificate_medias_missing?: string | null
          work_certificate_status?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "guarantors_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["tenant_id"]
          },
        ]
      }
      interventions: {
        Row: {
          cause: string
          created_at: string | null
          intervention_bill_owner_validation: boolean | null
          intervention_bill_path: string | null
          intervention_bill_status: boolean | null
          intervention_datetime: string | null
          intervention_id: number
          intervention_medias: Json[] | null
          intervention_status: boolean | null
          intervention_type: string
          payment_id: number | null
          payment_status: boolean | null
          property_id: number
          quotation_owner_validation: boolean | null
          quotation_path: string | null
          quotation_status: boolean | null
          quotations: Json[] | null
          realisation_medias: Json[] | null
          reject_bill_reason: string | null
          review_status: boolean | null
          tenant_file_id: number | null
        }
        Insert: {
          cause: string
          created_at?: string | null
          intervention_bill_owner_validation?: boolean | null
          intervention_bill_path?: string | null
          intervention_bill_status?: boolean | null
          intervention_datetime?: string | null
          intervention_id?: number
          intervention_medias?: Json[] | null
          intervention_status?: boolean | null
          intervention_type: string
          payment_id?: number | null
          payment_status?: boolean | null
          property_id: number
          quotation_owner_validation?: boolean | null
          quotation_path?: string | null
          quotation_status?: boolean | null
          quotations?: Json[] | null
          realisation_medias?: Json[] | null
          reject_bill_reason?: string | null
          review_status?: boolean | null
          tenant_file_id?: number | null
        }
        Update: {
          cause?: string
          created_at?: string | null
          intervention_bill_owner_validation?: boolean | null
          intervention_bill_path?: string | null
          intervention_bill_status?: boolean | null
          intervention_datetime?: string | null
          intervention_id?: number
          intervention_medias?: Json[] | null
          intervention_status?: boolean | null
          intervention_type?: string
          payment_id?: number | null
          payment_status?: boolean | null
          property_id?: number
          quotation_owner_validation?: boolean | null
          quotation_path?: string | null
          quotation_status?: boolean | null
          quotations?: Json[] | null
          realisation_medias?: Json[] | null
          reject_bill_reason?: string | null
          review_status?: boolean | null
          tenant_file_id?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "interventions_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["payment_id"]
          },
          {
            foreignKeyName: "interventions_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["property_id"]
          },
          {
            foreignKeyName: "interventions_tenant_file_id_fkey"
            columns: ["tenant_file_id"]
            isOneToOne: false
            referencedRelation: "tenant_files"
            referencedColumns: ["tenant_file_id"]
          },
        ]
      }
      mandates: {
        Row: {
          created_at: string
          has_insurance: boolean | null
          iban: string | null
          id: number
          management_offer:
            | Database["public"]["Enums"]["ManagementOffers"]
            | null
          mandate_metadata: Json | null
          profile_id: string | null
          property_id: number | null
          rental_offer: Database["public"]["Enums"]["RentalOffers"] | null
        }
        Insert: {
          created_at?: string
          has_insurance?: boolean | null
          iban?: string | null
          id?: number
          management_offer?:
            | Database["public"]["Enums"]["ManagementOffers"]
            | null
          mandate_metadata?: Json | null
          profile_id?: string | null
          property_id?: number | null
          rental_offer?: Database["public"]["Enums"]["RentalOffers"] | null
        }
        Update: {
          created_at?: string
          has_insurance?: boolean | null
          iban?: string | null
          id?: number
          management_offer?:
            | Database["public"]["Enums"]["ManagementOffers"]
            | null
          mandate_metadata?: Json | null
          profile_id?: string | null
          property_id?: number | null
          rental_offer?: Database["public"]["Enums"]["RentalOffers"] | null
        }
        Relationships: [
          {
            foreignKeyName: "mandates_profile_id_fkey1"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["profile_id"]
          },
          {
            foreignKeyName: "mandates_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["property_id"]
          },
        ]
      }
      mandates_legacy: {
        Row: {
          availability_to_discuss: string
          company_name: string
          company_postal_address: string
          created_at: string
          entirely_or_partially_rented: string | null
          execute_contract: boolean
          housings_availabilities: string | null
          housings_infos: string
          housings_managers: string[] | null
          iban: string | null
          id: number
          most_important_factor: string | null
          multiple_housings: boolean
          num_of_housings: number
          owner_status: string | null
          profile_id: string | null
          promotionnal_code: boolean | null
          quote_complete_rental_management_service: string | null
          quote_tenant_search_service: string | null
          quote_unpaid_rent_insurance_service: string | null
          signed: boolean | null
          siren_number: string
          special_needs_due_to_situation: string
          the_promotionnal_code: string
          total_rent: number
          updated_at: string | null
        }
        Insert: {
          availability_to_discuss?: string
          company_name?: string
          company_postal_address?: string
          created_at?: string
          entirely_or_partially_rented?: string | null
          execute_contract?: boolean
          housings_availabilities?: string | null
          housings_infos?: string
          housings_managers?: string[] | null
          iban?: string | null
          id?: number
          most_important_factor?: string | null
          multiple_housings?: boolean
          num_of_housings?: number
          owner_status?: string | null
          profile_id?: string | null
          promotionnal_code?: boolean | null
          quote_complete_rental_management_service?: string | null
          quote_tenant_search_service?: string | null
          quote_unpaid_rent_insurance_service?: string | null
          signed?: boolean | null
          siren_number?: string
          special_needs_due_to_situation?: string
          the_promotionnal_code?: string
          total_rent?: number
          updated_at?: string | null
        }
        Update: {
          availability_to_discuss?: string
          company_name?: string
          company_postal_address?: string
          created_at?: string
          entirely_or_partially_rented?: string | null
          execute_contract?: boolean
          housings_availabilities?: string | null
          housings_infos?: string
          housings_managers?: string[] | null
          iban?: string | null
          id?: number
          most_important_factor?: string | null
          multiple_housings?: boolean
          num_of_housings?: number
          owner_status?: string | null
          profile_id?: string | null
          promotionnal_code?: boolean | null
          quote_complete_rental_management_service?: string | null
          quote_tenant_search_service?: string | null
          quote_unpaid_rent_insurance_service?: string | null
          signed?: boolean | null
          siren_number?: string
          special_needs_due_to_situation?: string
          the_promotionnal_code?: string
          total_rent?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "mandates_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["profile_id"]
          },
        ]
      }
      notifications: {
        Row: {
          application_id: number | null
          content: string | null
          created_at: string | null
          gurantor_id: string | null
          has_seen: boolean | null
          id: string
          intervention_id: number | null
          notification_type: string | null
          payment_id: number | null
          profile_id: string | null
          property_document_id: number | null
          property_id: number | null
          redirection_url: string | null
          tenant_file_id: number | null
          tenant_id: string | null
          title: string | null
        }
        Insert: {
          application_id?: number | null
          content?: string | null
          created_at?: string | null
          gurantor_id?: string | null
          has_seen?: boolean | null
          id?: string
          intervention_id?: number | null
          notification_type?: string | null
          payment_id?: number | null
          profile_id?: string | null
          property_document_id?: number | null
          property_id?: number | null
          redirection_url?: string | null
          tenant_file_id?: number | null
          tenant_id?: string | null
          title?: string | null
        }
        Update: {
          application_id?: number | null
          content?: string | null
          created_at?: string | null
          gurantor_id?: string | null
          has_seen?: boolean | null
          id?: string
          intervention_id?: number | null
          notification_type?: string | null
          payment_id?: number | null
          profile_id?: string | null
          property_document_id?: number | null
          property_id?: number | null
          redirection_url?: string | null
          tenant_file_id?: number | null
          tenant_id?: string | null
          title?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notifications_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["application_id"]
          },
          {
            foreignKeyName: "notifications_gurantor_id_fkey"
            columns: ["gurantor_id"]
            isOneToOne: false
            referencedRelation: "guarantors"
            referencedColumns: ["guarantor_id"]
          },
          {
            foreignKeyName: "notifications_intervention_id_fkey"
            columns: ["intervention_id"]
            isOneToOne: false
            referencedRelation: "interventions"
            referencedColumns: ["intervention_id"]
          },
          {
            foreignKeyName: "notifications_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["payment_id"]
          },
          {
            foreignKeyName: "notifications_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["profile_id"]
          },
          {
            foreignKeyName: "notifications_property_document_id_fkey"
            columns: ["property_document_id"]
            isOneToOne: false
            referencedRelation: "properties_documents"
            referencedColumns: ["property_documents_id"]
          },
          {
            foreignKeyName: "notifications_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["property_id"]
          },
          {
            foreignKeyName: "notifications_tenant_file_id_fkey"
            columns: ["tenant_file_id"]
            isOneToOne: false
            referencedRelation: "tenant_files"
            referencedColumns: ["tenant_file_id"]
          },
          {
            foreignKeyName: "notifications_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["tenant_id"]
          },
        ]
      }
      payment_types: {
        Row: {
          created_at: string
          id: number
          name: string | null
        }
        Insert: {
          created_at?: string
          id?: number
          name?: string | null
        }
        Update: {
          created_at?: string
          id?: number
          name?: string | null
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number | null
          application_id: number | null
          beneficiary_account: Json | null
          created_at: string | null
          date: string | null
          note: string | null
          payment_id: number
          payment_type_id: number | null
          property_id: number | null
          receiver: string | null
          sender: string | null
          status: string | null
          tenant_file_id: number | null
          type: string | null
        }
        Insert: {
          amount?: number | null
          application_id?: number | null
          beneficiary_account?: Json | null
          created_at?: string | null
          date?: string | null
          note?: string | null
          payment_id?: number
          payment_type_id?: number | null
          property_id?: number | null
          receiver?: string | null
          sender?: string | null
          status?: string | null
          tenant_file_id?: number | null
          type?: string | null
        }
        Update: {
          amount?: number | null
          application_id?: number | null
          beneficiary_account?: Json | null
          created_at?: string | null
          date?: string | null
          note?: string | null
          payment_id?: number
          payment_type_id?: number | null
          property_id?: number | null
          receiver?: string | null
          sender?: string | null
          status?: string | null
          tenant_file_id?: number | null
          type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "applications"
            referencedColumns: ["application_id"]
          },
          {
            foreignKeyName: "payments_payment_type_id_fkey"
            columns: ["payment_type_id"]
            isOneToOne: false
            referencedRelation: "payment_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["property_id"]
          },
          {
            foreignKeyName: "payments_tenant_file_id_fkey"
            columns: ["tenant_file_id"]
            isOneToOne: false
            referencedRelation: "tenant_files"
            referencedColumns: ["tenant_file_id"]
          },
        ]
      }
      profile_settings: {
        Row: {
          alerts_admin_documents_email: boolean | null
          alerts_admin_documents_push: boolean | null
          alerts_avantages_email: boolean | null
          alerts_avantages_push: boolean | null
          alerts_finances_email: boolean | null
          alerts_finances_push: boolean | null
          alerts_finances_sms: boolean | null
          alerts_incidents_email: boolean | null
          alerts_incidents_push: boolean | null
          alerts_incidents_sms: boolean | null
          alerts_property_email: boolean | null
          alerts_property_push: boolean | null
          alerts_settings_email: boolean | null
          alerts_settings_push: boolean | null
          alerts_tenant_search_email: boolean | null
          alerts_tenant_search_push: boolean | null
          alerts_tenant_search_sms: boolean | null
          created_at: string | null
          id: number
          profile_id: string | null
        }
        Insert: {
          alerts_admin_documents_email?: boolean | null
          alerts_admin_documents_push?: boolean | null
          alerts_avantages_email?: boolean | null
          alerts_avantages_push?: boolean | null
          alerts_finances_email?: boolean | null
          alerts_finances_push?: boolean | null
          alerts_finances_sms?: boolean | null
          alerts_incidents_email?: boolean | null
          alerts_incidents_push?: boolean | null
          alerts_incidents_sms?: boolean | null
          alerts_property_email?: boolean | null
          alerts_property_push?: boolean | null
          alerts_settings_email?: boolean | null
          alerts_settings_push?: boolean | null
          alerts_tenant_search_email?: boolean | null
          alerts_tenant_search_push?: boolean | null
          alerts_tenant_search_sms?: boolean | null
          created_at?: string | null
          id?: number
          profile_id?: string | null
        }
        Update: {
          alerts_admin_documents_email?: boolean | null
          alerts_admin_documents_push?: boolean | null
          alerts_avantages_email?: boolean | null
          alerts_avantages_push?: boolean | null
          alerts_finances_email?: boolean | null
          alerts_finances_push?: boolean | null
          alerts_finances_sms?: boolean | null
          alerts_incidents_email?: boolean | null
          alerts_incidents_push?: boolean | null
          alerts_incidents_sms?: boolean | null
          alerts_property_email?: boolean | null
          alerts_property_push?: boolean | null
          alerts_settings_email?: boolean | null
          alerts_settings_push?: boolean | null
          alerts_tenant_search_email?: boolean | null
          alerts_tenant_search_push?: boolean | null
          alerts_tenant_search_sms?: boolean | null
          created_at?: string | null
          id?: number
          profile_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profile_settings_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["profile_id"]
          },
        ]
      }
      profiles: {
        Row: {
          availability: string | null
          avatar_url: string | null
          company_name: string | null
          company_postal_address: string | null
          created_at: string
          current_create_property_page: string
          email: string | null
          execute_contract: boolean | null
          first_connection: boolean | null
          first_name: string | null
          first_visit_second_dashboard: boolean | null
          furnished_housing: string | null
          hear_about_dreamkeys: string | null
          hear_about_dreamkeys_other: string | null
          housing_address: string | null
          housing_availability: string | null
          housing_or_room_renting: string | null
          housing_pinel: boolean | null
          housing_rent: number | null
          housing_surface: number | null
          housings_infos: string | null
          housings_managers: string[] | null
          last_active_dashboard: string | null
          last_mandate_id: number | null
          last_name: string | null
          last_onboarding_page: string
          most_important_factor: string | null
          multiple_housings: boolean | null
          num_of_housings: number | null
          number_of_rooms: number | null
          onboarding_completed: boolean | null
          onboarding_metadata: Json | null
          owner_status: string | null
          phone_number: string | null
          postal_address: string | null
          profile_id: string
          promotionnal_code: boolean | null
          quote_complete_rental_management_service: string | null
          quote_tenant_search_service: string | null
          quote_unpaid_rent_insurance_service: string | null
          receive_newsletter: boolean | null
          referral_code: string | null
          rib: Json | null
          siren_number: string | null
          special_needs_due_to_situation: string | null
          sponsor_id: string | null
          tenant_search: string | null
          the_promotionnal_code: string | null
          to_be_deleted: boolean | null
          type: string | null
          updated_at: string | null
        }
        Insert: {
          availability?: string | null
          avatar_url?: string | null
          company_name?: string | null
          company_postal_address?: string | null
          created_at?: string
          current_create_property_page?: string
          email?: string | null
          execute_contract?: boolean | null
          first_connection?: boolean | null
          first_name?: string | null
          first_visit_second_dashboard?: boolean | null
          furnished_housing?: string | null
          hear_about_dreamkeys?: string | null
          hear_about_dreamkeys_other?: string | null
          housing_address?: string | null
          housing_availability?: string | null
          housing_or_room_renting?: string | null
          housing_pinel?: boolean | null
          housing_rent?: number | null
          housing_surface?: number | null
          housings_infos?: string | null
          housings_managers?: string[] | null
          last_active_dashboard?: string | null
          last_mandate_id?: number | null
          last_name?: string | null
          last_onboarding_page?: string
          most_important_factor?: string | null
          multiple_housings?: boolean | null
          num_of_housings?: number | null
          number_of_rooms?: number | null
          onboarding_completed?: boolean | null
          onboarding_metadata?: Json | null
          owner_status?: string | null
          phone_number?: string | null
          postal_address?: string | null
          profile_id: string
          promotionnal_code?: boolean | null
          quote_complete_rental_management_service?: string | null
          quote_tenant_search_service?: string | null
          quote_unpaid_rent_insurance_service?: string | null
          receive_newsletter?: boolean | null
          referral_code?: string | null
          rib?: Json | null
          siren_number?: string | null
          special_needs_due_to_situation?: string | null
          sponsor_id?: string | null
          tenant_search?: string | null
          the_promotionnal_code?: string | null
          to_be_deleted?: boolean | null
          type?: string | null
          updated_at?: string | null
        }
        Update: {
          availability?: string | null
          avatar_url?: string | null
          company_name?: string | null
          company_postal_address?: string | null
          created_at?: string
          current_create_property_page?: string
          email?: string | null
          execute_contract?: boolean | null
          first_connection?: boolean | null
          first_name?: string | null
          first_visit_second_dashboard?: boolean | null
          furnished_housing?: string | null
          hear_about_dreamkeys?: string | null
          hear_about_dreamkeys_other?: string | null
          housing_address?: string | null
          housing_availability?: string | null
          housing_or_room_renting?: string | null
          housing_pinel?: boolean | null
          housing_rent?: number | null
          housing_surface?: number | null
          housings_infos?: string | null
          housings_managers?: string[] | null
          last_active_dashboard?: string | null
          last_mandate_id?: number | null
          last_name?: string | null
          last_onboarding_page?: string
          most_important_factor?: string | null
          multiple_housings?: boolean | null
          num_of_housings?: number | null
          number_of_rooms?: number | null
          onboarding_completed?: boolean | null
          onboarding_metadata?: Json | null
          owner_status?: string | null
          phone_number?: string | null
          postal_address?: string | null
          profile_id?: string
          promotionnal_code?: boolean | null
          quote_complete_rental_management_service?: string | null
          quote_tenant_search_service?: string | null
          quote_unpaid_rent_insurance_service?: string | null
          receive_newsletter?: boolean | null
          referral_code?: string | null
          rib?: Json | null
          siren_number?: string | null
          special_needs_due_to_situation?: string | null
          sponsor_id?: string | null
          tenant_search?: string | null
          the_promotionnal_code?: string | null
          to_be_deleted?: boolean | null
          type?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_last_mandate_id_fkey"
            columns: ["last_mandate_id"]
            isOneToOne: false
            referencedRelation: "mandates_legacy"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      properties: {
        Row: {
          address: string
          agency_address: string | null
          agency_mandate_cancellation_step: string | null
          agency_name: string | null
          agent_email: string | null
          agent_fullname: string | null
          agent_phone_number: string | null
          announcement_is_created: boolean | null
          availability: string | null
          charges: number | null
          charges_details: Json | null
          construction_year: number | null
          created_at: string | null
          details: string | null
          dreamkeys_offer_id:
            | Database["public"]["Enums"]["dreamkeys_offer"]
            | null
          energy_expenses: Json | null
          featured: boolean | null
          floor: string | null
          floor_count: number | null
          floor_nb: number | null
          forget_mandate_signature_date: boolean
          furnished: string | null
          furniture_and_equipment: Json | null
          general_features: Json | null
          geo_coords: Json | null
          has_cellar: boolean | null
          has_elevator: boolean | null
          has_garage: boolean
          has_insurance: boolean | null
          has_terrace: boolean | null
          housing_or_room_renting: string | null
          is_rented: boolean | null
          mandate_id: number | null
          mandate_signature_date: string | null
          measures: Json | null
          monthly_payment_status: Json | null
          nearby_transports: Json[] | null
          number_of_rooms: string | null
          owner_commentary: string | null
          owner_id: string
          pinel: boolean | null
          price: number | null
          property_id: number
          property_manager_type: string | null
          property_medias: Json[] | null
          property_meta: Json | null
          property_photos: Json[] | null
          property_plans: Json[] | null
          property_videos: Json[] | null
          property_virtual_visits: Json[] | null
          publication_date: string | null
          published: boolean | null
          reference: number
          rent: number
          rent_duration_max: number | null
          rent_duration_min: number | null
          room_count: number | null
          surface: number
          tenant_search: string | null
          webpage_description: string | null
          webpage_slug: string | null
          webpage_subtitle: string | null
          webpage_title: string | null
          when_to_contact_previous_agency: string | null
          when_to_terminate_current_mandate: string | null
        }
        Insert: {
          address?: string
          agency_address?: string | null
          agency_mandate_cancellation_step?: string | null
          agency_name?: string | null
          agent_email?: string | null
          agent_fullname?: string | null
          agent_phone_number?: string | null
          announcement_is_created?: boolean | null
          availability?: string | null
          charges?: number | null
          charges_details?: Json | null
          construction_year?: number | null
          created_at?: string | null
          details?: string | null
          dreamkeys_offer_id?:
            | Database["public"]["Enums"]["dreamkeys_offer"]
            | null
          energy_expenses?: Json | null
          featured?: boolean | null
          floor?: string | null
          floor_count?: number | null
          floor_nb?: number | null
          forget_mandate_signature_date?: boolean
          furnished?: string | null
          furniture_and_equipment?: Json | null
          general_features?: Json | null
          geo_coords?: Json | null
          has_cellar?: boolean | null
          has_elevator?: boolean | null
          has_garage?: boolean
          has_insurance?: boolean | null
          has_terrace?: boolean | null
          housing_or_room_renting?: string | null
          is_rented?: boolean | null
          mandate_id?: number | null
          mandate_signature_date?: string | null
          measures?: Json | null
          monthly_payment_status?: Json | null
          nearby_transports?: Json[] | null
          number_of_rooms?: string | null
          owner_commentary?: string | null
          owner_id: string
          pinel?: boolean | null
          price?: number | null
          property_id?: number
          property_manager_type?: string | null
          property_medias?: Json[] | null
          property_meta?: Json | null
          property_photos?: Json[] | null
          property_plans?: Json[] | null
          property_videos?: Json[] | null
          property_virtual_visits?: Json[] | null
          publication_date?: string | null
          published?: boolean | null
          reference: number
          rent?: number
          rent_duration_max?: number | null
          rent_duration_min?: number | null
          room_count?: number | null
          surface?: number
          tenant_search?: string | null
          webpage_description?: string | null
          webpage_slug?: string | null
          webpage_subtitle?: string | null
          webpage_title?: string | null
          when_to_contact_previous_agency?: string | null
          when_to_terminate_current_mandate?: string | null
        }
        Update: {
          address?: string
          agency_address?: string | null
          agency_mandate_cancellation_step?: string | null
          agency_name?: string | null
          agent_email?: string | null
          agent_fullname?: string | null
          agent_phone_number?: string | null
          announcement_is_created?: boolean | null
          availability?: string | null
          charges?: number | null
          charges_details?: Json | null
          construction_year?: number | null
          created_at?: string | null
          details?: string | null
          dreamkeys_offer_id?:
            | Database["public"]["Enums"]["dreamkeys_offer"]
            | null
          energy_expenses?: Json | null
          featured?: boolean | null
          floor?: string | null
          floor_count?: number | null
          floor_nb?: number | null
          forget_mandate_signature_date?: boolean
          furnished?: string | null
          furniture_and_equipment?: Json | null
          general_features?: Json | null
          geo_coords?: Json | null
          has_cellar?: boolean | null
          has_elevator?: boolean | null
          has_garage?: boolean
          has_insurance?: boolean | null
          has_terrace?: boolean | null
          housing_or_room_renting?: string | null
          is_rented?: boolean | null
          mandate_id?: number | null
          mandate_signature_date?: string | null
          measures?: Json | null
          monthly_payment_status?: Json | null
          nearby_transports?: Json[] | null
          number_of_rooms?: string | null
          owner_commentary?: string | null
          owner_id?: string
          pinel?: boolean | null
          price?: number | null
          property_id?: number
          property_manager_type?: string | null
          property_medias?: Json[] | null
          property_meta?: Json | null
          property_photos?: Json[] | null
          property_plans?: Json[] | null
          property_videos?: Json[] | null
          property_virtual_visits?: Json[] | null
          publication_date?: string | null
          published?: boolean | null
          reference?: number
          rent?: number
          rent_duration_max?: number | null
          rent_duration_min?: number | null
          room_count?: number | null
          surface?: number
          tenant_search?: string | null
          webpage_description?: string | null
          webpage_slug?: string | null
          webpage_subtitle?: string | null
          webpage_title?: string | null
          when_to_contact_previous_agency?: string | null
          when_to_terminate_current_mandate?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "properties_mandate_id_fkey"
            columns: ["mandate_id"]
            isOneToOne: false
            referencedRelation: "mandates_legacy"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "properties_owner_id_fkey"
            columns: ["owner_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["profile_id"]
          },
        ]
      }
      properties_documents: {
        Row: {
          asbestos_diagnosis_private_parts_details: string | null
          asbestos_diagnosis_private_parts_path: string | null
          asbestos_diagnosis_private_parts_status: boolean | null
          asbestos_diagnosis_private_parts_updated_at: string | null
          certificate_of_actual_living_space_details: string | null
          certificate_of_actual_living_space_path: string | null
          certificate_of_actual_living_space_status: boolean | null
          certificate_of_actual_living_space_updated_at: string | null
          condition_of_interior_electrical_installations_details: string | null
          condition_of_interior_electrical_installations_path: string | null
          condition_of_interior_electrical_installations_status: boolean | null
          condition_of_interior_electrical_installations_updated_at:
            | string
            | null
          created_at: string | null
          current_lease_details: string | null
          current_lease_path: string | null
          current_lease_status: boolean | null
          current_lease_updated_at: string | null
          energy_diagnostic_details: string | null
          energy_diagnostic_path: string | null
          energy_diagnostic_status: boolean | null
          energy_diagnostic_updated_at: string | null
          housing_insurance_details: string | null
          housing_insurance_path: string | null
          housing_insurance_status: boolean | null
          housing_insurance_updated_at: string | null
          kbis_details: string | null
          kbis_path: string | null
          kbis_status: boolean | null
          kbis_updated_at: string | null
          last_call_for_funds_details: string | null
          last_call_for_funds_path: string | null
          last_call_for_funds_status: boolean | null
          last_call_for_funds_updated_at: string | null
          last_property_tax_details: string | null
          last_property_tax_path: string | null
          last_property_tax_status: boolean | null
          last_property_tax_updated_at: string | null
          last_statement_of_charges_details: string | null
          last_statement_of_charges_path: string | null
          last_statement_of_charges_status: boolean | null
          last_statement_of_charges_updated_at: string | null
          lead_exposure_risk_report_details: string | null
          lead_exposure_risk_report_path: string | null
          lead_exposure_risk_report_status: boolean | null
          lead_exposure_risk_report_updated_at: string | null
          legal_representatives_mandate_details: string | null
          legal_representatives_mandate_path: string | null
          legal_representatives_mandate_status: boolean | null
          legal_representatives_mandate_updated_at: string | null
          management_mandate_details: string | null
          management_mandate_path: string | null
          management_mandate_status: boolean | null
          management_mandate_updated_at: string | null
          no_kbis: boolean | null
          no_last_call_for_funds: boolean | null
          no_rules_of_co_ownership: boolean | null
          no_sci: boolean | null
          other_document_mandate_details: string | null
          other_document_mandate_path: string | null
          other_document_mandate_status: boolean | null
          other_document_mandate_updated_at: string | null
          owner_identity_card_details: string | null
          owner_identity_card_path: string | null
          owner_identity_card_status: boolean | null
          owner_identity_card_updated_at: string | null
          owner_identity_card_verso_details: string | null
          owner_identity_card_verso_path: string | null
          owner_identity_card_verso_status: boolean | null
          owner_identity_card_verso_updated_at: string | null
          owner_rib_details: string | null
          owner_rib_path: string | null
          owner_rib_status: boolean | null
          owner_rib_updated_at: string | null
          property_documents_id: number
          property_id: number
          rejects_reasons: Json | null
          rules_of_co_ownership_details: string | null
          rules_of_co_ownership_path: string | null
          rules_of_co_ownership_status: boolean | null
          rules_of_co_ownership_updated_at: string | null
          sci_details: string | null
          sci_path: string | null
          sci_status: boolean | null
          sci_updated_at: string | null
          state_of_interior_gas_installations_details: string | null
          state_of_interior_gas_installations_path: string | null
          state_of_interior_gas_installations_status: boolean | null
          state_of_interior_gas_installations_updated_at: string | null
          state_of_risks_and_pollution_details: string | null
          state_of_risks_and_pollution_path: string | null
          state_of_risks_and_pollution_status: boolean | null
          state_of_risks_and_pollution_updated_at: string | null
          title_deed_details: string | null
          title_deed_path: string | null
          title_deed_status: boolean | null
          title_deed_updated_at: string | null
          title_deeds_mandate_details: string | null
          title_deeds_mandate_path: string | null
          title_deeds_mandate_status: boolean | null
          title_deeds_mandate_updated_at: string | null
        }
        Insert: {
          asbestos_diagnosis_private_parts_details?: string | null
          asbestos_diagnosis_private_parts_path?: string | null
          asbestos_diagnosis_private_parts_status?: boolean | null
          asbestos_diagnosis_private_parts_updated_at?: string | null
          certificate_of_actual_living_space_details?: string | null
          certificate_of_actual_living_space_path?: string | null
          certificate_of_actual_living_space_status?: boolean | null
          certificate_of_actual_living_space_updated_at?: string | null
          condition_of_interior_electrical_installations_details?: string | null
          condition_of_interior_electrical_installations_path?: string | null
          condition_of_interior_electrical_installations_status?: boolean | null
          condition_of_interior_electrical_installations_updated_at?:
            | string
            | null
          created_at?: string | null
          current_lease_details?: string | null
          current_lease_path?: string | null
          current_lease_status?: boolean | null
          current_lease_updated_at?: string | null
          energy_diagnostic_details?: string | null
          energy_diagnostic_path?: string | null
          energy_diagnostic_status?: boolean | null
          energy_diagnostic_updated_at?: string | null
          housing_insurance_details?: string | null
          housing_insurance_path?: string | null
          housing_insurance_status?: boolean | null
          housing_insurance_updated_at?: string | null
          kbis_details?: string | null
          kbis_path?: string | null
          kbis_status?: boolean | null
          kbis_updated_at?: string | null
          last_call_for_funds_details?: string | null
          last_call_for_funds_path?: string | null
          last_call_for_funds_status?: boolean | null
          last_call_for_funds_updated_at?: string | null
          last_property_tax_details?: string | null
          last_property_tax_path?: string | null
          last_property_tax_status?: boolean | null
          last_property_tax_updated_at?: string | null
          last_statement_of_charges_details?: string | null
          last_statement_of_charges_path?: string | null
          last_statement_of_charges_status?: boolean | null
          last_statement_of_charges_updated_at?: string | null
          lead_exposure_risk_report_details?: string | null
          lead_exposure_risk_report_path?: string | null
          lead_exposure_risk_report_status?: boolean | null
          lead_exposure_risk_report_updated_at?: string | null
          legal_representatives_mandate_details?: string | null
          legal_representatives_mandate_path?: string | null
          legal_representatives_mandate_status?: boolean | null
          legal_representatives_mandate_updated_at?: string | null
          management_mandate_details?: string | null
          management_mandate_path?: string | null
          management_mandate_status?: boolean | null
          management_mandate_updated_at?: string | null
          no_kbis?: boolean | null
          no_last_call_for_funds?: boolean | null
          no_rules_of_co_ownership?: boolean | null
          no_sci?: boolean | null
          other_document_mandate_details?: string | null
          other_document_mandate_path?: string | null
          other_document_mandate_status?: boolean | null
          other_document_mandate_updated_at?: string | null
          owner_identity_card_details?: string | null
          owner_identity_card_path?: string | null
          owner_identity_card_status?: boolean | null
          owner_identity_card_updated_at?: string | null
          owner_identity_card_verso_details?: string | null
          owner_identity_card_verso_path?: string | null
          owner_identity_card_verso_status?: boolean | null
          owner_identity_card_verso_updated_at?: string | null
          owner_rib_details?: string | null
          owner_rib_path?: string | null
          owner_rib_status?: boolean | null
          owner_rib_updated_at?: string | null
          property_documents_id?: number
          property_id?: number
          rejects_reasons?: Json | null
          rules_of_co_ownership_details?: string | null
          rules_of_co_ownership_path?: string | null
          rules_of_co_ownership_status?: boolean | null
          rules_of_co_ownership_updated_at?: string | null
          sci_details?: string | null
          sci_path?: string | null
          sci_status?: boolean | null
          sci_updated_at?: string | null
          state_of_interior_gas_installations_details?: string | null
          state_of_interior_gas_installations_path?: string | null
          state_of_interior_gas_installations_status?: boolean | null
          state_of_interior_gas_installations_updated_at?: string | null
          state_of_risks_and_pollution_details?: string | null
          state_of_risks_and_pollution_path?: string | null
          state_of_risks_and_pollution_status?: boolean | null
          state_of_risks_and_pollution_updated_at?: string | null
          title_deed_details?: string | null
          title_deed_path?: string | null
          title_deed_status?: boolean | null
          title_deed_updated_at?: string | null
          title_deeds_mandate_details?: string | null
          title_deeds_mandate_path?: string | null
          title_deeds_mandate_status?: boolean | null
          title_deeds_mandate_updated_at?: string | null
        }
        Update: {
          asbestos_diagnosis_private_parts_details?: string | null
          asbestos_diagnosis_private_parts_path?: string | null
          asbestos_diagnosis_private_parts_status?: boolean | null
          asbestos_diagnosis_private_parts_updated_at?: string | null
          certificate_of_actual_living_space_details?: string | null
          certificate_of_actual_living_space_path?: string | null
          certificate_of_actual_living_space_status?: boolean | null
          certificate_of_actual_living_space_updated_at?: string | null
          condition_of_interior_electrical_installations_details?: string | null
          condition_of_interior_electrical_installations_path?: string | null
          condition_of_interior_electrical_installations_status?: boolean | null
          condition_of_interior_electrical_installations_updated_at?:
            | string
            | null
          created_at?: string | null
          current_lease_details?: string | null
          current_lease_path?: string | null
          current_lease_status?: boolean | null
          current_lease_updated_at?: string | null
          energy_diagnostic_details?: string | null
          energy_diagnostic_path?: string | null
          energy_diagnostic_status?: boolean | null
          energy_diagnostic_updated_at?: string | null
          housing_insurance_details?: string | null
          housing_insurance_path?: string | null
          housing_insurance_status?: boolean | null
          housing_insurance_updated_at?: string | null
          kbis_details?: string | null
          kbis_path?: string | null
          kbis_status?: boolean | null
          kbis_updated_at?: string | null
          last_call_for_funds_details?: string | null
          last_call_for_funds_path?: string | null
          last_call_for_funds_status?: boolean | null
          last_call_for_funds_updated_at?: string | null
          last_property_tax_details?: string | null
          last_property_tax_path?: string | null
          last_property_tax_status?: boolean | null
          last_property_tax_updated_at?: string | null
          last_statement_of_charges_details?: string | null
          last_statement_of_charges_path?: string | null
          last_statement_of_charges_status?: boolean | null
          last_statement_of_charges_updated_at?: string | null
          lead_exposure_risk_report_details?: string | null
          lead_exposure_risk_report_path?: string | null
          lead_exposure_risk_report_status?: boolean | null
          lead_exposure_risk_report_updated_at?: string | null
          legal_representatives_mandate_details?: string | null
          legal_representatives_mandate_path?: string | null
          legal_representatives_mandate_status?: boolean | null
          legal_representatives_mandate_updated_at?: string | null
          management_mandate_details?: string | null
          management_mandate_path?: string | null
          management_mandate_status?: boolean | null
          management_mandate_updated_at?: string | null
          no_kbis?: boolean | null
          no_last_call_for_funds?: boolean | null
          no_rules_of_co_ownership?: boolean | null
          no_sci?: boolean | null
          other_document_mandate_details?: string | null
          other_document_mandate_path?: string | null
          other_document_mandate_status?: boolean | null
          other_document_mandate_updated_at?: string | null
          owner_identity_card_details?: string | null
          owner_identity_card_path?: string | null
          owner_identity_card_status?: boolean | null
          owner_identity_card_updated_at?: string | null
          owner_identity_card_verso_details?: string | null
          owner_identity_card_verso_path?: string | null
          owner_identity_card_verso_status?: boolean | null
          owner_identity_card_verso_updated_at?: string | null
          owner_rib_details?: string | null
          owner_rib_path?: string | null
          owner_rib_status?: boolean | null
          owner_rib_updated_at?: string | null
          property_documents_id?: number
          property_id?: number
          rejects_reasons?: Json | null
          rules_of_co_ownership_details?: string | null
          rules_of_co_ownership_path?: string | null
          rules_of_co_ownership_status?: boolean | null
          rules_of_co_ownership_updated_at?: string | null
          sci_details?: string | null
          sci_path?: string | null
          sci_status?: boolean | null
          sci_updated_at?: string | null
          state_of_interior_gas_installations_details?: string | null
          state_of_interior_gas_installations_path?: string | null
          state_of_interior_gas_installations_status?: boolean | null
          state_of_interior_gas_installations_updated_at?: string | null
          state_of_risks_and_pollution_details?: string | null
          state_of_risks_and_pollution_path?: string | null
          state_of_risks_and_pollution_status?: boolean | null
          state_of_risks_and_pollution_updated_at?: string | null
          title_deed_details?: string | null
          title_deed_path?: string | null
          title_deed_status?: boolean | null
          title_deed_updated_at?: string | null
          title_deeds_mandate_details?: string | null
          title_deeds_mandate_path?: string | null
          title_deeds_mandate_status?: boolean | null
          title_deeds_mandate_updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "properties_documents_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["property_id"]
          },
        ]
      }
      signatories: {
        Row: {
          created_at: string
          email: string
          first_name: string
          id: number
          last_name: string
          mandate_id: number | null
          postal_address: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string
          email?: string
          first_name?: string
          id?: number
          last_name?: string
          mandate_id?: number | null
          postal_address?: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          first_name?: string
          id?: number
          last_name?: string
          mandate_id?: number | null
          postal_address?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "signatories_mandate_id_fkey"
            columns: ["mandate_id"]
            isOneToOne: false
            referencedRelation: "mandates_legacy"
            referencedColumns: ["id"]
          },
        ]
      }
      sponsorship: {
        Row: {
          created_at: string | null
          deleted_at: string | null
          id: number
          referral_code: string
          sponsor_id: string
          sponsor_type: string
          treated: boolean
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          deleted_at?: string | null
          id?: number
          referral_code: string
          sponsor_id: string
          sponsor_type: string
          treated: boolean
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          deleted_at?: string | null
          id?: number
          referral_code?: string
          sponsor_id?: string
          sponsor_type?: string
          treated?: boolean
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sponsorship_sponsor_id_fkey"
            columns: ["sponsor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["profile_id"]
          },
          {
            foreignKeyName: "sponsorship_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["profile_id"]
          },
        ]
      }
      tenant_files: {
        Row: {
          created_at: string | null
          file_is_complete: boolean | null
          number_of_adults: number
          number_of_children: number
          number_of_roommates: number
          prefered_move_in_timescope: string | null
          prefered_rental_duration: string | null
          previous_city: string | null
          previous_lessor_email: string | null
          previous_lessor_firstname: string | null
          previous_lessor_fullname: string | null
          previous_lessor_lastname: string | null
          previous_lessor_phone_number: string | null
          previous_lessor_type: string | null
          rental_composition: string | null
          rental_end_date: string | null
          rental_start_date: string | null
          tenant_file_id: number
          tenant_type: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          file_is_complete?: boolean | null
          number_of_adults?: number
          number_of_children?: number
          number_of_roommates?: number
          prefered_move_in_timescope?: string | null
          prefered_rental_duration?: string | null
          previous_city?: string | null
          previous_lessor_email?: string | null
          previous_lessor_firstname?: string | null
          previous_lessor_fullname?: string | null
          previous_lessor_lastname?: string | null
          previous_lessor_phone_number?: string | null
          previous_lessor_type?: string | null
          rental_composition?: string | null
          rental_end_date?: string | null
          rental_start_date?: string | null
          tenant_file_id?: number
          tenant_type?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          file_is_complete?: boolean | null
          number_of_adults?: number
          number_of_children?: number
          number_of_roommates?: number
          prefered_move_in_timescope?: string | null
          prefered_rental_duration?: string | null
          previous_city?: string | null
          previous_lessor_email?: string | null
          previous_lessor_firstname?: string | null
          previous_lessor_fullname?: string | null
          previous_lessor_lastname?: string | null
          previous_lessor_phone_number?: string | null
          previous_lessor_type?: string | null
          rental_composition?: string | null
          rental_end_date?: string | null
          rental_start_date?: string | null
          tenant_file_id?: number
          tenant_type?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_files_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["profile_id"]
          },
        ]
      }
      tenants: {
        Row: {
          additional_informations: string | null
          company_name: string | null
          completion_date_of_study: string | null
          created_at: string | null
          date_of_birth: string | null
          date_of_creation: string | null
          documents_rejects_reasons: Json | null
          email: string | null
          file_is_complete: boolean | null
          firstname: string | null
          host_identity_card_path: string | null
          host_identity_card_status: boolean | null
          identity_card_medias: Json[] | null
          identity_card_medias_missing: string | null
          identity_card_path: string | null
          identity_card_status: boolean | null
          job_start_date: string | null
          job_start_end: string | null
          job_title: string | null
          lastname: string | null
          nationality: string | null
          number_of_incomplete_documents: number | null
          other_document_medias: Json[] | null
          other_document_medias_missing: string | null
          other_document_status: boolean | null
          phone_number: string | null
          place_of_birth: string | null
          professional_situation: string | null
          proof_of_income_medias: Json[] | null
          proof_of_income_medias_missing: string | null
          proof_of_income_path: string | null
          proof_of_income_status: boolean | null
          proof_of_residence_medias: Json[] | null
          proof_of_residence_medias_missing: string | null
          proof_of_residence_path: string | null
          proof_of_residence_status: boolean | null
          rcs_number: string | null
          residence_permit_duration: string | null
          salary: number | null
          tax_notice_medias: Json[] | null
          tax_notice_medias_missing: string | null
          tax_notice_path: string | null
          tax_notice_status: boolean | null
          tenant_file_id: number
          tenant_id: string
          tenant_situation: string | null
          tenant_type: string
          trial_period: boolean | null
          work_certificate_medias: Json[] | null
          work_certificate_medias_missing: string | null
          work_certificate_path: string | null
          work_certificate_status: boolean | null
        }
        Insert: {
          additional_informations?: string | null
          company_name?: string | null
          completion_date_of_study?: string | null
          created_at?: string | null
          date_of_birth?: string | null
          date_of_creation?: string | null
          documents_rejects_reasons?: Json | null
          email?: string | null
          file_is_complete?: boolean | null
          firstname?: string | null
          host_identity_card_path?: string | null
          host_identity_card_status?: boolean | null
          identity_card_medias?: Json[] | null
          identity_card_medias_missing?: string | null
          identity_card_path?: string | null
          identity_card_status?: boolean | null
          job_start_date?: string | null
          job_start_end?: string | null
          job_title?: string | null
          lastname?: string | null
          nationality?: string | null
          number_of_incomplete_documents?: number | null
          other_document_medias?: Json[] | null
          other_document_medias_missing?: string | null
          other_document_status?: boolean | null
          phone_number?: string | null
          place_of_birth?: string | null
          professional_situation?: string | null
          proof_of_income_medias?: Json[] | null
          proof_of_income_medias_missing?: string | null
          proof_of_income_path?: string | null
          proof_of_income_status?: boolean | null
          proof_of_residence_medias?: Json[] | null
          proof_of_residence_medias_missing?: string | null
          proof_of_residence_path?: string | null
          proof_of_residence_status?: boolean | null
          rcs_number?: string | null
          residence_permit_duration?: string | null
          salary?: number | null
          tax_notice_medias?: Json[] | null
          tax_notice_medias_missing?: string | null
          tax_notice_path?: string | null
          tax_notice_status?: boolean | null
          tenant_file_id: number
          tenant_id?: string
          tenant_situation?: string | null
          tenant_type: string
          trial_period?: boolean | null
          work_certificate_medias?: Json[] | null
          work_certificate_medias_missing?: string | null
          work_certificate_path?: string | null
          work_certificate_status?: boolean | null
        }
        Update: {
          additional_informations?: string | null
          company_name?: string | null
          completion_date_of_study?: string | null
          created_at?: string | null
          date_of_birth?: string | null
          date_of_creation?: string | null
          documents_rejects_reasons?: Json | null
          email?: string | null
          file_is_complete?: boolean | null
          firstname?: string | null
          host_identity_card_path?: string | null
          host_identity_card_status?: boolean | null
          identity_card_medias?: Json[] | null
          identity_card_medias_missing?: string | null
          identity_card_path?: string | null
          identity_card_status?: boolean | null
          job_start_date?: string | null
          job_start_end?: string | null
          job_title?: string | null
          lastname?: string | null
          nationality?: string | null
          number_of_incomplete_documents?: number | null
          other_document_medias?: Json[] | null
          other_document_medias_missing?: string | null
          other_document_status?: boolean | null
          phone_number?: string | null
          place_of_birth?: string | null
          professional_situation?: string | null
          proof_of_income_medias?: Json[] | null
          proof_of_income_medias_missing?: string | null
          proof_of_income_path?: string | null
          proof_of_income_status?: boolean | null
          proof_of_residence_medias?: Json[] | null
          proof_of_residence_medias_missing?: string | null
          proof_of_residence_path?: string | null
          proof_of_residence_status?: boolean | null
          rcs_number?: string | null
          residence_permit_duration?: string | null
          salary?: number | null
          tax_notice_medias?: Json[] | null
          tax_notice_medias_missing?: string | null
          tax_notice_path?: string | null
          tax_notice_status?: boolean | null
          tenant_file_id?: number
          tenant_id?: string
          tenant_situation?: string | null
          tenant_type?: string
          trial_period?: boolean | null
          work_certificate_medias?: Json[] | null
          work_certificate_medias_missing?: string | null
          work_certificate_path?: string | null
          work_certificate_status?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "tenants_tenant_file_id_fkey"
            columns: ["tenant_file_id"]
            isOneToOne: false
            referencedRelation: "tenant_files"
            referencedColumns: ["tenant_file_id"]
          },
        ]
      }
      users_admin: {
        Row: {
          created_at: string
          has_admin_access: boolean | null
          id: number
          profile_id: string | null
        }
        Insert: {
          created_at?: string
          has_admin_access?: boolean | null
          id?: number
          profile_id?: string | null
        }
        Update: {
          created_at?: string
          has_admin_access?: boolean | null
          id?: number
          profile_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "users_admin_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["profile_id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      delete_avatar: {
        Args: {
          avatar_url: string
        }
        Returns: Record<string, unknown>
      }
      delete_storage_object: {
        Args: {
          bucket: string
          object: string
        }
        Returns: Record<string, unknown>
      }
      get_annual_benefit_for_owner: {
        Args: {
          p_owner_id: string
        }
        Returns: {
          year: string
          annual_benefit: number
        }[]
      }
      get_application_by_id: {
        Args: {
          p_application_id: number
        }
        Returns: {
          property_id: number
          property_address: string
          property_surface: number
          property_rent: number
          application_id: number
          show_to_owner: boolean
          application_created_at: string
          application_status: string
          application_rental_start_date: string
          tenant_file_id: number
          tenant_file_created_at: string
          tenant_file_is_completed: boolean
          tenants: Json
          guarantors: Json
        }[]
      }
      get_applications_by_property: {
        Args: {
          p_webpage_slug: string
        }
        Returns: {
          property_id: number
          property_address: string
          property_surface: number
          property_rent: number
          application_id: number
          show_to_owner: boolean
          application_created_at: string
          application_status: string
          application_rental_start_date: string
          tenant_file_id: number
          tenant_file_created_at: string
          tenant_file_is_completed: boolean
          tenants: Json
          guarantors: Json
        }[]
      }
      get_current_monthly_benefit_for_owner: {
        Args: {
          p_owner_id: string
        }
        Returns: {
          month: string
          monthly_benefit: number
        }[]
      }
      get_interventions: {
        Args: Record<PropertyKey, never>
        Returns: {
          intervention_id: number
          intervention_created_at: string
          intervention_tenant_file_id: number
          intervention_property_id: number
          intervention_type: string
          cause: string
          review_status: boolean
          quotation_path: string
          quotation_status: boolean
          quotation_owner_validation: boolean
          intervention_datetime: string
          intervention_status: boolean
          intervention_bill_path: string
          intervention_bill_status: boolean
          intervention_bill_owner_validation: boolean
          intervention_payment_id: number
          intervention_payment_status: boolean
          intervention_medias: Json[]
          quotations: Json[]
          realisation_medias: Json[]
          reject_bill_reason: string
          address: string
          surface: number
          rent: number
          floor: string
        }[]
      }
      get_interventions_by_tenant_file: {
        Args: {
          p_tenant_file_id: number
        }
        Returns: {
          intervention_id: number
          intervention_created_at: string
          intervention_tenant_file_id: number
          intervention_property_id: number
          intervention_type: string
          cause: string
          review_status: boolean
          quotation_path: string
          quotation_status: boolean
          quotation_owner_validation: boolean
          intervention_datetime: string
          intervention_status: boolean
          intervention_bill_path: string
          intervention_bill_status: boolean
          intervention_bill_owner_validation: boolean
          intervention_payment_id: number
          intervention_payment_status: boolean
          intervention_medias: Json[]
          quotations: Json[]
          realisation_medias: Json[]
          reject_bill_reason: string
          address: string
          surface: number
          rent: number
          floor: string
        }[]
      }
      get_mandate: {
        Args: {
          p_property_id: number
        }
        Returns: {
          availability_to_discuss: string
          company_name: string
          company_postal_address: string
          created_at: string
          entirely_or_partially_rented: string | null
          execute_contract: boolean
          housings_availabilities: string | null
          housings_infos: string
          housings_managers: string[] | null
          iban: string | null
          id: number
          most_important_factor: string | null
          multiple_housings: boolean
          num_of_housings: number
          owner_status: string | null
          profile_id: string | null
          promotionnal_code: boolean | null
          quote_complete_rental_management_service: string | null
          quote_tenant_search_service: string | null
          quote_unpaid_rent_insurance_service: string | null
          signed: boolean | null
          siren_number: string
          special_needs_due_to_situation: string
          the_promotionnal_code: string
          total_rent: number
          updated_at: string | null
        }[]
      }
      get_owner_applications_by_property: {
        Args: {
          p_webpage_slug: string
          p_owner_id: string
        }
        Returns: {
          property_id: number
          property_address: string
          property_surface: number
          property_rent: number
          application_id: number
          show_to_owner: boolean
          application_created_at: string
          application_status: string
          application_rental_start_date: string
          tenant_file_id: number
          tenant_file_created_at: string
          tenants: Json
          guarantors: Json
        }[]
      }
      get_owner_properties_with_applications: {
        Args: {
          owner_uuid: string
        }
        Returns: {
          property_id: number
          created_at: string
          owner_id: string
          address: string
          furnished: string
          number_of_rooms: string
          rent: number
          charges: number
          webpage_slug: string
          property_medias: Json[]
          surface: number
          pending_count: number
          validated_count: number
          refused_count: number
        }[]
      }
      get_owner_properties_with_applications_summaries: {
        Args: {
          owner_uuid: string
        }
        Returns: {
          property_id: number
          created_at: string
          owner_id: string
          address: string
          furnished: string
          number_of_rooms: string
          rent: number
          charges: number
          webpage_slug: string
          property_medias: Json[]
          surface: number
          publication_date: string
          pending_count: number
          validated_count: number
          refused_count: number
          applications_summaries: Json
        }[]
      }
      get_payments_by_application_id_by_period: {
        Args: {
          p_application_id: number
          p_start_date: string
          p_end_date: string
        }
        Returns: {
          payment_id: number
          payment_created_at: string
          payment_date: string
          payment_amount: number
          payment_sender: string
          payment_receiver: string
          payment_type: string
          payment_note: string
          payment_type_id: number
          payment_beneficiary_account: Json
          payment_year: number
          payment_month: number
        }[]
      }
      get_properties_with_applications: {
        Args: Record<PropertyKey, never>
        Returns: {
          property_id: number
          created_at: string
          owner_id: string
          address: string
          furnished: string
          number_of_rooms: string
          rent: number
          charges: number
          webpage_slug: string
          property_medias: Json[]
          surface: number
          pending_count: number
          validated_count: number
          refused_count: number
        }[]
      }
      get_properties_with_applications_summaries: {
        Args: Record<PropertyKey, never>
        Returns: {
          property_id: number
          created_at: string
          owner_id: string
          address: string
          furnished: string
          number_of_rooms: string
          rent: number
          charges: number
          webpage_slug: string
          property_medias: Json[]
          surface: number
          published: boolean
          publication_date: string
          pending_count: number
          validated_count: number
          refused_count: number
          applications_summaries: Json
        }[]
      }
      get_property_applications_summary: {
        Args: {
          p_property_id: number
        }
        Returns: {
          application_name: string
          number_of_tenants: number
          total_tenant_salaries: number
          number_of_guarantors: number
          total_guarantor_salaries: number
          application_status: string
        }[]
      }
      get_signed_mandates_with_properties: {
        Args: {
          p_profile_id: string
        }
        Returns: {
          mandate_id: number
          mandate_details: Json
          properties: Json
        }[]
      }
      get_user_annual_profit_by_datetime: {
        Args: {
          p_user_id: string
          p_start_datetime: string
          p_end_datetime: string
        }
        Returns: {
          year: string
          total_profit: number
        }[]
      }
      get_user_annually_profit: {
        Args: {
          p_user_id: string
          p_year: string
        }
        Returns: {
          date: string
          profit: number
        }[]
      }
      get_user_current_application_count: {
        Args: {
          p_user_id: string
        }
        Returns: number
      }
      get_user_current_intervention_count: {
        Args: {
          p_user_id: string
        }
        Returns: number
      }
      get_user_gains: {
        Args: {
          p_user_id: string
        }
        Returns: {
          date: string
          amount: number
          type: string
          beneficiary_account: Json
          note: string
        }[]
      }
      get_user_interventions: {
        Args: {
          p_user_id: string
        }
        Returns: {
          intervention_id: number
          intervention_created_at: string
          intervention_tenant_file_id: number
          intervention_property_id: number
          intervention_type: string
          cause: string
          review_status: boolean
          quotation_path: string
          quotation_status: boolean
          quotation_owner_validation: boolean
          intervention_datetime: string
          intervention_status: boolean
          intervention_bill_path: string
          intervention_bill_status: boolean
          intervention_bill_owner_validation: boolean
          intervention_payment_id: number
          intervention_payment_status: boolean
          intervention_medias: Json[]
          quotations: Json[]
          realisation_medias: Json[]
          reject_bill_reason: string
          address: string
          surface: number
          rent: number
          floor: string
        }[]
      }
      get_user_monthly_gains: {
        Args: {
          p_user_id: string
          p_month: string
        }
        Returns: {
          date: string
          gains: number
        }[]
      }
      get_user_monthly_gains_by_property: {
        Args: {
          p_user_id: string
          p_month: string
          p_property_id: number
        }
        Returns: {
          date: string
          gains: number
        }[]
      }
      get_user_monthly_profit: {
        Args: {
          p_user_id: string
          p_month: string
        }
        Returns: {
          date: string
          profit: number
        }[]
      }
      get_user_monthly_profit_by_datetime: {
        Args: {
          p_user_id: string
          p_start_datetime: string
          p_end_datetime: string
        }
        Returns: {
          month: string
          total_profit: number
        }[]
      }
      get_user_monthly_profit_by_property: {
        Args: {
          p_user_id: string
          p_month: string
          p_property_id: number
        }
        Returns: {
          date: string
          profit: number
        }[]
      }
      get_user_monthly_profits_by_period: {
        Args: {
          user_id: string
          start_date: string
          end_date: string
        }
        Returns: {
          date: string
          total_profit: number
        }[]
      }
      get_user_profile: {
        Args: {
          p_user_id: string
        }
        Returns: {
          profile_id: string
          updated_at: string
          type: string
          first_name: string
          last_name: string
          avatar_url: string
          email: string
          raw_user_meta_data: Json
        }[]
      }
      get_user_properties_payments_by_month: {
        Args: {
          p_user_id: string
          p_month: string
        }
        Returns: {
          total_amount: number
          date: string
          payment_type: string
        }[]
      }
      get_user_spendings: {
        Args: {
          p_user_id: string
        }
        Returns: {
          date: string
          amount: number
          type: string
          note: string
        }[]
      }
      get_validated_application_for_property: {
        Args: {
          p_property_id: number
          p_owner_id: string
        }
        Returns: {
          property_id: number
          application_id: number
          application_created_at: string
          application_status: string
          application_rental_start_date: string
          application_rental_end_date: string
          tenant_file_id: number
          tenant_file_created_at: string
          tenants: Json
          guarantors: Json
        }[]
      }
      verify_user_password: {
        Args: {
          password: string
        }
        Returns: boolean
      }
    }
    Enums: {
      ApplicationStatuses:
        | "PENDING"
        | "REFUSED"
        | "VALIDATED"
        | "CONFIRMED"
        | "CANCELED"
      dreamkeys_offer:
        | "RENTAL_ONLY_STANDARD"
        | "RENTAL_ONLY_PREMIUM"
        | "RENTAL_MANAGEMENT_STANDARD"
        | "RENTAL_MANAGEMENT_PREMIUM"
      ManagementOffers: "STANDARD" | "PREMIUM"
      RentalOffers: "STANDARD" | "PREMIUM"
    }
    CompositeTypes: {
      user_property_payments_by_month: {
        total_amount: number | null
        date: string | null
        payment_type: string | null
      }
    }
  }
}

type PublicSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (PublicSchema["Tables"] & PublicSchema["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (PublicSchema["Tables"] &
        PublicSchema["Views"])
    ? (PublicSchema["Tables"] &
        PublicSchema["Views"])[PublicTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof PublicSchema["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof PublicSchema["Tables"]
    ? PublicSchema["Tables"][PublicTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof PublicSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof PublicSchema["Enums"]
    ? PublicSchema["Enums"][PublicEnumNameOrOptions]
    : never
