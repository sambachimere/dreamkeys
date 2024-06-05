import Link from "next/link";
import Image from "next/image";
import { Dot } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { truncateSentence } from "@/lib/utils";
import { AvatarImage, AvatarFallback, Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { StyledLink } from "@/components/ui/custom/styled-link";
import MagnifyingGlass from "@/public/icons/magnifying-glass.png";
import {
  Properties,
  getFeaturedProperties,
  getPublicPropertyPhotosFromStorage,
} from "@/services/client/properties-service";
import { useMemo } from "react";
import { PropertyLiveVistorCount } from "@/components/views/appartments/appartment-details/property-live-vistor-count";
import { useTranslation } from "react-i18next";

export type SpotlightPropertiesProps = {
  featuredProperties: Properties["Row"][];
};
export function SpotlightProperties({ featuredProperties }: SpotlightPropertiesProps) {
  const {
    isLoading,
    isError,
    data: fetchedFeaturedProperties,
  } = useQuery({
    queryKey: ["featuredProperties"],
    queryFn: getFeaturedProperties,
    initialData: featuredProperties,
    staleTime: 0,
  });

  if (isLoading) {
    return null;
  }

  return (
    <div className="space-y-10 bg-lightGrayDK px-5 pt-10 md:pt-20">
      <div className="mx-auto grid w-fit gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
        {fetchedFeaturedProperties.map((fetchedFeaturedProperty, index) => (
          <Link
            href={`/appartements/${fetchedFeaturedProperty.webpage_slug}`}
            key={fetchedFeaturedProperty.property_id}
          >
            <SpotlightProperty property={fetchedFeaturedProperty} />
          </Link>
        ))}
      </div>
      <div className="flex items-center justify-center pb-5">
        <StyledLink
          href="/appartements"
          className={cn(
            "flex items-center gap-4 whitespace-nowrap rounded-full bg-blackDK px-6 py-3 text-center text-lg font-medium text-white hover:bg-blackDK hover:text-white lg:text-xl",
          )}
          name="Découvrir nos logements"
        >
          <Image src={MagnifyingGlass} alt="Magnifying glass icon" className="h-5 w-5 md:h-6 md:w-6 " />
        </StyledLink>
      </div>
    </div>
  );
}

type SpotlightPropertyProps = {
  property: Properties["Row"];
};
function SpotlightProperty({ property }: SpotlightPropertyProps) {
  console.log("SpotlightProperty property", property);
  const { t } = useTranslation();

  const { data: fetchedSpotlightPropertyFilePhotos } = useQuery({
    queryKey: ["spotlightPropertyFilePhotos", property.property_id],
    queryFn: () => getPublicPropertyPhotosFromStorage(property?.property_id),
    initialData: [],
  });

  const coverImageUrl = useMemo(() => {
    console.log("fetchedSpotlightPropertyFilePhotos", fetchedSpotlightPropertyFilePhotos);

    return fetchedSpotlightPropertyFilePhotos[0]?.url || "/images/propriety-creation-in-progress.webp"; // Placeholder image URL
  }, [fetchedSpotlightPropertyFilePhotos]);

  return (
    <div className="flex flex-col items-center">
      <PropertyLiveVistorCount
        property={property}
        suffixMessage="visiteurs en ce moment"
        suffixMessageClassName="font-light text-pinkDK"
        countClassName="font-bold text-pinkDK"
      />

      <Card className="group relative mt-4">
        <div
          className={cn(
            "absolute left-3 top-3 z-30 mb-3 inline-block rounded-sm bg-[#C7F7EC] px-2 py-1 text-[12px] font-medium text-greenDK",
          )}
        >
          À la une
        </div>

        <div className="relative">
          <Image
            alt={`${property.address} property cover image`}
            className="rounded-t-lg"
            height="200"
            src={coverImageUrl}
            style={{
              aspectRatio: "300/200",
              objectFit: "cover",
            }}
            width="300"
            priority
          />

          <Avatar className="absolute -bottom-6 left-1/2 -translate-x-1/2">
            <AvatarImage alt="Profile picture" src="/images/stephanie.webp" className="object-cover" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
        </div>

        <div className="mt-5 flex flex-col items-center justify-center gap-1 p-4">
          <div className="text-md flex items-center text-black">
            <p className="font-semibold">
              <span className="">{property.number_of_rooms}</span> pièces
            </p>
            <Dot className="w-5 text-pinkDK" />
            <p className="font-semibold">
              <span className="">{property.surface}</span>
              m²
            </p>
            <Dot className="w-5 text-pinkDK" />
            <p className="font-semibold">
              <span className="">{t(property.furnished)}</span>
            </p>
          </div>
          <div className="text-md white text-center text-gray-500">{truncateSentence(property.address, 30)}</div>
          <div className="text-2xl font-bold text-darkGrayDK group-hover:text-pinkDK">{property.rent}€ cc</div>
        </div>
      </Card>
    </div>
  );
}
