import { notFound } from "next/navigation";
import { getUser } from "@/services/server/auth-service";
import { Metadata } from "next";
import { getPropertyImagePublicUrl } from "@/services/admin/properties-service";
import { PropertyPhoto } from "@/types/database/Properties/PropertyPhoto";
import { Profiles, getProfileByUserId } from "@/services/server/profile-service";
import { TenantFiles, getUserTenantFile } from "@/services/server/tenant-file-service";
import { propertiesServiceClient } from "@/services/supabase/properties/properties-service-client";
import { applicationsServiceAdmin } from "@/services/supabase/applications/applications-service-server";
import { Appartement } from "@/app/(appartements)/appartements/[address]/appartement";

export const dynamic = "force-dynamic";

type Props = {
  params: { address: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const property = await propertiesServiceClient.getPropertyBySlug(params.address);

  if (!property) {
    return {
      title: "Logement introuvable | DreamKeys",
    };
  }

  const firstPhotoPath = (property.property_photos as PropertyPhoto[] | null)?.[0]?.image_filepath || "";
  const propertyImagePublicUrl = firstPhotoPath ? getPropertyImagePublicUrl(firstPhotoPath) : null;

  const metadata: Metadata = {
    title: property.webpage_title || property.address,
    description: property.webpage_description || undefined,
    openGraph: {
      title: property.webpage_title || property.address,
      description: property.webpage_description || undefined,
      images: propertyImagePublicUrl?.publicUrl
        ? [
            {
              url: propertyImagePublicUrl.publicUrl,
              width: 1200,
              height: 630,
              alt: property.webpage_title || property.address,
            },
          ]
        : [],
    },
  };

  return metadata;
}

export default async function Page({ params }: Props) {
  const [user, property] = await Promise.all([
    getUser(),
    propertiesServiceClient.getPropertyBySlug(params.address),
  ]);

  if (!property) {
    notFound();
  }

  let profile: Profiles["Row"] = null;
  let tenantFile: TenantFiles["Row"] = null;

  if (user?.id) {
    [profile, tenantFile] = await Promise.all([
      getProfileByUserId({ userId: user.id }),
      getUserTenantFile({ userId: user.id }),
    ]);
  }

  const [application, propertyPublicMediaFile] = await Promise.all([
    tenantFile?.tenant_file_id
      ? applicationsServiceAdmin.getUserApplicationForProperty({
          propertyId: property.property_id,
          tenantFileId: tenantFile.tenant_file_id,
        })
      : Promise.resolve(null),
    propertiesServiceClient.getPublicPropertyPhotosFromStorage(property.property_id),
  ]);

  return (
    <Appartement
      user={user}
      property={property}
      propertyPublicMediaFile={propertyPublicMediaFile || []}
      profile={profile}
      tenantFile={tenantFile}
      application={application}
    />
  );
}
