import { createClient } from "@/lib/supabase/client";
import { Profiles } from "@/services/client/profile-service";
import { Properties } from "@/services/client/properties-service";
import { Database } from "@/types/database/schema";

export type Mandates = Database["public"]["Tables"]["mandates"];
export type MandatesWithAllRelations = Mandates["Row"] & {
  profiles: Profiles["Row"];
  properties: Properties["Row"];
};

export async function getMandateByPropertyId({ propertyId }: { propertyId: Properties["Row"]["property_id"] }) {
  if (!propertyId) {
    console.warn("[Mandate Service] getMandateByPropertyId(), unable to retrieve mandates: missing params");
    return;
  }

  const supabase = createClient();
  const { data, error } = await supabase //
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

export async function createMandate({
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

  const supabase = createClient();
  const { data, error } = await supabase //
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

export async function uploadMandateDocument({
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

  const filePath = `${profileId}/${propertyId}/${file.name} - ${new Date().toISOString()}`;

  const supabase = createClient();
  const { data, error } = await supabase.storage //
    .from("mandates")
    .upload(filePath, file);

  if (error) {
    console.warn("[Mandate Service] uploadMandateDocument() ERROR", error);
    return;
  }

  return data.path;
}
