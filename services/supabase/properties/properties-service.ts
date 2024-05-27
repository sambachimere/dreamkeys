import { SUPABASE_PUBLIC_STORAGE_URL } from "@/lib/supabase";
import { generatePropertySlug } from "@/lib/utils";
import { Applications } from "@/services/client/application-service";
import { Mandates } from "@/services/client/mandate-service";
import { Profiles, getProfileByUserId } from "@/services/client/profile-service";
import { PropertiesDocuments } from "@/services/client/properties-documents-service";
import { TenantFiles } from "@/services/client/tenant-files-service";
import { Tenants } from "@/services/client/tenant-service";
import { SupabaseService } from "@/services/supabase/_generic/supabase-service";
import { LatLngBounds } from "@/types/core/map/lat-lng-bounds";
import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";
import { PropertyPhoto } from "@/types/database/Properties/property-medias/PropertyPhoto";
import { ApplicationStatuses } from "@/types/database/application-statuses";
import { Database } from "@/types/database/schema";
import { PublicMediaFile } from "@/types/database/storage/public-media-storage";
import { UserTypes } from "@/types/database/user-types";
import { SupabaseClient } from "@supabase/supabase-js";

export type KeyOfProperties = keyof Properties["Row"];
export type AttributesOfProperties = { [key in KeyOfProperties]?: Properties["Row"][key] };
export type Properties = Database["public"]["Tables"]["properties"];
export type PropertiesWithAllRelations = Properties["Row"] & {
  /** owner's profile */
  profiles?: Profiles["Row"];
  properties_documents?: PropertiesDocuments["Row"][];
  applications?: (Applications["Row"] & {
    tenant_files?: TenantFiles["Row"] & {
      profiles: Profiles["Row"];
      tenants?: (Tenants["Row"] & {
        guarantors?: Database["public"]["Tables"]["guarantors"]["Row"][];
      })[];
    };
  })[];
  mandates?: Mandates["Row"][];
};

const SELECT_PROPERTIES_WITH_ALL_RELATIONS = `
  *
  , profiles(*)
  , properties_documents(*)
  , applications(*,
      tenant_files(*,
        profiles(*),
        tenants(*,
          guarantors(*)
        )
      )
    )
  , mandates(*)
`;
export abstract class PropertiesService extends SupabaseService {
  constructor(supabaseBuilder: () => SupabaseClient<Database>, isSingleSupabaseInstance: boolean = false) {
    super(supabaseBuilder, isSingleSupabaseInstance);
  }

  async getAllProperties() {
    const { data, error, status } = await this.supabase //
      .from("properties")
      .select("*");

    if (error && status !== 406) {
      throw error;
    }

    return data as Properties["Row"][];
  }

  async getFeaturedProperties() {
    const { data, error, status } = await this.supabase //
      .from("properties")
      .select("*")
      .match({ featured: true, published: true });

    if (error && status !== 406) {
      throw error;
    }

    return data as Properties["Row"][];
  }

  async getIsCurrentPropertyOccupied(params: { propertyId: Properties["Row"]["property_id"] }) {
    const { data, error, status } = await this.supabase //
      .from("properties")
      .select("applications(rental_end_date)")
      .eq("property_id", params.propertyId)
      .eq("applications.status", ApplicationStatuses.VALIDATED)
      .lte("applications.rental_start_date", new Date().toISOString())
      .or(`rental_end_date.is.NULL,rental_end_date.gt.${new Date().toISOString()}`, {
        referencedTable: "applications",
      });

    if (error && status !== 406) {
      throw error;
    }

    return Boolean(data?.[0].applications?.length > 0);
  }

  async getAvailablePropertiesByCoordinates(params: { mapBounds: LatLngBounds }) {
    const { mapBounds } = params;

    const properties = await this.supabase //
      .from("properties")
      .select("*")
      .gte("geo_coords->lat", mapBounds.southWest.lat)
      .gte("geo_coords->lng", mapBounds.southWest.lng)
      .lte("geo_coords->lat", mapBounds.northEast.lat)
      .lte("geo_coords->lng", mapBounds.northEast.lng)
      .eq("published", true)
      .neq("webpage_slug", null)
      .neq("webpage_slug", "");

    // console.log("getAvailablePropertiesByCoordinates -> properties", properties);

    return properties.data as Properties["Row"][];
  }

