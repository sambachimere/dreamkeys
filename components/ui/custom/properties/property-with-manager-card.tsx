'use client';

import Image from 'next/image';
import { useQuery } from '@tanstack/react-query';
import { Dot } from 'lucide-react';

import { AvatarImage, AvatarFallback, Avatar } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { getPublicPropertyPhotosFromStorage } from '@/services/client/properties-service';

import { truncateSentence } from '@/lib/utils';

export function PropertyWithManagerCard({ property }) {
  const {
    isLoading,
    isError,
    data: fetchedSpotlightPropertyFilePhotos,
  } = useQuery({
    queryKey: ['spotlightPropertyFilePhotos'],
    queryFn: () => getPublicPropertyPhotosFromStorage(property?.property_id),
    initialData: [],
  });

  const coverImageUrl = fetchedSpotlightPropertyFilePhotos[1]?.url || ''; // Placeholder image URL

  return (
    <Card className="border-blackDK relative border">
      <div className="text-greenDK absolute left-3 top-3 z-30 mb-3 inline-block rounded-sm bg-[#C7F7EC] px-2 py-1 text-[12px] font-medium">
        À la une
      </div>

      <div className="relative">
        <Image
          alt={`${property.address} property cover image`}
          className="h-40 rounded-t-lg"
          height="200"
          src={coverImageUrl}
          style={{
            aspectRatio: '300/200',
            objectFit: 'cover',
          }}
          width="300"
        />
        <Avatar className="absolute -bottom-6 left-1/2 -translate-x-1/2">
          <AvatarImage
            alt="Profile picture"
            src="/images/stephanie.webp"
            className="object-cover"
          />
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      </div>

      <div className="mt-5 flex flex-col items-center justify-center gap-1 p-4">
        <div className="text-md flex items-center text-gray-500">
          <span>{property.number_of_rooms} pièces</span>
          <Dot className="w-5" />
          <span>{property.surface}m²</span>
          <Dot className="w-5" />
          <span>{property.furnished}</span>
        </div>
        <div className="text-md white text-grayDK text-center">
          {truncateSentence(property.address, 25)}
        </div>
        <div className="text-xl font-bold text-[#04A357]">
          {property.rent}€ cc
        </div>
      </div>
    </Card>
  );
}
