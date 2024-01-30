"use client";

import { useEffect, useMemo, useState } from "react";
import FsLightbox from "fslightbox-react";
import { TrashIcon, Video } from "lucide-react";
import { trimPropertiesRelations } from "@/lib/properties/properties-utils";
import { AttributesOfProperties, KeyOfProperties, Properties } from "@/services/client/properties-service";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { UppyUploader } from "../../uppy-uploader";
import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { PropertyVideo } from "@/types/database/Properties/property-medias/PropertyVideo";
import { Button } from "@/components/UI/button";
import { RoomType } from "@/types/database/Properties/RoomType";
import { HandlePropertyVideosGET } from "@/app/api/admin/handle-property-videos/route";
import { VideoOrigin } from "@/types/database/Properties/property-medias/VideoOrigin";
import { PublicMediaFile } from "@/types/database/storage/public-media-storage";
import ReactPlayer from "react-player";

export type AdminPropertyVideoProps = {};
export function AdminPropertyVideo({}: AdminPropertyVideoProps) {
  const [selectedProperty, setSelectedProperty] = usePropertiesStore((state) => [
    state.selectedProperty,
    state.setSelectedProperty,
  ]);

  const fetchPropertyVideosQuery = useQuery({
    queryKey: [`fetchVideosFilesForPropertyId${selectedProperty.property_id}`],
    queryFn: fetchPublicPropertyVideosFromStorage,
    initialData: [],
  });

  const updatePropertyVideoMutation = useMutation({
    mutationKey: [`updateVideosForPropertyId${selectedProperty.property_id}`],
    mutationFn: (overrides: AttributesOfProperties) => updatePropertyData(overrides),
    onSuccess(updatedProperty, variables, context) {
      setSelectedProperty(updatedProperty);
      toast.success("[Videos] Property updated", { position: "bottom-right" });
    },
    onError: (error) => {
      toast.error("[Videos] Error updating property", { position: "bottom-right" });
      console.error(error);
    },
    onSettled: () => {
      fetchPropertyVideosQuery.refetch();
    },
  });

  // TODO maybe create a computed value automatically recalculated when selectedProperty changes
  /** Map of videos filepath to description, used to sync storage with DB, must be non-destructive */
  const videosFilepathToDataMap: { [filepath: string]: PropertyVideo } = useMemo(() => {
    if (!selectedProperty.property_videos) {
      return {};
    }

    const _videos = selectedProperty.property_videos as PropertyVideo[];
    const _videosMap = _videos.reduce(
      (cumul, current) => {
        return {
          ...cumul,
          [current.video_filepath]: current,
        };
      },
      {} as { [filepath: string]: PropertyVideo },
    );

    return _videosMap;
  }, [selectedProperty.property_videos]);

  useEffect(() => {
    syncVideosStorageWithDB();
  }, []);

  async function fetchPublicPropertyVideosFromStorage() {
    const images = await fetch(
      `/api/admin/handle-property-videos?` +
        new URLSearchParams({
          propertyId: selectedProperty.property_id.toString(),
        }),
    ).then((res) => res.json());

    return images as HandlePropertyVideosGET;
  }

  /** Sync videos storage with DB, storage is the trusted source of truth */
  async function syncVideosStorageWithDB() {
    try {
      const storageVideo: HandlePropertyVideosGET = await fetch(
        `/api/admin/handle-property-videos?` +
          new URLSearchParams({
            propertyId: selectedProperty.property_id.toString(),
          }),
      ).then((res) => res.json());

      const _mergedVideoMap: { [filepath: string]: PropertyVideo } = {};

      storageVideo.forEach((storageImage: PublicMediaFile) => {
        _mergedVideoMap[storageImage.filePath] = {
          video_filepath: storageImage.filePath,
          description: null,
          origin: null,
          type: null,
        };
      });

      selectedProperty.property_videos?.forEach((propertyVideo: PropertyVideo) => {
        _mergedVideoMap[propertyVideo.video_filepath] = {
          video_filepath: propertyVideo.video_filepath,
          description: propertyVideo.description,
          origin: propertyVideo.origin,
          type: propertyVideo.type,
        };
      });

      const mergedVideos = Object.values(_mergedVideoMap);

      updatePropertyVideoMutation.mutate({ property_videos: mergedVideos });
      return storageVideo;
    } catch (error) {
      toast.error("Error syncing videos storage with DB");
      console.error("[syncVideosStorageWithDB] Error", error);
    }
  }

  async function handleFilesUpload(filePaths: string[]) {
    const currentVideos = (selectedProperty.property_videos || []) as PropertyVideo[];
    const newVideos: PropertyVideo[] = filePaths.map((filePath) => ({
      video_filepath: filePath,
      description: "",
      origin: VideoOrigin.STORAGE,
      type: RoomType.Other,
    }));

    const updatedVideos = [...currentVideos, ...newVideos];
    updatePropertyVideoMutation.mutate({ property_videos: updatedVideos });
  }

  async function updatePropertyData(
    overrides: { [key in KeyOfProperties]?: Properties["Row"][key] } = {},
  ): Promise<Properties["Row"]> {
    const updatedData = {
      ...trimPropertiesRelations(selectedProperty),
      ...overrides,
    };

    const response = await fetch("/api/admin/update-property", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ property: updatedData }),
    });

    if (!response.ok) {
      throw new Error("Failed to update property");
    }

    const { updatedProperty } = await response.json();

    return updatedProperty as Properties["Row"];
  }

  if (!selectedProperty) {
    return <p className="text-2xl text-gray-500">Loading selected property...</p>;
  }

  async function handleUploadVideoLink(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const jsonData = Object.fromEntries(formData.entries()) as PropertyVideo;

    if (!jsonData.video_filepath) {
      toast.error("Missing video filepath");
      return;
    }

    const newPropertyVideo: PropertyVideo = {
      video_filepath: jsonData.video_filepath,
      description: jsonData.description,
      origin: VideoOrigin.EXTERNAL,
      type: jsonData.type,
    };

    console.log("newPropertyVideo", newPropertyVideo);

    const updatedProperty = {
      ...selectedProperty,
      property_videos: [...(selectedProperty.property_videos || []), newPropertyVideo],
    };

    console.log("updatedProperty", updatedProperty);
    updatePropertyVideoMutation.mutate({ property_videos: updatedProperty.property_videos });
  }

  return (
    <section className="admin-property-video">
      <header className="flex items-center gap-4">
        <p className="mb-2 text-2xl text-greenDK">Videos de la propriété</p>
        <span>{updatePropertyVideoMutation.isPending && <p className="text-gray-500">Updating property...</p>}</span>
      </header>

      <p className="mb-2 text-xl text-greenDK">Storage file uploader</p>
      <UppyUploader
        id={`UppyUploader-properties/${selectedProperty.property_id}/videos`}
        bucketName="properties"
        folder={`${selectedProperty.property_id}/videos`}
        onFilesUploaded={handleFilesUpload}
      />
      <p className="mb-2 text-xl text-greenDK">External video link form</p>
      <form className="mb-4" onSubmit={handleUploadVideoLink}>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="video_filepath">Video URL</label>
            <input type="text" name="video_filepath" />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="description">Video description</label>
            <input type="text" name="description" />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="type">Room type</label>
            <select className="w-full" name="type" defaultValue={RoomType.Other}>
              <option value={RoomType.Balcon}>Balcon</option>
              <option value={RoomType.Bathroom}>Bathroom</option>
              <option value={RoomType.Bedroom}>Bedroom</option>
              <option value={RoomType.DiningRoom}>Dining Room</option>
              <option value={RoomType.Dressing}>Dressing</option>
              <option value={RoomType.Entry}>Entry</option>
              <option value={RoomType.Garden}>Garden</option>
              <option value={RoomType.Kitchen}>Kitchen</option>
              <option value={RoomType.LivingRoom}>Living room</option>
              <option value={RoomType.Window}>Window</option>
              <option value={RoomType.Other}>Other</option>
            </select>
          </div>

          <input type="hidden" name="origin" value={VideoOrigin.EXTERNAL} />
          <Button type="submit">Submit</Button>
        </div>
      </form>

      <div className="mb-8 flex flex-col gap-4 rounded-md border p-5">
        <FileImagesForm
          videosFilepathToDataMap={videosFilepathToDataMap}
          fetchPropertyVideosQuery={fetchPropertyVideosQuery}
          updatePropertyVideoMutation={updatePropertyVideoMutation}
        />
      </div>
    </section>
  );
}

