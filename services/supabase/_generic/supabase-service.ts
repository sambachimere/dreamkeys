import { Database } from "@/types/database/schema";
import { SupabaseClient } from "@supabase/supabase-js";

// ? if not natively handle by supbase, a singleton pattern can be implemented here
export abstract class SupabaseService {
  supabaseBuilder: () => SupabaseClient<Database>;
  supabase: SupabaseClient<Database>;
  protected _isSingleSupabaseInstance: boolean = false;

  constructor(supabaseBuilder: () => SupabaseClient<Database> = null, isSingleSupabaseInstance: boolean = false) {
    this.supabaseBuilder = supabaseBuilder;
    this.supabase = this.supabaseBuilder?.();
    this._isSingleSupabaseInstance = isSingleSupabaseInstance;
  }

  protected _refreshSupabaseInstance() {
    if (!this._isSingleSupabaseInstance) {
      this.supabase = this.supabaseBuilder?.();
    }
  }
}
