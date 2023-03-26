export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json }
  | Json[]

export interface Database {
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
      }
      applications: {
        Row: {
          application_id: number
          created_at: string | null
          is_validated: boolean
          property_id: number
          tenant_file_id: number
        }
        Insert: {
          application_id?: number
          created_at?: string | null
          is_validated?: boolean
          property_id: number
          tenant_file_id: number
        }
        Update: {
          application_id?: number
          created_at?: string | null
          is_validated?: boolean
          property_id?: number
          tenant_file_id?: number
        }
      }
      interventions: {
        Row: {
          created_at: string | null
          intervention_id: number
          property_id: number
          tenant_file_id: number
        }
        Insert: {
          created_at?: string | null
          intervention_id?: number
          property_id: number
          tenant_file_id: number
        }
        Update: {
          created_at?: string | null
          intervention_id?: number
          property_id?: number
          tenant_file_id?: number
        }
      }
      payments: {
        Row: {
          created_at: string | null
          payment_id: number
          property_id: number
          tenant_file_id: number
        }
        Insert: {
          created_at?: string | null
          payment_id?: number
          property_id: number
          tenant_file_id: number
        }
        Update: {
          created_at?: string | null
          payment_id?: number
          property_id?: number
          tenant_file_id?: number
        }
      }
      profiles: {
        Row: {
          avatar_url: string | null
          first_name: string | null
          last_name: string | null
          profile_id: string
          type: string | null
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          first_name?: string | null
          last_name?: string | null
          profile_id: string
          type?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          first_name?: string | null
          last_name?: string | null
          profile_id?: string
          type?: string | null
          updated_at?: string | null
        }
      }
      properties: {
        Row: {
          address: string
          construction_year: number | null
          created_at: string | null
          floor_count: number | null
          floor_nb: number | null
          geo_coords: Json | null
          has_cellar: boolean | null
          has_elevator: boolean | null
          has_garage: boolean
          has_terrace: boolean | null
          owner_id: string
          price: number | null
          property_id: number
          property_medias: Json[] | null
          property_meta: Json | null
          surface: number | null
        }
        Insert: {
          address: string
          construction_year?: number | null
          created_at?: string | null
          floor_count?: number | null
          floor_nb?: number | null
          geo_coords?: Json | null
          has_cellar?: boolean | null
          has_elevator?: boolean | null
          has_garage: boolean
          has_terrace?: boolean | null
          owner_id: string
          price?: number | null
          property_id?: number
          property_medias?: Json[] | null
          property_meta?: Json | null
          surface?: number | null
        }
        Update: {
          address?: string
          construction_year?: number | null
          created_at?: string | null
          floor_count?: number | null
          floor_nb?: number | null
          geo_coords?: Json | null
          has_cellar?: boolean | null
          has_elevator?: boolean | null
          has_garage?: boolean
          has_terrace?: boolean | null
          owner_id?: string
          price?: number | null
          property_id?: number
          property_medias?: Json[] | null
          property_meta?: Json | null
          surface?: number | null
        }
      }
      tenant_files: {
        Row: {
          created_at: string | null
          tenant_file_id: number
          tenant_id: string
        }
        Insert: {
          created_at?: string | null
          tenant_file_id?: number
          tenant_id: string
        }
        Update: {
          created_at?: string | null
          tenant_file_id?: number
          tenant_id?: string
        }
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
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