  async getUserProperties(params: { userId: string }) {
    if (!params.userId) {
      return console.warn("Unable to retrieve user properties: Missing params");
    }

    const { data, error, status } = await this.supabase //
      .from("properties")
      .select("*")
      .eq("owner_id", params.userId);

    if (error && status !== 406) {
      throw error;
    }

    return data as Properties["Row"][];
  }

  async getUserPropertiesByMandateId(params: { userId: string }) {
    // if (!params.userId || !params.mandateId) {
    if (!params.userId) {
      return console.warn("Unable to retrieve user properties by mandate id: missing params");
    }

    const userProfile = await getProfileByUserId({ userId: params.userId });

    // console.log("getUserPropertiesByMandateId -> userProfile:  ", userProfile);

    if (!userProfile) {
      return console.warn("Unable to retrieve user properties by mandate id: missing user profile");
    }

    const { data, error, status } = await this.supabase //
      .from("properties")
      .select("*")
      .eq("owner_id", params.userId)
      .eq("mandate_id", userProfile.last_mandate_id)
      .order("created_at", { ascending: true });

    if (error && status !== 406) {
      throw error;
    }

    // console.log("getUserPropertiesByMandateId: ", data);

    return data as Properties["Row"][];
  }

  async getUserPropertiesWithAllRelations(params: { userId: string }) {
    if (!params.userId) {
      console.warn("Unable to retrieve user properties: Missing params");
      return [];
    }

    const { data, error, status } = await this.supabase //
      .from("properties")
      .select(SELECT_PROPERTIES_WITH_ALL_RELATIONS)
      .eq("owner_id", params.userId)
      .order("created_at", { ascending: false });

    if (error && status !== 406) {
      console.error("Error fetching user properties: ", error);
      return [];
    }

    return data as PropertiesWithAllRelations[];
  }

  async getUserPropertiesByIdWithAllRelations(params: {
    userId: Properties["Row"]["owner_id"];
    propertyId: Properties["Row"]["property_id"];
  }) {
    if (!params.userId) {
      return console.warn("Unable to retrieve user properties: Missing params");
    }

    const { data, error, status } = await this.supabase //
      .from("properties")
      .select(SELECT_PROPERTIES_WITH_ALL_RELATIONS)
      .match({
        owner_id: params.userId,
        property_id: params.propertyId,
      })
      .single();

    if (error && status !== 406) {
      throw error;
    }

    return data as PropertiesWithAllRelations;
  }

  async getPropertyBySlug(slug: string) {
    try {
      let { data, error } = await this.supabase.from("properties").select("*").eq("webpage_slug", slug).single();

      if (error) {
        console.error("[Propert Service] getPropertyBySlug() ERROR", error);
        throw error;
      }

      return data as Properties["Row"];
    } catch (error) {
      console.error("[Propert Service] getPropertyBySlug() ERROR", error);
      throw error;
    }
  }

  async createProperties(params: { userId: string; properties: Properties["Insert"][] }) {
    if (!params.properties || params.properties.length <= 0) {
      console.warn("No properties to create");
      return [];
    }

    const userProfile = await getProfileByUserId({ userId: params.userId });

    if (userProfile && userProfile.type === UserTypes.TENANT) {
      console.warn(`Cannot create properties for current user type: ${userProfile.type}`);
      return [];
    }

    const lastReferenceNumber = await this.getLastCreatedPropertyReference();
    let referenceNumber = lastReferenceNumber ? lastReferenceNumber + 1 : 1;

    // const properties = params.properties.map((property) => ({
    //   ...property,
    //   owner_id: params.userId, // * to make sure correct owner_id is passed
    // }));

    const properties = params.properties.map((property) => {
      const newReference = referenceNumber;
      referenceNumber++;

      return {
        ...property,
        reference: newReference,
        webpage_slug: generatePropertySlug(property.address, property.furnished),
        owner_id: params.userId,
      };
    });

    console.log("createProperties -> properties", properties);

    const { data, error, status } = await this.supabase //
      .from("properties")
      .insert(properties)
      .select();

    console.log("createProperties -> data", data);
    console.log("createProperties -> error", error);

    if (error && status !== 406) {
      console.error("Error creating properties: ", error);
      return [];
    }

    return data as Properties["Row"][];
  }

