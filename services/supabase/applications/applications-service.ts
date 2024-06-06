import { Guarantors } from "@/services/client/guarantor-service";
import { Profiles } from "@/services/client/profile-service";
import { Properties } from "@/services/client/properties-service";
import { TenantFiles } from "@/services/client/tenant-files-service";
import { Tenants } from "@/services/client/tenant-service";
import { SupabaseService } from "@/services/supabase/_generic/supabase-service";
import { ApplicationStatuses } from "@/types/database/application-statuses";
import { Database } from "@/types/database/schema";
import { SupabaseClient } from "@supabase/supabase-js";

export type Applications = Database["public"]["Tables"]["applications"];
export type ApplicationWithProperties = Applications["Row"] & { properties: Properties["Row"] };
export type ApplicationWithAllRelations = Applications["Row"] & {
  properties: Properties["Row"];
  tenant_files: TenantFiles["Row"] & {
    profiles: Profiles["Row"];
    tenants?: (Tenants["Row"] & {
      guarantors?: Guarantors["Row"][];
    })[];
  };
};

const SELECT_APPLICATIONS_WITH_ALL_RELATIONS = `
  *,
  properties(*),
  tenant_files(*,
    profiles(*),
    tenants(*,
      guarantors(*)
    )
  )
`;

export abstract class ApplicationsService extends SupabaseService {
  constructor(supabaseBuilder: () => SupabaseClient<Database>, isSingleSupabaseInstance: boolean = false) {
    super(supabaseBuilder, isSingleSupabaseInstance);
  }

  async getApplicationById(params: { applicationId: Applications["Row"]["application_id"] }) {
    if (!params.applicationId) {
      console.warn("Unable to retrieve application: Missing params");
      return;
    }

    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase //
      .from("applications")
      .select(SELECT_APPLICATIONS_WITH_ALL_RELATIONS)
      .eq("application_id", params.applicationId)
      .single();

    if (error) {
      console.warn("error", error);
    }

    return data as ApplicationWithAllRelations;
  }

  async getApplicationsByUserId(params: { userId: Profiles["Row"]["profile_id"] }) {
    if (!params.userId) {
      console.warn("Unable to retrieve user applications: Missing params");
      return;
    }

    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase //
      .from("applications")
      .select(SELECT_APPLICATIONS_WITH_ALL_RELATIONS)
      .match({
        "tenant_files.user_id": params.userId,
      })
      .order("application_id", { ascending: true });

    if (error) {
      console.warn("error", error);
    }

    return data as ApplicationWithAllRelations[];
  }

  async getApplicationsByOwnerId(params: { ownerId: Profiles["Row"]["profile_id"] }) {
    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase //
      .from("applications")
      .select(SELECT_APPLICATIONS_WITH_ALL_RELATIONS)
      .match({
        "properties.owner_id": params.ownerId,
      })
      .order("application_id", { ascending: true });

    if (error) {
      console.warn("error", error);
    }

    return data as ApplicationWithAllRelations[];
  }

  async getApplicationsByPropertyIds(params: { propertyIds: Properties["Row"]["property_id"][] }) {
    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase //
      .from("applications")
      .select(SELECT_APPLICATIONS_WITH_ALL_RELATIONS)
      .in("property_id", params.propertyIds)
      .order("application_id", { ascending: true });

    if (error) {
      console.warn("error", error);
    }

    return data as ApplicationWithAllRelations[];
  }

  async getUserApplicationForProperty(params: { propertyId: Properties["Row"]["property_id"]; tenantFileId }) {
    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase //
      .from("applications")
      .select("*")
      .match({
        property_id: params.propertyId,
        tenant_file_id: params.tenantFileId,
      })
      .order("created_at", { ascending: false });

    if (error) {
      console.warn("error", error);
    }

    return data?.[0] as Applications["Row"];
  }

  async getApplicationsByTenantFileId(params: { tenantFileId: TenantFiles["Row"]["tenant_file_id"] }) {
    if (!params.tenantFileId) {
      console.warn("Unable to retrieve applications by tenant file: Missing params");
      return null;
    }

    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase //
      .from("applications")
      .select(SELECT_APPLICATIONS_WITH_ALL_RELATIONS)
      .eq("tenant_file_id", params.tenantFileId)
      .order("application_id", { ascending: true });

    if (error) {
      console.warn("error", error);
      throw error;
    }

    return data as ApplicationWithAllRelations[];
  }

  async getOngoingApplicationByTenantFileId(params: { tenantFileId: TenantFiles["Row"]["tenant_file_id"] }) {
    if (!params.tenantFileId) {
      console.warn("Unable to retrieve applications by tenant file: Missing params");
      return null;
    }

    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase //
      .from("applications")
      .select(SELECT_APPLICATIONS_WITH_ALL_RELATIONS)
      .eq("tenant_file_id", params.tenantFileId)
      .lte("rental_start_date", new Date().toISOString())
      .or(`rental_end_date.is.NULL,rental_end_date.gt.${new Date().toISOString()}`)
      .order("application_id", { ascending: true });

    if (error) {
      console.warn("error", error);
      throw error;
    }

    return data?.[0] as ApplicationWithAllRelations;
  }

