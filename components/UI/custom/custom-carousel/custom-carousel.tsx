"use client";

import { useState, useEffect, useCallback } from "react";
import { EmblaOptionsType } from "embla-carousel";
import useEmblaCarousel from "embla-carousel-react";
import { Thumb } from "./custom-carousel-button";
import { ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, ChevronUpIcon } from "@heroicons/react/24/solid";

export type CustomCarouselSlide = {
  imageSrc: string;
  description: string;
};

export type CustomCarouselProps = {
  slides: CustomCarouselSlide[];
  options?: EmblaOptionsType;
  optionsThumbnails?: EmblaOptionsType;
};
export function CustomCarousel({ slides, options }: CustomCarouselProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emblaMainRef, emblaMainApi] = useEmblaCarousel(options);
  const [emblaThumbsRef, emblaThumbsApi] = useEmblaCarousel({
    axis: "x",
    containScroll: "keepSnaps",
    dragFree: true,
  });

  const onThumbClick = useCallback(
    (index: number) => {
      if (!emblaMainApi || !emblaThumbsApi) return;
      emblaMainApi.scrollTo(index);
    },
    [emblaMainApi, emblaThumbsApi],
  );

  const onSelect = useCallback(() => {
    if (!emblaMainApi || !emblaThumbsApi) return;
    setSelectedIndex(emblaMainApi.selectedScrollSnap());
    emblaThumbsApi.scrollTo(emblaMainApi.selectedScrollSnap());
  }, [emblaMainApi, emblaThumbsApi, setSelectedIndex]);

  const onResize = useCallback(() => {
    if (!emblaThumbsApi) return;

    if (window.matchMedia("(min-width: 1024px)").matches) {
      emblaThumbsApi.reInit({
        axis: "y",
        containScroll: "keepSnaps",
        dragFree: true,
      });
    } else {
      emblaThumbsApi.reInit({
        axis: "x",
        containScroll: "keepSnaps",
        dragFree: true,
      });
    }
  }, [emblaMainApi, emblaThumbsApi]);

  useEffect(() => {
    if (!emblaMainApi) return;

    onResize();
    window.addEventListener("resize", onResize);

    onSelect();
    emblaMainApi.on("select", onSelect);
    emblaMainApi.on("reInit", onSelect);

    return () => {
      if (!emblaMainApi) return;
      window.removeEventListener("resize", onResize);
      emblaMainApi.off("select", onSelect);
      emblaMainApi.off("reInit", onSelect);
    };
  }, [emblaMainApi, onSelect]);

  function scrollNext() {
    emblaMainApi.scrollNext();
  }

  function scrollPrev() {
    emblaMainApi.scrollPrev();
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="embla p-4">
        <div className="embla__viewport" ref={emblaMainRef}>
          <div className="embla__container relative">
            {slides.map((slide) => (
              <div className="embla__slide" key={`custom-slide-${slide.imageSrc}`}>
                <div className="absolute right-0 top-0 m-2 rounded-sm bg-white px-4 py-2 font-semibold text-greenDK">
                  {slide.description || "Autre"}
                </div>
                <img className="embla__slide__img" src={slide.imageSrc} alt="Your alt text" />
              </div>
            ))}
          </div>
          <button className="absolute left-0 top-1/2 -translate-y-1/2 p-4 hover:text-greenDK lg:hidden" onClick={scrollPrev}>
            <ChevronLeftIcon className="h-12" />
          </button>
          <button className="absolute right-0 top-1/2 -translate-y-1/2 p-4 hover:text-greenDK lg:hidden" onClick={scrollNext}>
            <ChevronRightIcon className="h-12" />
          </button>
        </div>

        <div className="embla-thumbs relative z-20 lg:absolute lg:-right-[calc(100dvw/8-2rem)] lg:top-1/2 lg:max-h-[70dvh] lg:-translate-y-1/2">
          <div className="embla-thumbs__viewport overflow-scroll lg:max-h-[70dvh]" ref={emblaThumbsRef}>
            <div className="embla-thumbs__container flex-row lg:w-[calc(100dvw/8-1rem)] lg:flex-col">
              {slides.map((slide, index) => (
                <Thumb
                  key={`custom-thumb-${slide.imageSrc}`}
                  onClick={() => onThumbClick(index)}
                  selected={index === selectedIndex}
                  index={index}
                  imgSrc={slide.imageSrc}
                />
              ))}
            </div>
          </div>
          <button
            className="absolute -top-16 left-1/2 hidden -translate-x-1/2 p-4 hover:text-greenDK lg:block"
            onClick={scrollPrev}
          >
            <ChevronUpIcon className="h-12" />
          </button>
          <button
            className="absolute -bottom-16 left-1/2 hidden -translate-x-1/2 p-4 hover:text-greenDK lg:block"
            onClick={scrollNext}
          >
            <ChevronDownIcon className="h-12" />
          </button>
        </div>
      </div>
    </div>
  );
}
