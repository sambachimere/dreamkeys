import { Profiles } from "@/services/client/profile-service";
import { SupabaseService } from "@/services/supabase/_generic/supabase-service";
import { Database } from "@/types/database/schema";
import { SupabaseClient } from "@supabase/supabase-js";

export type UsersAdmin = Database["public"]["Tables"]["users_admin"];
export type UsersAdminWithAllRelations = Database["public"]["Tables"]["users_admin"]["Row"] & {
  profiles: Profiles;
};

export abstract class UsersAdminService extends SupabaseService {
  constructor(supabaseBuilder: () => SupabaseClient<Database>, isSingleSupabaseInstance: boolean = false) {
    super(supabaseBuilder, isSingleSupabaseInstance);
  }

  async getIsUserAdmin({ profileId }: { profileId: Profiles["Row"]["profile_id"] }) {
    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase //
      .from("users_admin")
      .select("*")
      .eq("profile_id", profileId)
      .eq("has_admin_access", true);

    if (error) {
      throw error;
    }

    if (data.length === 0) {
      return false;
    }

    const foundIndex = data.findIndex(
      (userAdmin) => userAdmin.profile_id === profileId && userAdmin.has_admin_access === true,
    );

    return foundIndex !== -1;
  }
}