  async createApplication(params: {
    tenantFile: TenantFiles["Row"];
    property: Properties["Row"];
    rentalStartDate: string;
    name: string;
  }) {
    if (!params.tenantFile || !params.property) {
      console.warn("Unable to create application: Missing params");
      return;
    }

    const _application: Applications["Insert"] = {
      tenant_file_id: params.tenantFile.tenant_file_id,
      property_id: params.property.property_id,
      status: ApplicationStatuses.PENDING,
      rental_start_date: params.rentalStartDate,
      name: params.name,
    };

    this._refreshSupabaseInstance();

    const { data, error, status } = await this.supabase //
      .from("applications")
      .insert(_application)
      .select()
      .single();

    if (error && status !== 406) {
      console.warn(error);
    }

    return data as Applications["Row"];
  }

  async updateApplication(params: { application: Applications["Update"] }) {
    if (!params.application) {
      console.warn("Unable to update application: Missing params");
      return;
    }

    this._refreshSupabaseInstance();

    const { data, error, status } = await this.supabase //
      .from("applications")
      .update(params.application)
      .eq("application_id", params.application.application_id)
      .select()
      .single();

    if (error && status !== 406) {
      console.warn(error);
    }

    return data as Applications["Row"];
  }

  async updateApplicationByApplicationId(params: {
    applicationId: Applications["Update"]["application_id"];
    application: Applications["Update"];
  }) {
    if (!params.application) {
      console.warn("[Application Service] Unable to update application: Missing params");
      return;
    }

    this._refreshSupabaseInstance();

    const { data, error, status } = await this.supabase //
      .from("applications")
      .update(params.application)
      .eq("application_id", params.applicationId)
      .select();

    if (error && status !== 406) {
      console.warn("[Application Service] Error while updating application by applicationId", error);
    }

    return data?.[0] as Applications["Row"];
  }

  async deleteApplication(params: { applicationId: Applications["Row"]["application_id"] }) {
    if (!params.applicationId) {
      console.warn("Unable to delete application: Missing params");
      return;
    }

    this._refreshSupabaseInstance();

    const { error } = await this.supabase //
      .from("applications")
      .delete()
      .eq("application_id", params.applicationId);

    if (error) {
      console.warn(error);
      throw error;
    }
  }

  async getUserCurrentApplicationCount(params: { userId: Profiles["Row"]["profile_id"] }) {
    if (!params.userId) {
      console.warn("Unable to retrieve user application count: Missing params");
      return;
    }

    this._refreshSupabaseInstance();

    const { data: applicationCount, error } = await this.supabase //
      .rpc("get_user_current_application_count", { p_user_id: params.userId });

    if (error) {
      console.warn(error);
      return -1;
    }

    return applicationCount;
  }

  async updateApplicationStatus(params: { applicationId: number; status: ApplicationStatuses }) {
    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase
      .from("applications")
      .update({ status: params.status })
      .eq("application_id", params.applicationId)
      .select();

    if (error) {
      console.error("[Application Service] error updating application status", error);
      throw error;
    }

    return data;
  }

  async getValidatedApplicationForProperty(params: { propertyId: string; ownerId: string }) {
    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase.rpc("get_validated_application_for_property", {
      p_property_id: Number(params.propertyId),
      p_owner_id: params.ownerId,
    });

    let application = data[0] || null;

    if (error) {
      console.error(error);
    }

    return application;
  }

  async getLastValidatedApplicationForTenantFile(params: { tenantFileId: number }) {
    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase
      .from("applications")
      .select(SELECT_APPLICATIONS_WITH_ALL_RELATIONS)
      .match({
        tenant_file_id: params.tenantFileId,
        status: ApplicationStatuses.VALIDATED,
      })
      .order("created_at", { ascending: false })
      .limit(1);

    if (error) {
      console.error(error);
    }

    return data?.[0] as ApplicationWithAllRelations;
  }

  async getPaymentsByApplicationIdByPeriod(params: { applicationId; startDate; endDate }) {
    console.log("getPaymentsByApplicationIdByPeriod -> params", params);

    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase.rpc("get_payments_by_application_id_by_period", {
      p_application_id: params.applicationId,
      p_start_date: params.startDate,
      p_end_date: params.endDate,
    });

    console.log("getPaymentsByApplicationIdByPeriod -> data", data);

    if (error) {
      console.error(error);
    }

    return data;
  }

  async confirmedApplicationsByApplicationId(params: { applicationId?: Applications["Row"]["application_id"] }) {
    if (!params.applicationId) {
      console.warn("[Application Service] Unable to cancel applications: Missing params");
      return;
    }

    this._refreshSupabaseInstance();

    const { data } = await this.supabase //
      .from("applications")
      .update({ status: ApplicationStatuses.CONFIRMED })
      .eq("application_id", params.applicationId)
      .select();

    await this.supabase
      .from("applications")
      .update({ status: ApplicationStatuses.CANCELED })
      .eq("property_id", data[0].property_id)
      .neq("application_id", params.applicationId);

    return data?.[0] as Applications["Row"];
  }

  async uploadLeaseDocument({
    tenantFileId,
    file,
  }: {
    tenantFileId: TenantFiles["Row"]["tenant_file_id"];
    file: File;
  }) {
    if (!tenantFileId || !file) {
      console.warn("[Application Service] uploadLeaseDocument(), unable to upload document: missing params");
      return;
    }

    const filePath = `${tenantFileId}/lease-document/${file.name} - ${new Date().toISOString()}`;

    this._refreshSupabaseInstance();

    const { data, error } = await this.supabase.storage //
      .from("tenant-files")
      .upload(filePath, file);

    if (error) {
      console.warn("[Application Service] uploadLeaseDocument() ERROR", error);
      return;
    }

    return data.path;
  }
}
