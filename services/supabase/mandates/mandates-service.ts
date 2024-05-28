import { Profiles } from "@/services/client/profile-service";
import { Properties } from "@/services/client/properties-service";
import { SupabaseService } from "@/services/supabase/_generic/supabase-service";
import { Database } from "@/types/database/schema";
import { SupabaseClient } from "@supabase/supabase-js";

export type Mandates = Database["public"]["Tables"]["mandates"];
export type MandatesWithAllRelations = Mandates["Row"] & {
  profiles?: Profiles["Row"];
  properties?: Properties["Row"];
};

const SELECT_MANDATES_WITH_ALL_RELATIONS = `
  *,
  profiles(*),
  properties(*)
`;

export abstract class MandatesService extends SupabaseService {
  constructor(supabaseBuilder: () => SupabaseClient<Database>, isSingleSupabaseInstance: boolean = false) {
    super(supabaseBuilder, isSingleSupabaseInstance);
  }

  async getMandatesByProfileId({ profileId }: { profileId: Profiles["Row"]["profile_id"] }) {
    if (!profileId) {
      console.warn("[Mandate Service] getMandatesByProfileId(), unable to retrieve mandates: missing params");
      return;
    }

    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase //
      .from("mandates")
      .select(SELECT_MANDATES_WITH_ALL_RELATIONS)
      .eq("profile_id", profileId)
      .order("created_at", { ascending: false });

    if (error) {
      console.warn("[Mandate Service] getMandatesByProfileId() ERROR", error);
      return;
    }

    return data as MandatesWithAllRelations[];
  }

  async getMandateByPropertyId({ propertyId }: { propertyId: Properties["Row"]["property_id"] }) {
    if (!propertyId) {
      console.warn("[Mandate Service] getMandateByPropertyId(), unable to retrieve mandates: missing params");
      return;
    }

    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase //
      .from("mandates")
      .select("*")
      .eq("property_id", propertyId);

    if (error) {
      console.warn("[Mandate Service] getMandateByPropertyId() ERROR", error);
      return;
    }

    console.log("getMandateByPropertyId() -> data :", data);
    return data;
  }

  async getMandateById({ mandateId }: { mandateId: Mandates["Row"]["id"] }) {
    if (!mandateId) {
      console.warn("[Mandate Service] getMandateById(), unable to retrieve mandate: missing params");
      return;
    }

    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase //
      .from("mandates")
      .select("*")
      .eq("id", mandateId)
      .single();

    if (error) {
      console.warn("[Mandate Service] getMandateById() ERROR", error);
      return;
    }

    return data;
  }

  async createMandate({
    profileId,
    mandate,
  }: {
    profileId: Profiles["Row"]["profile_id"];
    mandate: Mandates["Insert"];
  }) {
    if (!profileId || !mandate) {
      console.warn("[Mandate Service] createMandate(), unable to create mandate: missing params");
      return;
    }

    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase //
      .from("mandates")
      .insert({
        profile_id: profileId,
        ...mandate,
      })
      .select()
      .single();

    if (error) {
      console.warn("[Mandate Service] createMandate() ERROR", error);
      return;
    }

    return data;
  }

  async updateMandateById({ mandateId, mandate }: { mandateId: Mandates["Row"]["id"]; mandate: Mandates["Update"] }) {
    if (!mandateId || !mandate) {
      console.warn("[Mandate Service] updateMandateById(), unable to update mandate: missing params");
      return;
    }

    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase //
      .from("mandates")
      .update(mandate)
      .eq("id", mandateId)
      .select();

    if (error) {
      console.warn("[Mandate Service] updateMandateById() ERROR", error);
      throw error;
    }

    return data?.[0] as Mandates["Row"];
  }

  async upsertMandate({
    profileId,
    mandate,
  }: {
    profileId: Profiles["Row"]["profile_id"];
    mandate: Mandates["Insert"];
  }) {
    if (!profileId || !mandate) {
      console.warn("[Mandate Service] upsertMandate(), unable to upsert mandate: missing params");
      return;
    }

    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase //
      .from("mandates")
      .upsert({
        profile_id: profileId,
        ...mandate,
      });

    if (error) {
      console.warn("[Mandate Service] upsertMandate() ERROR", error);
      return;
    }

    return data;
  }

  async deleteMandateById({ mandateId }: { mandateId: Mandates["Row"]["id"] }) {
    if (!mandateId) {
      console.warn("[Mandate Service] deleteMandateById(), unable to delete mandate: missing params");
      return;
    }

    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase //
      .from("mandates")
      .delete()
      .eq("id", mandateId);

    if (error) {
      console.warn("[Mandate Service] deleteMandateById() ERROR", error);
      return;
    }

    return data;
  }

  async uploadMandateDocument({
    profileId,
    propertyId,
    file,
  }: {
    profileId: Profiles["Row"]["profile_id"];
    propertyId: Properties["Row"]["property_id"];
    file: File;
  }) {
    if (!profileId || !propertyId || !file) {
      console.warn("[Mandate Service] uploadMandateDocument(), unable to upload document: missing params");
      return;
    }

    this._refreshSupabaseInstance();

    const filePath = `${profileId}/${propertyId}/${file.name} - ${new Date().toISOString()}`;

    const { data, error } = await this.supabase.storage //
      .from("mandates")
      .upload(filePath, file);

    if (error) {
      console.warn("[Mandate Service] uploadMandateDocument() ERROR", error);
      return;
    }

    return data.path;
  }

  async getMandateDocumentBlob({ documentStoragePath }: { documentStoragePath: string }) {
    if (!documentStoragePath) {
      console.warn("[Mandate Service] getMandateDocumentBlob(), unable to retrieve document: missing params");
      return;
    }

    this._refreshSupabaseInstance();

    console.log("documentStoragePath", documentStoragePath);
    const { data, error } = await this.supabase.storage.from("mandates").download(documentStoragePath);

    if (error) {
      console.warn("[Mandate Service] getMandateDocumentBlob() ERROR", error);
      throw error;
    }

    return data;
  }
}
