import { MediaWithDescription } from "@/types/database/MediaWithDescription";
import { MagnifyingGlassIcon, TrashIcon } from "@heroicons/react/24/outline";
import FsLightbox from "fslightbox-react";
import { useState } from "react";

export type MediaPreviewProps = {
  mediaWithDescriptions: MediaWithDescription[];
  onMediasDelete?: (deletedMedia?: MediaWithDescription) => any;
};

export function MediaPreview({ mediaWithDescriptions, onMediasDelete }: MediaPreviewProps) {
  // Lightbox Image Viewer controller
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

  function handleMediasDelete(media: MediaWithDescription) {
    console.log("handleMediasDelete", media);
    onMediasDelete?.(media);
  }

  return (
    <div className="w-full h-full flex flex-wrap gap-2">
      {mediaWithDescriptions.map((media: MediaWithDescription, index: number) => (
        <div key={`intervention_medias-${media.description}-${media.filepath}`} className="relative group">
          <img src={media.filepath} alt={media.filepath} className="w-full max-h-52 aspect-square object-contain" />
          <div className="absolute top-0 left-0 opacity-0 w-full h-full flex justify-center items-center gap-4 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
            <button type="button" onClick={() => toggleLightboxOnSlide(index)}>
              <MagnifyingGlassIcon className="w-7 text-white hover:text-greenDK" />
            </button>
            {Boolean(onMediasDelete) && (
              <button type="button" onClick={() => handleMediasDelete(media)}>
                <TrashIcon className="w-7 text-white hover:text-greenDK" />
              </button>
            )}
          </div>
        </div>
      ))}

      <FsLightbox
        toggler={lightboxController.toggler}
        sources={[...mediaWithDescriptions.map((media: MediaWithDescription) => media.filepath)]}
        types={[...new Array(mediaWithDescriptions.length).fill("image")]}
        slide={lightboxController.slide}
      />
    </div>
  );
}
