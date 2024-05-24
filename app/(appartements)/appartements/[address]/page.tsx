import { getSession } from "@/services/server/auth-service";
import { Appartement } from "./appartement";
import { getPropertyBySlug } from "@/services/client/properties-service";
import { getUserTenantFile } from "@/services/client/tenant-files-service";
import { getUserApplicationForProperty } from "@/services/client/application-service";
import { Metadata, ResolvingMetadata } from "next";
import { getPropertyImagePublicUrl } from "@/services/admin/properties-service";
import { PropertyPhoto } from "@/types/database/Properties/PropertyPhoto";
import { Profiles, getProfileByUserId } from "@/services/server/profile-service";
import { TenantFiles } from "@/services/server/tenant-file-service";
import { getPublicPropertyPhotosFromStorage } from "@/services/server/properties-service";

export const dynamic = "force-dynamic";

type Props = {
  params: { address: string };
};
export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const property = await getPropertyBySlug(params.address);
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
  const [session, property] = await Promise.all([
    getSession(), //
    getPropertyBySlug(params.address),
  ]);

  let profile: Profiles["Row"] = null;
  let tenantFile: TenantFiles["Row"] = null;

  if (session?.user?.id) {
    [profile, tenantFile] = await Promise.all([
      getProfileByUserId({ userId: session?.user?.id }),
      getUserTenantFile({ userId: session?.user?.id }), //
    ]);
  }

  const [application, propertyPublicMediaFile] = await Promise.all([
    getUserApplicationForProperty({
      propertyId: property?.property_id,
      tenantFileId: tenantFile?.tenant_file_id,
    }),
    getPublicPropertyPhotosFromStorage(property?.property_id),
  ]);

  console.log("[Address Page] check", {
    session,
    property,
    tenantFile,
    profile,
    application,
  });

  return (
    <Appartement
      session={session}
      property={property}
      propertyPublicMediaFile={propertyPublicMediaFile}
      profile={profile}
      tenantFile={tenantFile}
      application={application}
    />
  );
}
