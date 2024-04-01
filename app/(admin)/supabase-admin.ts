import 'server-only';

// import { createClient } from "@supabase/supabase-js";
// import { unstable_noStore as noStore } from "next/cache";

// import type { Database } from "@/types/database/schema";
// import { Properties, PropertiesWithAllRelations } from "@/services/client/properties-service";
// import { Mandates } from "@/services/client/mandates-legacy-service";
// import { Profiles } from "@/services/client/profile-service";
// import { Signatories } from "@/services/client/signatories-service";
// import { Payments } from "@/services/client/payments-service";
// import { InterventionWithAllRelations } from "@/services/client/intervention-service";
// import { Tenants } from "@/services/client/tenant-service";
// import { Guarantors } from "@/services/client/guarantor-service";
// import { ApplicationWithAllRelations } from "@/services/client/application-service";

// // Note: supabaseAdmin uses the SERVICE_ROLE_KEY which you must only use in a secure server-side context
// // as it has admin privileges and overwrites RLS policies!
// const supabaseAdmin = createClient<Database>(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
//   auth: {
//     autoRefreshToken: false,
//     persistSession: false,
//   },
// });
// // const supabaseAdmin = createClient<Database>(
// //   process.env.NEXT_PUBLIC_SUPABASE_URL || "",
// //   process.env.SUPABASE_SERVICE_ROLE_KEY || ""
// // );

// export async function getPropertiesWithAllRelations() {
//   const { data, error, status } = await supabaseAdmin //
//     .from("properties")
//     .select(
//       `
//         *
//         , properties_documents(*)
//         , applications(*,
//             tenant_files(*,
//               profiles(*),
//               tenants(*,
//                 guarantors(*)
//               )
//             )
//           )
//       `
//     )
//     .order("created_at", { ascending: false });

//   if (error && status !== 406) {
//     throw error;
//   }

//   return data as PropertiesWithAllRelations[];
// }

// export async function getPropertiesByIdWithAllRelations(params: { propertyId: Properties["Row"]["property_id"] }) {
//   if (!params.propertyId) {
//     return console.warn("Unable to retrieve property: Missing params");
//   }

//   const { data, error, status } = await supabaseAdmin //
//     .from("properties")
//     .select(
//       `
//         *
//         , properties_documents(*)
//         , applications(*,
//             tenant_files(*,
//               profiles(*),
//               tenants(*,
//                 guarantors(*)
//               )
//             )
//           )
//       `
//     )
//     .match({
//       property_id: params.propertyId,
//     })
//     .single();

//   // console.log("getPropertiesByIdWithAllRelations", data);

//   if (error && status !== 406) {
//     console.log("getPropertiesByIdWithAllRelations error", error);
//     throw error;
//   }

//   return data as PropertiesWithAllRelations;
// }

// export async function getPropertyById(params: { propertyId: Properties["Row"]["property_id"] }) {
//   noStore();

//   if (!params.propertyId) {
//     return console.warn("Unable to retrieve property: Missing params");
//   }

//   const { data, error, status } = await supabaseAdmin //
//     .from("properties")
//     .select("*")
//     .match({
//       property_id: params.propertyId,
//     })
//     .single();

//   console.log("getPropertyById", data);

//   if (error && status !== 406) {
//     console.log("getPropertyById error", error);
//     throw error;
//   }

//   return data as Properties["Row"];
// }

// export async function publishProperty(params: { propertyId: Properties["Row"]["property_id"]; publish: boolean }) {
//   if (!params.propertyId) {
//     return console.warn("Unable to publish property: Missing params");
//   }

//   const { data, error, status } = await supabaseAdmin //
//     .from("properties")
//     .update({ published: params.publish })
//     .match({
//       property_id: params.propertyId,
//     })
//     .select()
//     .single();

//   // console.log("publishProperty", data);
//   // console.log("publishProperty error", error);

//   if (error && status !== 406) {
//     console.log("publishProperty error", error);
//     throw error;
//   }

//   return data as PropertiesWithAllRelations;
// }

// export async function updateProperty(params: { property: Properties["Row"] }) {
//   if (!params.property) {
//     return console.warn("Unable to update property: Missing params");
//   }

//   const { data, error, status } = await supabaseAdmin //
//     .from("properties")
//     .update(params.property)
//     .match({
//       property_id: params.property.property_id,
//     })
//     .select()
//     .single();

