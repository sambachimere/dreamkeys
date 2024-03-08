import { PublicMediaFile } from '@/types/database/storage/public-media-storage';
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { useState } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';

export type ImageCarouselProps = {
  images?: PublicMediaFile[];
  isError?: boolean;
  isLoading?: boolean;
};
export function ImageCarousel({
  images = [],
  isError = false,
  isLoading = false,
}: ImageCarouselProps) {
  const [api, setApi] = useState<CarouselApi>();

  function scrollNext() {
    api.scrollNext();
  }

  function scrollPrev() {
    api.scrollPrev();
  }

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center">
      <Carousel setApi={setApi} className="w-[calc(100%)]">
        <CarouselContent>
          {images.map((image, index) => (
            <CarouselItem key={`${image.url}-${index}`}>
              <div className="h-screen w-full">
                {/* <Image src={image.source} alt={image.alt} className="h-full w-full object-contain" layout="fill" priority /> */}
                <img
                  src={image.url}
                  alt={image.url}
                  className="h-full w-full object-contain"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <button
          className="hover:text-greenDK absolute left-0 top-1/2 -translate-y-1/2 p-4"
          onClick={scrollPrev}
        >
          <ChevronLeftIcon className="h-12" />
        </button>
        <button
          className="hover:text-greenDK absolute right-0 top-1/2 -translate-y-1/2 p-4"
          onClick={scrollNext}
        >
          <ChevronRightIcon className="h-12" />
        </button>
      </Carousel>
    </div>
  );
}
