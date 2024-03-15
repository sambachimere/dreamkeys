import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { truncateSentence } from '@/lib/utils';
import { Properties, getPropertyMediaSrc } from '@/services/client/properties-service';
import { PropertyPhoto } from '@/types/database/Properties/PropertyPhoto';
import { Dot } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const COVER_IMAGE_URL = '/logos/dreamkeys-map-pin-logo-with-bg.png';

export type PropertySmallCardProps = {
  property: Properties['Row'];
  children?: React.ReactNode;
};
export function PropertySmallCard({ property, children }: PropertySmallCardProps) {
  return (
    <Link href={`/appartements/${property.webpage_slug}`}>
      <Card className="relative mt-4">
        {children}

        <div className="relative">
          <Image
            alt={`${property.address} property cover image`}
            className="rounded-t-lg"
            height="200"
            src={getPropertyMediaSrc(property.property_photos?.[0] as PropertyPhoto) || COVER_IMAGE_URL}
            style={{
              aspectRatio: '300/200',
              objectFit: 'cover',
            }}
            width="300"
          />
          <Avatar className="absolute -bottom-6 left-1/2 -translate-x-1/2">
            <AvatarImage alt="Profile picture" src="/images/stephanie.webp" className="object-cover" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </div>

        <div className="mt-5 flex flex-col items-center justify-center gap-1 p-4">
          <div className="text-md mb-1 flex items-center text-gray-500">
            <span>{property.number_of_rooms} pièces</span>
            <Dot className="w-5" />
            <span>{property.surface}m²</span>
            <Dot className="w-5" />
            <span>{property.furnished}</span>
          </div>
          <div className="text-md white text-center text-gray-400">{truncateSentence(property.address, 30)}</div>
          <div className="text-2xl font-bold text-gray-900">{property.rent}€ cc</div>
        </div>
      </Card>
    </Link>
  );
}
