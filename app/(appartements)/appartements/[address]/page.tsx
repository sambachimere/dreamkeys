import { getUser } from "@/services/server/auth-service";
import { getUserTenantFile } from "@/services/client/tenant-files-service";
import { Metadata, ResolvingMetadata } from "next";
import { getPropertyImagePublicUrl } from "@/services/admin/properties-service";
import { PropertyPhoto } from "@/types/database/Properties/PropertyPhoto";
import { Profiles, getProfileByUserId } from "@/services/server/profile-service";
import { TenantFiles } from "@/services/server/tenant-file-service";
import { propertiesServiceClient } from "@/services/supabase/properties/properties-service-client";
import { applicationsServiceAdmin } from "@/services/supabase/applications/applications-service-server";
import { Appartement } from "@/app/(appartements)/appartements/[address]/appartement";

export const dynamic = "force-dynamic";

type Props = {
  params: { address: string };
};
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const property = await propertiesServiceClient.getPropertyBySlug(params.address);
  const propertyImagePublicUrl = getPropertyImagePublicUrl(
    (property.property_photos as PropertyPhoto[])?.[0]?.image_filepath || "",
  );

  const metadata: Metadata = {
    title: property.webpage_title,
    description: property.webpage_description,
    openGraph: {
      title: property.webpage_title,
      description: property.webpage_description,
      images: [
        {
          url: propertyImagePublicUrl.publicUrl,
          width: 1200,
          height: 630,
          alt: property.webpage_title,
        },
      ],
    },
  };

  return metadata;
}

export default async function Page({ params }: Props) {
  const [user, property] = await Promise.all([
    getUser(), //
    propertiesServiceClient.getPropertyBySlug(params.address),
  ]);

  let profile: Profiles["Row"] = null;
  let tenantFile: TenantFiles["Row"] = null;

  if (user?.id) {
    [profile, tenantFile] = await Promise.all([
      getProfileByUserId({ userId: user?.id }),
      getUserTenantFile({ userId: user?.id }), //
    ]);
  }

  const [application, propertyPublicMediaFile] = await Promise.all([
    applicationsServiceAdmin.getUserApplicationForProperty({
      propertyId: property?.property_id,
      tenantFileId: tenantFile?.tenant_file_id,
    }),
    propertiesServiceClient.getPublicPropertyPhotosFromStorage(property?.property_id),
  ]);

  console.log("[Address Page] check", {
    user,
    property,
    tenantFile,
    profile,
    application,
  });

  return (
    <Appartement
      user={user}
      property={property}
      propertyPublicMediaFile={propertyPublicMediaFile}
      profile={profile}
      tenantFile={tenantFile}
      application={application}
    />
  );
}
