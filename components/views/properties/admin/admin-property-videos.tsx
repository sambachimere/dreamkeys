"use client";

import { useEffect, useMemo, useState } from "react";
import { Trash2 } from "lucide-react";
import { trimPropertiesRelations } from "@/lib/properties/properties-utils";
import { AttributesOfProperties, KeyOfProperties, Properties } from "@/services/client/properties-service";
import { UppyUploader } from "../../uppy-uploader";
import { usePropertiesStore } from "@/stores/properties/properties-store";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { RoomType } from "@/types/database/Properties/RoomType";
import { PublicMediaFile } from "@/types/database/storage/public-media-storage";
import ReactPlayer from "react-player";
import { PropertyVideo } from "@/types/database/Properties/property-medias/PropertyVideo";
import { HandlePropertyVideosGET } from "@/app/api/admin/handle-property-videos/route";
import { VideoOrigin } from "@/types/database/Properties/property-medias/VideoOrigin";

const ROOM_OPTIONS: Array<{ value: RoomType; label: string }> = [
  { value: RoomType.LivingRoom, label: "Salon / Séjour" },
  { value: RoomType.Kitchen, label: "Cuisine" },
  { value: RoomType.Bedroom, label: "Chambre" },
  { value: RoomType.Bathroom, label: "Salle de bain" },
  { value: RoomType.DiningRoom, label: "Salle à manger" },
  { value: RoomType.Entry, label: "Entrée" },
  { value: RoomType.Balcon, label: "Balcon / Terrasse" },
  { value: RoomType.Dressing, label: "Dressing" },
  { value: RoomType.Garden, label: "Jardin" },
  { value: RoomType.Window, label: "Vue / Fenêtre" },
  { value: RoomType.Other, label: "Autre" },
];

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
    onSuccess(updatedProperty) {
      setSelectedProperty(updatedProperty);
      toast.success("Vidéos mises à jour", { position: "bottom-right" });
    },
    onError: (error) => {
      toast.error("Erreur lors de la mise à jour des vidéos", { position: "bottom-right" });
      console.error(error);
    },
    onSettled: () => {
      fetchPropertyVideosQuery.refetch();
    },
  });

  const videosFilepathToDataMap: { [filepath: string]: PropertyVideo } = useMemo(() => {
    if (!selectedProperty.property_videos) {
      return {};
    }

    const _videos = selectedProperty.property_videos as PropertyVideo[];
    return _videos.reduce(
      (cumul, current) => ({ ...cumul, [current.video_filepath]: current }),
      {} as { [filepath: string]: PropertyVideo },
    );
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

    return (Array.isArray(images) ? images : []) as HandlePropertyVideosGET;
  }

  async function syncVideosStorageWithDB() {
    try {
      const storageVideo = await fetchPublicPropertyVideosFromStorage();
      if (!Array.isArray(storageVideo) || storageVideo.length === 0) return storageVideo;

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

      updatePropertyVideoMutation.mutate({ property_videos: Object.values(_mergedVideoMap) });
      return storageVideo;
    } catch (error) {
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

    updatePropertyVideoMutation.mutate({ property_videos: [...currentVideos, ...newVideos] });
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
    return <p className="text-sm text-slate-500">Chargement du logement…</p>;
  }

  async function handleUploadVideoLink(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const jsonData = Object.fromEntries(formData.entries()) as PropertyVideo;

    if (!jsonData.video_filepath) {
      toast.error("Veuillez saisir l'URL de la vidéo.");
      return;
    }

    const newPropertyVideo: PropertyVideo = {
      video_filepath: jsonData.video_filepath,
      description: jsonData.description,
      origin: VideoOrigin.EXTERNAL,
      type: jsonData.type,
    };

    updatePropertyVideoMutation.mutate({
      property_videos: [...(selectedProperty.property_videos || []), newPropertyVideo],
    });
    form.reset();
  }

  return (
    <section className="space-y-5 rounded-xl border border-slate-200/80 bg-white p-6 shadow-surface">
      <header className="flex items-center justify-between gap-4">
        <h3 className="text-base font-semibold text-darkBlueDK">Vidéos du logement</h3>
        {updatePropertyVideoMutation.isPending ? (
          <span className="text-xs text-slate-500">Mise à jour…</span>
        ) : null}
      </header>

      <div className="space-y-2">
        <p className="text-xs font-medium text-slate-600">Importer un fichier vidéo</p>
        <UppyUploader
          id={`UppyUploader-properties/${selectedProperty.property_id}/videos`}
          bucketName="properties"
          folder={`${selectedProperty.property_id}/videos`}
          onFilesUploaded={handleFilesUpload}
        />
      </div>

      <form
        className="space-y-4 rounded-lg border border-slate-200/80 bg-slate-50/40 p-4"
        onSubmit={handleUploadVideoLink}
      >
        <p className="text-xs font-semibold text-darkBlueDK">Ajouter un lien vidéo externe (YouTube, Vimeo…)</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="space-y-1">
            <label htmlFor="video_filepath" className="text-xs font-medium text-slate-600">
              URL de la vidéo
            </label>
            <input
              id="video_filepath"
              type="url"
              name="video_filepath"
              placeholder="https://…"
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-darkBlueDK focus:border-darkBlueDK focus:outline-none"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="video_description" className="text-xs font-medium text-slate-600">
              Description
            </label>
            <input
              id="video_description"
              type="text"
              name="description"
              placeholder="Visite du séjour…"
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-darkBlueDK focus:border-darkBlueDK focus:outline-none"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="video_room_type" className="text-xs font-medium text-slate-600">
              Pièce concernée
            </label>
            <select
              id="video_room_type"
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-darkBlueDK focus:border-darkBlueDK focus:outline-none"
              name="type"
              defaultValue={RoomType.Other}
            >
              {ROOM_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <input type="hidden" name="origin" value={VideoOrigin.EXTERNAL} />
        <div className="flex justify-end">
          <Button type="submit" size="sm" className="h-9 rounded-lg bg-darkBlueDK px-4 text-xs font-medium text-white hover:bg-darkBlueDK/90">
            Ajouter la vidéo
          </Button>
        </div>
      </form>

      <div className="rounded-lg border border-slate-200/80 bg-slate-50/40 p-4">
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
    if (!fetchPropertyVideosQuery.data) return;

    try {
      const response = await fetch("/api/admin/delete-property-media-file", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filePath }),
      });

      if (!response.ok) {
        throw new Error("Failed to delete media");
      }

      const updatedMedias = selectedProperty.property_videos?.filter(
        (media: PropertyVideo) => media.video_filepath !== filePath,
      );
      updatePropertyVideoMutation?.mutate({ property_videos: updatedMedias });
    } catch (error) {
      toast.error("Erreur lors de la suppression de la vidéo");
      console.error("Error deleting media:", error);
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const updatedPropertyVideo: PropertyVideo[] = Object.values(tmpVideosFilepathToDescriptionMap);
    updatePropertyVideoMutation?.mutate({ property_videos: updatedPropertyVideo });
  }

  function handleDeleteVideo(video_filepath: string) {
    const updatedPropertyVideo = selectedProperty.property_videos?.filter(
      (propertyVideo: PropertyVideo) => propertyVideo.video_filepath !== video_filepath,
    );
    updatePropertyVideoMutation?.mutate({ property_videos: updatedPropertyVideo });
  }

  if (fetchPropertyVideosQuery.isLoading) {
    return <p className="text-sm text-slate-500">Chargement…</p>;
  }

  if (fetchPropertyVideosQuery.isError) {
    return <p className="text-sm text-red-600">Erreur lors du chargement des vidéos.</p>;
  }

  const hasStoredVideos = (fetchPropertyVideosQuery.data?.length ?? 0) > 0;
  const hasLinkedVideos = (selectedProperty.property_videos?.length ?? 0) > 0;

  if (!hasStoredVideos && !hasLinkedVideos) {
    return <p className="text-sm text-slate-500">Aucune vidéo enregistrée.</p>;
  }

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <div className="grid gap-3 sm:grid-cols-3">
        {(selectedProperty.property_videos as PropertyVideo[])?.map((propertyVideo) => (
          <div
            className="flex flex-col justify-between gap-2 rounded-lg border border-slate-200/80 bg-white p-3"
            key={propertyVideo.video_filepath}
          >
            <div className="space-y-0.5 text-xs">
              <p className="truncate font-medium text-darkBlueDK">{propertyVideo.description || "Vidéo"}</p>
              <p className="truncate text-slate-500">{propertyVideo.video_filepath}</p>
            </div>
            <div className="aspect-video w-full overflow-hidden rounded-md bg-slate-100">
              <ReactPlayer url={propertyVideo.video_filepath} height={"100%"} width={"100%"} />
            </div>
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="h-8 rounded-lg border-red-200 text-xs text-red-700 hover:bg-red-50"
              onClick={() => handleDeleteVideo(propertyVideo.video_filepath)}
            >
              <Trash2 className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Supprimer
            </Button>
          </div>
        ))}

        {fetchPropertyVideosQuery.data?.map((media) => (
          <div key={`property-media-${media.url}`} className="space-y-2 rounded-lg border border-slate-200/80 bg-white p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="truncate text-xs font-medium text-darkBlueDK">{media.filePath.split("/").pop()}</p>
              <button
                title="Supprimer"
                type="button"
                onClick={() => handleMediasDelete(media.filePath)}
                className="rounded-md p-1 text-red-600 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
            <input type="hidden" name="video_filepath" value={media.filePath} />
            <input
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-darkBlueDK"
              type="text"
              name="description"
              placeholder="Légende"
              value={tmpVideosFilepathToDescriptionMap[media.filePath]?.description || ""}
              onChange={(e) =>
                setTmpVideosFilepathToDescriptionMap((curr) => ({
                  ...curr,
                  [media.filePath]: {
                    ...curr[media.filePath],
                    video_filepath: media.filePath,
                    description: e.target.value,
                  },
                }))
              }
            />
            <select
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-darkBlueDK"
              name="origin"
              value={tmpVideosFilepathToDescriptionMap[media.filePath]?.origin ?? VideoOrigin.STORAGE}
              onChange={(e) =>
                setTmpVideosFilepathToDescriptionMap((curr) => ({
                  ...curr,
                  [media.filePath]: {
                    ...curr[media.filePath],
                    video_filepath: media.filePath,
                    origin: e.target.value as VideoOrigin,
                  },
                }))
              }
            >
              <option value={VideoOrigin.EXTERNAL}>Lien externe</option>
              <option value={VideoOrigin.STORAGE}>Stockage DreamKeys</option>
            </select>
            <select
              className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs text-darkBlueDK"
              name="type"
              value={tmpVideosFilepathToDescriptionMap[media.filePath]?.type ?? RoomType.Other}
              onChange={(e) =>
                setTmpVideosFilepathToDescriptionMap((curr) => ({
                  ...curr,
                  [media.filePath]: {
                    ...curr[media.filePath],
                    video_filepath: media.filePath,
                    type: e.target.value as RoomType,
                  },
                }))
              }
            >
              {ROOM_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {hasStoredVideos && (
        <footer className="flex justify-end gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="h-9 rounded-lg border-slate-200"
            onClick={() => setTmpVideosFilepathToDescriptionMap({ ...videosFilepathToDataMap })}
          >
            Réinitialiser
          </Button>
          <Button type="submit" size="sm" className="h-9 rounded-lg bg-darkBlueDK text-white hover:bg-darkBlueDK/90">
            Enregistrer
          </Button>
        </footer>
      )}
    </form>
  );
}