  async getLastCreatedPropertyReference() {
    try {
      const { data, error } = await this.supabase
        .from("properties")
        .select("reference")
        .order("created_at", { ascending: false })
        .limit(1);

      if (error) {
        throw error;
      }

      if (data && data.length > 0) {
        const lastPropertyReference = data[0].reference;
        return lastPropertyReference;
      } else {
        return null; // No properties found
      }
    } catch (error) {
      console.error("Error fetching last property reference:", error);
      return null;
    }
  }

  async updateProperties(params: { userId: string; property: Properties["Update"] }) {
    console.log("updateProperties -> updateProperty ", params.property);
    if (!params.userId) {
      return console.warn("Unable to retrieve user properties: Missing params");
    }

    if (!params.property) {
      return console.warn("No properties to update");
    }

    const userProfile = await getProfileByUserId({ userId: params.userId });

    if (userProfile && userProfile.type === UserTypes.TENANT) {
      return console.warn(`Cannot create properties for current user type: ${UserTypes.TENANT}`);
    }

    const _webpage_slug =
      params.property.webpage_slug === null || params.property.webpage_slug.trim() === ""
        ? generatePropertySlug(params.property.address, params.property.furnished)
        : params.property.webpage_slug;

    console.log("updateProperties -> _webpage_slug", _webpage_slug);

    const property = {
      ...params.property,
      owner_id: params.userId, // * to make sure correct owner_id is passed
      webpage_slug: _webpage_slug,
    };

    const { error, status } = await this.supabase
      .from("properties")
      .update(property)
      .eq("property_id", property.property_id);

    if (error && status !== 406) {
      throw error;
    }
  }

  async deleteProperties(params: { propertyId: Properties["Row"]["property_id"] }) {
    if (!params.propertyId) {
      console.warn("Unable to delete property: Missing params");
      return;
    }

    const { error, status } = await this.supabase //
      .from("properties")
      .delete()
      .eq("property_id", params.propertyId);

    if (error && status !== 406) {
      console.warn(error);
      throw error;
    }
  }

  async uploadPropertyMediaFiles(userId: string, file: File) {
    const filePath = `${userId}/${file.name}`;

    const { error: uploadError } = await this.supabase.storage //
      .from("properties")
      .upload(filePath, file, { upsert: true });

    if (uploadError) {
      console.warn(uploadError);
      throw uploadError;
    }

    return filePath;
  }

  async deletePropertyMediaFiles(filePath: string[]) {
    const { error: uploadError } = await this.supabase.storage //
      .from("properties")
      .remove([...filePath]);

    if (uploadError) {
      console.warn(uploadError);
      throw uploadError;
    }
  }

  getPropertyMediaSrc(propertyMedia: PropertyMedia) {
    if (!propertyMedia) return;

    return `${SUPABASE_PUBLIC_STORAGE_URL}/properties/${propertyMedia.image_filepath}`;
  }

  async getPropertyImagesUrlsFromStorage(propertyId: Properties["Row"]["property_id"]) {
    if (!propertyId) return;

    const { data, error } = await this.supabase.storage.from("properties").list(String(propertyId));

    if (error) {
      console.error(error.message);
      return;
    }

    const images: PublicMediaFile[] = data.map((file) => {
      const filePath = `${propertyId}/${file.name}`;
      const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${propertyId}/${file.name}`;
      return { filePath, url: url };
    });

    return images;
  }

  async getPublicPropertyPhotosFromStorage(propertyId: Properties["Row"]["property_id"]) {
    if (!propertyId) return;

    const folderPath = `${propertyId}/photos`;
    const { data, error } = await this.supabase.storage.from("properties").list(folderPath);

    if (error) {
      console.error(error.message);
      return;
    }

    const images: PublicMediaFile[] = data.map((file) => {
      const filePath = `${folderPath}/${file.name}`;
      const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${folderPath}/${file.name}`;
      return { filePath, url: url };
    });

    return images;
  }