//   console.log("updateProperty", data);
//   console.log("updateProperty error", error);

//   if (error && status !== 406) {
//     console.log("updateProperty error", error);
//     throw error;
//   }

//   return data as PropertiesWithAllRelations;
// }

// export async function uploadPropertyMediaFiles(ownerId, file: File) {
//   const filePath = `${ownerId}/${file.name}`;

//   const { error: uploadError } = await supabaseAdmin.storage //
//     .from("properties")
//     .upload(filePath, file, { upsert: true });

//   if (uploadError) {
//     console.warn(uploadError);
//     throw uploadError;
//   }

//   return filePath;
// }

// export async function getPropertyImagePublicUrl(filePath: string) {
//   try {
//     const { data } = await supabaseAdmin.storage //
//       .from("properties")
//       .getPublicUrl(filePath);

//     return data;
//   } catch (error) {
//     console.log("getPropertyImagesPublicUrls error", error);
//     throw error;
//   }
// }

// export async function deletePropertyMediaFiles(filePath: string) {
//   console.log("deletePropertyMediaFiles filePath", filePath);
//   const { data, error: deleteError } = await supabaseAdmin.storage //
//     .from("properties")
//     .remove([filePath]);
//   // .remove([...filePath]);

//   console.log("deletePropertyMediaFiles data", data);
//   console.log("deletePropertyMediaFiles deleteError", deleteError);

//   if (deleteError) {
//     console.warn(deleteError);
//     throw deleteError;
//   }
// }

// export async function getMandateByPropertyId(params: { propertyId: number }) {
//   if (!params.propertyId) {
//     console.warn("Unable to retrieve mandate: missing params");
//     return;
//   }

//   const { data, error, status } = await supabaseAdmin.rpc("get_mandate", {
//     p_property_id: params.propertyId,
//   });

//   // console.log("getMandateByPropertyId -> data", data);

//   if (error && status !== 406) {
//     console.error(error);
//   }

//   const mandate = data[0];

//   return mandate as Mandates["Row"];
// }

// export async function getProfileByUserId(params: { userId: string }) {
//   if (!params.userId) {
//     console.warn("Unabled to retrieve user profile: Missing params");
//     return;
//   }

//   const { data, error, status } = await supabaseAdmin //
//     .from("profiles")
//     .select("*")
//     .eq("profile_id", params.userId)
//     .single();

//   if (error && status !== 406) {
//     throw error;
//   }

//   return data as Profiles["Row"];
// }

// export async function getSignatoriesByMandateId(params: { mandateId: number }) {
//   if (!params.mandateId) {
//     console.warn("Unable to retrieve signatories: missing params");
//     return;
//   }

//   const { data, error, status } = await supabaseAdmin //
//     .from("signatories")
//     .select("*")
//     .eq("mandate_id", params.mandateId);

//   if (error && status !== 406) {
//     console.error(error);
//     // throw error;
//   }

//   return data as Signatories["Row"][];
// }

// export async function getAllPaymentsByPropertyId(params: { propertyId: number }) {
//   // console.log("getPaymentsByPropertyIdAdmin params: ", params);

//   const { data, error, status } = await supabaseAdmin //
//     .from("payments")
//     .select("*")
//     .eq("property_id", params.propertyId)
//     .order("date", { ascending: false });

//   if (error && status !== 406) {
//     console.warn(error);
//     throw error;
//   }

//   return data as Payments["Row"][];
// }

// //* TENANTS & GUARANTORS SERVICES - START
// export async function getTenantFilesWithAllRelations() {
//   const { data, error, status } = await supabaseAdmin
//     .from("tenant_files")
//     .select(
//       `
//         *
//         , profiles(*)
//         , tenants(*,
//             guarantors(*)
//           )
//       `
//     )
//     .order("created_at", { ascending: false });

//   if (error && status !== 406) {
//     throw error;
//   }

//   return data as any[];
// }

// export async function getTenantFileById(params: { tenantFileId: number }) {
//   if (!params.tenantFileId) {
//     console.warn("Unable to retrieve tenant file: missing params");
//     return;
//   }

//   const { data, error, status } = await supabaseAdmin //
//     .from("tenant_files")
//     .select("*")
//     .eq("tenant_file_id", params.tenantFileId)
//     .single();

//   if (error && status !== 406) {
//     throw error;
//   }

//   return data as any;
// }

