import { Guarantors } from "@/services/client/guarantor-service";
import { Mandates } from "@/services/client/mandates-legacy-service";
import { Profiles } from "@/services/client/profile-service";
import { Properties } from "@/services/client/properties-service";
import { TenantFiles } from "@/services/client/tenant-files-service";
import { Tenants } from "@/services/client/tenant-service";
import { MandateMetadata } from "@/types/database/profiles/mandata-metadata";

export type OnboardingMetadata = OnboardingOwnerMetadata & OnboardingTenantMetadata;

export type OnboardingOwnerMetadata = {
  currentProfile: Profiles["Row"];
  currentProperty: Properties["Row"];
  currentMandate: Mandates["Row"] & {
    mandate_metadata: MandateMetadata;
  };
};

export type OnboardingTenantMetadata = {
  currentProfile: Profiles["Row"];
  currentTenantFile: TenantFiles["Row"];
  currentTenants: Tenants["Row"][];
  currentGuarantors: Guarantors["Row"][];
};
