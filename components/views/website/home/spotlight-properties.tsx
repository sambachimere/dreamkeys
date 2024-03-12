import Link from 'next/link';
import Image from 'next/image';
import { Dot } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { classNames } from '@/lib/classNames';
import { truncateSentence } from '@/lib/utils';
import { AvatarImage, AvatarFallback, Avatar } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { StyledLink } from '@/components/ui/custom/styled-link';
import RedDot from '@/public/icons/red-dot.webp';
import MagnifyingGlass from '@/public/icons/magnifying-glass.png';
import {
  Properties,
  getFeaturedProperties,
  getPublicPropertyPhotosFromStorage,
} from '@/services/client/properties-service';

const numOfVisitors = [14, 30, 9, 23];

export type SpotlightPropertiesProps = {
  featuredProperties: Properties['Row'][];
};
export function SpotlightProperties({
  featuredProperties,
}: SpotlightPropertiesProps) {
  const {
    isLoading,
    isError,
    data: fetchedFeaturedProperties,
  } = useQuery({
    queryKey: ['featuredProperties'],
    queryFn: getFeaturedProperties,
    initialData: featuredProperties,
    staleTime: 0,
  });

  if (isLoading) {
    return null;
  }

  return (
    <div className="space-y-10 bg-[#F7F7F7] px-5 pt-10 md:pt-20">
      <div className="mx-auto grid w-fit gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {fetchedFeaturedProperties.map((fetchedFeaturedProperty, index) => (
          <Link
            href={`/appartements/${fetchedFeaturedProperty.webpage_slug}`}
            key={fetchedFeaturedProperty.property_id}
          >
            <SpotlightProperty
              property={fetchedFeaturedProperty}
              numOfVisitors={numOfVisitors[index]}
            />
          </Link>
        ))}
      </div>
      <div className="flex items-center justify-center pb-5">
        {/* <Button
            className={classNames(
              "flex py-6 lg:py-7 bg-blackDK text-white font-medium hover:bg-blackDK hover:text-white rounded-full px-6 whitespace-nowrap text-center text-lg lg:text-2xl items-center gap-4"
            )}
          >
            <Image src={MagnifyingGlass} alt="Magnifying glass icon" className="w-5 md:w-6 h-5 md:h-6 " />
            Découvrir nos logements
          </Button> */}
        <StyledLink
          href="/appartements"
          className={classNames(
            'flex items-center gap-4 whitespace-nowrap rounded-full bg-blackDK px-6 py-3 text-center text-lg font-medium text-white hover:bg-blackDK hover:text-white lg:text-xl',
          )}
          name="Découvrir nos logements"
        >
          <Image
            src={MagnifyingGlass}
            alt="Magnifying glass icon"
            className="h-5 w-5 md:h-6 md:w-6 "
          />
        </StyledLink>
      </div>
    </div>
  );
}

function SpotlightProperty({ property, numOfVisitors }) {
  const {
    isLoading,
    isError,
    data: fetchedSpotlightPropertyFilePhotos,
  } = useQuery({
    queryKey: ['spotlightPropertyFilePhotos'],
    queryFn: () => getPublicPropertyPhotosFromStorage(property?.property_id),
    initialData: [],
  });

  // useEffect(() => {
  //   console.log(`fetched spotlight property file photos: ${property.property_id}`, fetchedSpotlightPropertyFilePhotos[0]?.url);
  // }, [fetchedSpotlightPropertyFilePhotos]);

  const coverImageUrl =
    fetchedSpotlightPropertyFilePhotos[1]?.url ||
    '/logos/dreamkeys-map-pin-logo-with-bg.png'; // Placeholder image URL

  return (
    <div className="flex flex-col items-center">
      <div className="flex items-center gap-2 text-lg text-pinkDK">
        <Image src={RedDot} alt="Red dot image" className="w-4" />
        {/* <strong>{property.number_of_visitors}</strong> */}
        <strong>{numOfVisitors}</strong>
        <p className="font-extralight">visiteurs en ce moment</p>
      </div>
      <Card className="relative mt-4">
        <div className="absolute left-3 top-3 z-30 mb-3 inline-block rounded-sm bg-[#C7F7EC] px-2 py-1 text-[12px] font-medium text-greenDK">
          À la une
        </div>

        <div className="relative">
          <Image
            alt={`${property.address} property cover image`}
            className="rounded-t-lg"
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
          <div className="text-md white text-center text-grayDK">
            {truncateSentence(property.address, 30)}
          </div>
          <div className="text-2xl font-bold text-gray-900">
            {property.rent}€ cc
          </div>
        </div>
      </Card>
    </div>
  );
}
