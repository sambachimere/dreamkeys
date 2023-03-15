export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          profile_id: string;
          updated_at: string | null;
          first_name: string | null;
          last_name: string | null;
          avatar_url: string | null;
        };
        Insert: {
          profile_id: string;
          updated_at?: string | null;
          first_name?: string | null;
          last_name?: string | null;
          avatar_url?: string | null;
        };
        Update: {
          profile_id?: string;
          updated_at?: string | null;
          first_name?: string | null;
          last_name?: string | null;
          avatar_url?: string | null;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}