export type FileImagesFormProps = {
  videosFilepathToDataMap: { [filepath: string]: PropertyVideo };
  fetchPropertyVideosQuery: ReturnType<typeof useQuery<HandlePropertyVideosGET>>;
  updatePropertyVideoMutation?: ReturnType<typeof useMutation<Properties["Row"], Error, AttributesOfProperties, unknown>>;
};
export function FileImagesForm({
  videosFilepathToDataMap,
  fetchPropertyVideosQuery,
  updatePropertyVideoMutation,
}: FileImagesFormProps) {
  const [selectedProperty] = usePropertiesStore((state) => [state.selectedProperty]);
  const [tmpVideosFilepathToDescriptionMap, setTmpVideosFilepathToDescriptionMap] = useState(
    {} as typeof videosFilepathToDataMap,
  );

  useEffect(() => {
    setTmpVideosFilepathToDescriptionMap({ ...videosFilepathToDataMap });
  }, [videosFilepathToDataMap]);

  async function handleMediasDelete(filePath: string) {
    if (!fetchPropertyVideosQuery.data) {
      console.warn("No property medias");
      return;
    }

    try {
      const response = await fetch("/api/admin/delete-property-media-file", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filePath }),
      });

      if (!response.ok) {
        throw new Error("Failed to delete media");
      }

      const updatedMedias = selectedProperty.property_videos?.filter((media: PropertyVideo) => media.video_filepath !== filePath);
      updatePropertyVideoMutation.mutate({ property_videos: updatedMedias });
    } catch (error) {
      toast.error("Error deleting media");
      console.error("Error deleting media: ", error);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const updatedPropertyVideo: PropertyVideo[] = Object.values(tmpVideosFilepathToDescriptionMap);

    updatePropertyVideoMutation.mutate({ property_videos: updatedPropertyVideo });
  }

  function handleDeleteVideo(video_filepath: string) {
    const updatedPropertyVideo = selectedProperty.property_videos?.filter(
      (propertyVideo: PropertyVideo) => propertyVideo.video_filepath !== video_filepath,
    );

    updatePropertyVideoMutation.mutate({ property_videos: updatedPropertyVideo });
  }

  if (fetchPropertyVideosQuery.isLoading) {
    return <p className="text-2xl text-gray-500">Loading...</p>;
  }

  if (fetchPropertyVideosQuery.isError) {
    return <p className="text-2xl text-gray-500">Error</p>;
  }

  if (fetchPropertyVideosQuery.data?.length === 0 && selectedProperty.property_videos?.length === 0) {
    return <p className="text-2xl text-gray-500">Aucunes videos</p>;
  }

  return (
    <form id="test-form" className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="grid gap-2 sm:grid-cols-3">
        {(selectedProperty.property_videos as PropertyVideo[])?.map((propertyVideo, index: number) => (
          <div className="flex flex-col justify-between" key={propertyVideo.video_filepath}>
            <div className="flex flex-col">
              <p className="overflow-auto">{propertyVideo.video_filepath}</p>
              <p>{propertyVideo.description}</p>
              <p>{propertyVideo.origin}</p>
              <p>{propertyVideo.type}</p>
            </div>
            <div className="aspect-video w-full">
              <ReactPlayer url={propertyVideo.video_filepath} height={"100%"} width={"100%"} />
            </div>
            <Button variant="destructive" onClick={() => handleDeleteVideo(propertyVideo.video_filepath)}>
              Delete
            </Button>
          </div>
        ))}

        {fetchPropertyVideosQuery.data?.map((media, index: number) => (
          <div key={`property-media-${media.url}`} className="group relative">
            <div className="relative">
              <p>{media.filePath}</p>
            </div>
            <div className="relative">
              <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center gap-4 opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                <button title="delete" type="button" onClick={() => handleMediasDelete(media.filePath)}>
                  <TrashIcon className="w-7 text-white hover:text-greenDK" />
                </button>
              </div>
              <input type="hidden" name="video_filepath" value={media.filePath} />
              <input
                className="w-full"
                type="text"
                name="description"
                defaultValue={videosFilepathToDataMap[media.filePath]?.description || ""}
                value={tmpVideosFilepathToDescriptionMap[media.filePath]?.description || ""}
                onChange={(e) =>
                  setTmpVideosFilepathToDescriptionMap((curr) => ({
                    ...curr,
                    [media.filePath]: {
                      ...curr[media.filePath],
                      description: e.target.value,
                    },
                  }))
                }
              />
            </div>
            <select
              className="w-full"
              name="type"
              defaultValue={videosFilepathToDataMap[media.filePath]?.origin ?? VideoOrigin.EXTERNAL}
              value={tmpVideosFilepathToDescriptionMap[media.filePath]?.origin ?? VideoOrigin.EXTERNAL}
              onChange={(e) =>
                setTmpVideosFilepathToDescriptionMap((curr) => ({
                  ...curr,
                  [media.filePath]: {
                    ...curr[media.filePath],
                    origin: e.target.value as VideoOrigin,
                  },
                }))
              }
            >
              <option value={VideoOrigin.EXTERNAL}>External</option>
              <option value={VideoOrigin.STORAGE}>Storage</option>
            </select>
            <select
              className="w-full"
              name="type"
              defaultValue={videosFilepathToDataMap[media.filePath]?.type ?? RoomType.Other}
              value={tmpVideosFilepathToDescriptionMap[media.filePath]?.type ?? RoomType.Other}
              onChange={(e) =>
                setTmpVideosFilepathToDescriptionMap((curr) => ({
                  ...curr,
                  [media.filePath]: {
                    ...curr[media.filePath],
                    type: e.target.value as RoomType,
                  },
                }))
              }
            >
              <option value={RoomType.Balcon}>Balcon</option>
              <option value={RoomType.Bathroom}>Bathroom</option>
              <option value={RoomType.Bedroom}>Bedroom</option>
              <option value={RoomType.DiningRoom}>Dining Room</option>
              <option value={RoomType.Dressing}>Dressing</option>
              <option value={RoomType.Entry}>Entry</option>
              <option value={RoomType.Garden}>Garden</option>
              <option value={RoomType.Kitchen}>Kitchen</option>
              <option value={RoomType.LivingRoom}>Living room</option>
              <option value={RoomType.Window}>Window</option>
              <option value={RoomType.Other}>Other</option>
            </select>
          </div>
        ))}
      </div>

      <footer className="flex justify-end gap-2">
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            console.log("reset", videosFilepathToDataMap);
            setTmpVideosFilepathToDescriptionMap({ ...videosFilepathToDataMap });
          }}
        >
          Reset
        </Button>
        <Button type="submit">Submit</Button>
      </footer>
    </form>
  );
}