  async getPublicPropertyVirtualVisitsFromStorage(propertyId: Properties["Row"]["property_id"]) {
    if (!propertyId) return;

    const folderPath = `${propertyId}/virtual-visits`;
    const { data, error } = await this.supabase.storage.from("properties").list(`${folderPath}`);

    if (error) {
      console.error(error.message);
      return;
    }

    const images: PublicMediaFile[] = data.map((file) => {
      const filePath = `${folderPath}/${file.name}`;
      const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${folderPath}/${file.name}`;
      return { filePath, url: url };
    });

    return images;
  }

  async getPublicPropertyVideosFromStorage(propertyId: Properties["Row"]["property_id"]) {
    if (!propertyId) return;

    const folderPath = `${propertyId}/videos`;
    const { data, error } = await this.supabase.storage.from("properties").list(`${folderPath}`);

    if (error) {
      console.error(error.message);
      return;
    }

    const images: PublicMediaFile[] = data.map((file) => {
      const filePath = `${folderPath}/${file.name}`;
      const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${folderPath}/${file.name}`;
      return { filePath, url: url };
    });

    return images;
  }

  async getPublicPropertyPlansFromStorage(propertyId: Properties["Row"]["property_id"]) {
    if (!propertyId) return;

    const folderPath = `${propertyId}/plans`;
    const { data, error } = await this.supabase.storage.from("properties").list(`${folderPath}`);

    if (error) {
      console.error(error.message);
      return;
    }

    const images: PublicMediaFile[] = data.map((file) => {
      const filePath = `${folderPath}/${file.name}`;
      const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${folderPath}/${file.name}`;
      return { filePath, url: url };
    });

    return images;
  }

  getPublicUrlPropertyPhotos(propertyPhotos: PropertyPhoto[]) {
    if (!propertyPhotos || propertyPhotos.length <= 0) return [];

    const images: PublicMediaFile[] = propertyPhotos.map((propertyPhoto) => {
      const filePath = `${propertyPhoto.image_filepath}`;
      const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${filePath}`;
      return { filePath, url: url };
    });

    return images;
  }

  async getPropertyByReference(reference: string) {
    try {
      let { data, error } = await this.supabase
        .from("properties")
        .select("*")
        .match({ reference: reference, published: true });
      // console.log("get property by reference -> data", data);

      if (error) {
        // console.log("error getting property by reference", error);
        throw error;
      }

      return data as Properties["Row"][];
    } catch (error) {
      console.log("error getting property by reference", error);
      throw error;
    }
  }

  async getUserPropertiesByIdWithAllRelationsAdmin(params: { propertyId: Properties["Row"]["property_id"] }) {
    const { data, error, status } = await this.supabase //
      .from("properties")
      .select(SELECT_PROPERTIES_WITH_ALL_RELATIONS)
      .eq("property_id", params.propertyId)
      .single();

    if (error && status !== 406) {
      throw error;
    }

    return data as PropertiesWithAllRelations;
  }

  async getApplicationCountByPropertyId(params: { propertyId: Properties["Row"]["property_id"] }) {
    if (!params.propertyId) {
      console.warn("[Application Service] Unable to get application count: Missing params");
      return;
    }

    const { data, error } = await this.supabase //
      .from("properties")
      .select("*, applications(*)")
      .eq("property_id", params.propertyId)
      .eq("applications.status", ApplicationStatuses.VALIDATED);
    if (error) {
      console.error("[Application Service] Error getting application count", error);
      return;
    }

    return data?.[0]?.applications?.length;
  }
}
