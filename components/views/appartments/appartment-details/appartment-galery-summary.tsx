import { Properties } from "@/services/client/properties-service";
import FsLightbox from "fslightbox-react";
import Image from "next/image";
import { useState } from "react";

export type AppartmentGalerySummaryProps = {
  propertyData: Properties["Row"];
  fileImages: {
    filePath: string;
    url: string;
  }[];
};
export function AppartmentGalerySummary({ propertyData, fileImages = [] }: AppartmentGalerySummaryProps) {
  const [lightboxController, setLightboxController] = useState({
    toggler: false,
    slide: 1,
  });

  function toggleLightboxOnSlide(index: number) {
    setLightboxController({
      toggler: !lightboxController.toggler,
      slide: index + 1,
    });
  }

  return (
    <div className="relative mx-auto mt-5 max-w-7xl px-4 sm:px-6 lg:mt-10">
      <div className="grid-cols-2 gap-5 md:grid">
        {fileImages?.length > 1 ? (
          <Image
            alt={`${propertyData?.address} property image 1`}
            src={`${fileImages[0]?.url}`}
            className="cursor-pointer rounded-sm"
            width={1200}
            height={945}
            style={{
              maxWidth: "100%",
              height: "auto",
            }}
            onClick={() => toggleLightboxOnSlide(1)}
          />
        ) : null}

        <p className="absolute bottom-5 right-10 w-fit rounded-sm bg-white px-4 py-2 text-xl text-primary sm:right-11 md:hidden">
          1 / {fileImages?.length}
        </p>

        {fileImages?.length > 5 ? (
          <p className="absolute bottom-5 right-10 hidden w-fit rounded-sm bg-white px-4 py-2 text-lg text-primary md:block  lg:bottom-6 lg:right-14">
            +{fileImages?.length - 5} photos
          </p>
        ) : null}

        <div className="hidden gap-5 sm:grid-cols-2 md:grid">
          {fileImages.slice(0, 4).map((propertyImage, index) => (
            <Image
              key={`${propertyData?.address}-image-${index}`}
              alt={`${propertyData?.address} image ${index}`}
              src={`${propertyImage?.url}`}
              className="cursor-pointer rounded-sm"
              style={{
                maxWidth: "100%",
                height: "auto",
              }}
              width={1200}
              height={550}
              onClick={() => toggleLightboxOnSlide(index)}
              priority
            />
          ))}
        </div>

        <FsLightbox
          toggler={lightboxController.toggler}
          sources={[...fileImages?.map((image) => image.url)]}
          types={[...new Array(fileImages?.length).fill("image")]}
          slide={lightboxController.slide}
        />
      </div>
    </div>
  );
}