// export async function getTenantsByTenantFileId(params: { tenantFileId }) {
//   if (!params.tenantFileId) {
//     console.warn("Unable to retrieve tenant file: Missing params");
//     return;
//   }

//   const { data, error, status } = await supabaseAdmin
//     .from("tenants")
//     .select(`*, tenant_files(*)`)
//     .eq("tenant_file_id", params.tenantFileId);

//   if (error && status !== 406) {
//     console.warn(error);
//   }

//   return data as Tenants["Row"][];
// }

// export async function getGuarantorsByTenant(params: { tenantId: Tenants["Row"]["tenant_id"] }) {
//   if (!params.tenantId) {
//     console.warn("Unable to retrieve tenant's guarantors : Missing params");
//     return;
//   }

//   const { data, error, status } = await supabaseAdmin.from("guarantors").select("*").eq("tenant_id", params.tenantId);

//   if (error && status !== 406) {
//     console.warn(error);
//   }

//   return data as Guarantors["Row"][];
// }
// //* TENANTS SERVICES - END

// //* INTERVENTIONS SERVICES - START
// export async function getInterventions() {
//   const { data, error, status } = await supabaseAdmin
//     .rpc("get_interventions")
//     .order("intervention_created_at", { ascending: false });
//   // const { data, error, status } = await supabaseAdmin
//   //   .from("interventions")
//   //   .select(`*, properties(*), tenant_files(*), payments(*)`);

//   console.log("getInterventions -> data: ", data);

//   if (error && status !== 406) {
//     console.warn(error);
//     throw error;
//   }

//   // return data as InterventionWithAllRelations[];
//   return data;
// }
// //* INTERVENTIONS SERVICES - END

// //* APPLICATIONS SERVICES - START
// export async function getApplications() {
//   const { data, error } = await supabaseAdmin //
//     .from("applications")
//     .select(`*, properties(*), tenant_files(*, profiles(*), tenants(*, guarantors(*)))`);

//   if (error) {
//     console.warn("error", error);
//   }

//   return data as ApplicationWithAllRelations[];
// }

// export async function getPropertiesWithApplications() {
//   const { data, error } = await supabaseAdmin.rpc("get_properties_with_applications").order("created_at", { ascending: false });

//   if (error) {
//     throw error;
//   }

//   return data;
// }

// export async function getPropertiesWithApplicationsSummaries() {
//   const { data, error } = await supabaseAdmin
//     .rpc("get_properties_with_applications_summaries")
//     .eq("published", true)
//     .order("created_at", { ascending: false });

//   if (error) {
//     throw error;
//   }

//   return data;
// }

// export async function getApplicationsByProperty(params: { webpageSlug }) {
//   console.log("getApplicationsByProperty params: ", params);
//   const { data, error } = await supabaseAdmin.rpc("get_applications_by_property", {
//     p_webpage_slug: params.webpageSlug,
//   });

//   if (error) {
//     throw error;
//   }

//   return data;
// }

// export async function getApplicationById(params: { applicationId }) {
//   console.log("getApplicationsByProperty params: ", params);
//   const { data, error } = await supabaseAdmin
//     .rpc("get_application_by_id", {
//       p_application_id: params.applicationId,
//     })
//     .single();

//   if (error) {
//     throw error;
//   }

//   return data;
// }

// export async function showApplicationToOwner(params: { applicationId; updates }) {
//   if (!params.applicationId || !params.updates) {
//     return console.warn("Unable to show application to owner: Missing params");
//   }

//   const { data, error, status } = await supabaseAdmin //
//     .from("applications")
//     .update({ ...params.updates })
//     .eq("application_id", params.applicationId)
//     .select()
//     .single();

//   console.log("showApplicationToOwner", data);
//   console.log("showApplicationToOwner error", error);

//   if (error && status !== 406) {
//     console.log("showApplicationToOwner error", error);
//     throw error;
//   }

//   return data as ApplicationWithAllRelations;
// }

// export async function getValidatedApplicationForProperty(params: { propertyId; ownerId: string }) {
//   const { data, error } = await supabaseAdmin.rpc("get_validated_application_for_property", {
//     p_property_id: params.propertyId,
//     p_owner_id: params.ownerId,
//   });

//   if (error) {
//     throw error;
//   }

//   const validatedApplication = data[0];

//   return validatedApplication;
// }

// //* APPLICATIONS SERVICES - END
