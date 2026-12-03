import { Database } from "@/types/database/schema";
import { SupabaseClient } from "@supabase/supabase-js";

// ? if not natively handle by supbase, a singleton pattern can be implemented here
export abstract class SupabaseService {
  supabaseBuilder: () => SupabaseClient<Database>;
  private _supabase: SupabaseClient<Database> | null = null;
  protected _isSingleSupabaseInstance: boolean = false;

  constructor(supabaseBuilder: () => SupabaseClient<Database> = null, isSingleSupabaseInstance: boolean = false) {
    this.supabaseBuilder = supabaseBuilder;
    this._isSingleSupabaseInstance = isSingleSupabaseInstance;
  }

  get supabase(): SupabaseClient<Database> {
    if (!this._supabase && this.supabaseBuilder) {
      this._supabase = this.supabaseBuilder();
    }
    return this._supabase;
  }

  set supabase(value: SupabaseClient<Database>) {
    this._supabase = value;
  }

  protected _refreshSupabaseInstance() {
    if (!this._isSingleSupabaseInstance || !this._supabase) {
      this._supabase = this.supabaseBuilder?.();
    }
  }
}
