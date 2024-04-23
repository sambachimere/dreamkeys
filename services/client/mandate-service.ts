import { createClient } from "@/lib/supabase/client";
import { Profiles } from "@/services/client/profile-service";
import { Properties } from "@/services/client/properties-service";
import { Database } from "@/types/database/schema";

export type Mandates = Database["public"]["Tables"]["mandates"];
export type MandatesWithAllRelations = Mandates["Row"] & {
  profile: Profiles["Row"];
  property: Properties["Row"];
};

export async function getMandatesByProfileId({ profileId }: { profileId: Profiles["Row"]["profile_id"] }) {
  if (!profileId) {
    console.warn("[Mandate Service] getMandatesByProfileId(), unable to retrieve mandates: missing params");
    return;
  }

  const supabase = createClient();
  const { data, error } = await supabase //
    .from("mandates")
    .select("*")
    .eq("profile_id", profileId);

  if (error) {
    console.warn("[Mandate Service] getMandatesByProfileId() ERROR", error);
    return;
  }

  return data;
}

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

export async function getMandateById({ mandateId }: { mandateId: Mandates["Row"]["id"] }) {
  if (!mandateId) {
    console.warn("[Mandate Service] getMandateById(), unable to retrieve mandate: missing params");
    return;
  }

  const supabase = createClient();
  const { data, error } = await supabase //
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

export async function updateMandateById({
  mandateId,
  mandate,
}: {
  mandateId: Mandates["Row"]["id"];
  mandate: Mandates["Update"];
}) {
  if (!mandateId || !mandate) {
    console.warn("[Mandate Service] updateMandateById(), unable to update mandate: missing params");
    return;
  }

  const supabase = createClient();
  const { data, error } = await supabase //
    .from("mandates")
    .update(mandate)
    .eq("id", mandateId);

  if (error) {
    console.warn("[Mandate Service] updateMandateById() ERROR", error);
    return;
  }

  return data;
}

export async function upsertMandate({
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

  const supabase = createClient();
  const { data, error } = await supabase //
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

export async function deleteMandateById({ mandateId }: { mandateId: Mandates["Row"]["id"] }) {
  if (!mandateId) {
    console.warn("[Mandate Service] deleteMandateById(), unable to delete mandate: missing params");
    return;
  }

  const supabase = createClient();
  const { data, error } = await supabase //
    .from("mandates")
    .delete()
    .eq("id", mandateId);

  if (error) {
    console.warn("[Mandate Service] deleteMandateById() ERROR", error);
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

export function getMandateDocumentUrl({
  profileId,
  propertyId,
  fileName,
}: {
  profileId: Profiles["Row"]["profile_id"];
  propertyId: Properties["Row"]["property_id"];
  fileName: string;
}) {
  if (!profileId || !propertyId || !fileName) {
    console.warn("[Mandate Service] getMandateDocumentUrl(), unable to retrieve document url: missing params");
    return;
  }

  const filePath = `${profileId}/${propertyId}/${fileName}`;

  const supabase = createClient();
  const { data } = supabase.storage //
    .from("mandates")
    .getPublicUrl(filePath);

  return data.publicUrl;
}
