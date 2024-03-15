import { getSession } from '@/services/server/auth-service';
import { Appartement } from './appartement';
import { getPropertyBySlug } from '@/services/client/properties-service';
import { getUserTenantFile } from '@/services/client/tenant-files-service';
import { getUserApplicationForProperty } from '@/services/client/application-service';
import { Metadata, ResolvingMetadata } from 'next';
import { getPropertyImagePublicUrl } from '@/services/admin/properties-service';
import { PropertyPhoto } from '@/types/database/Properties/PropertyPhoto';

type Props = {
  params: { address: string };
};

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const property = await getPropertyBySlug(params.address);
  const propertyImagePublicUrl = getPropertyImagePublicUrl(
    (property.property_photos as PropertyPhoto[])?.[0]?.image_filepath || '',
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

  const tenantFile = session?.user?.id ? await getUserTenantFile({ userId: session?.user?.id }) : null;

  const application = await getUserApplicationForProperty({
    propertyId: property?.property_id,
    tenantFileId: tenantFile?.tenant_file_id,
  });

  return <Appartement session={session} property={property} tenantFile={tenantFile} application={application} />;
}
