import React, { useEffect, useState } from "react";
import Uppy from "@uppy/core";
import { Dashboard } from "@uppy/react";
import Tus from "@uppy/tus";

import "@uppy/core/dist/style.min.css";
import "@uppy/dashboard/dist/style.min.css";

const supabaseStorageURL = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/upload/resumable`;

// Keep the Uppy instance outside of your component
// const uppy = new Uppy().use(Tus, {
//   endpoint: supabaseStorageURL,
//   headers: {
//     authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
//     apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
//   },
//   uploadDataDuringCreation: true,
//   chunkSize: 6 * 1024 * 1024,
//   allowedMetaFields: ["bucketName", "objectName", "contentType", "cacheControl"],
// });

export type UppyUploaderProps = {
  id: string;
  bucketName: string;
  folder?: string;
  onFilesUploaded?: (filePaths: string[]) => void;
};
export function UppyUploader({ id, bucketName, folder, onFilesUploaded }: UppyUploaderProps) {
  const [uppy] = useState(() =>
    new Uppy().use(Tus, {
      endpoint: supabaseStorageURL,
      headers: {
        authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
        apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      },
      uploadDataDuringCreation: true,
      chunkSize: 6 * 1024 * 1024,
      allowedMetaFields: ["bucketName", "objectName", "contentType", "cacheControl"],
    }),
  );

  useEffect(() => {
    uppy.setOptions({
      id: id,
    });

    uppy.on("file-added", (file) => {
      const supabaseMetadata = {
        bucketName: bucketName,
        objectName: folder ? `${folder}/${file.name}` : file.name,
        contentType: file.type,
      };

      file.meta = {
        ...file.meta,
        ...supabaseMetadata,
      };

      // console.log("file added", file);
    });

    uppy.on("complete", (result) => {
      if (result.successful) {
        // console.log("Upload complete! We’ve uploaded these files:", result.successful);

        const files = result.successful.map((file) => file.meta.objectName) as string[];
        // console.log("uppy on complete files", files);

        onFilesUploaded?.(files);
      } else {
        console.log("Errors:");
        result.failed.forEach((file) => {
          console.log(file.error);
        });
      }

      uppy.on("upload-error", (file, error, response) => {
        console.log("error with file:", file.id);
        console.log("error message:", error);

        if (response.status === 409) {
          console.log("file already exists");
        }
      });
    });
  }, [id, bucketName, folder, onFilesUploaded]);

    return (
      <div className="overflow-hidden rounded-xl border border-slate-200/80">
        <Dashboard
          key={id}
          id={id}
          uppy={uppy}
          height={220}
          showProgressDetails={true}
          locale={{
            strings: {
              dropPasteFiles: "Déposez vos fichiers ici ou %{browseFiles}",
              dropPasteFolders: "Déposez vos fichiers ici ou %{browseFiles}",
              dropPasteBoth: "Déposez vos fichiers ici ou %{browseFiles}",
              browseFiles: "parcourez votre appareil",
              addMore: "Ajouter",
              addMoreFiles: "Ajouter d'autres fichiers",
              cancel: "Annuler",
              removeFile: "Retirer",
              uploadXFiles: {
                0: "Importer %{smart_count} fichier",
                1: "Importer %{smart_count} fichiers",
              },
              uploadComplete: "Import terminé",
              complete: "Terminé",
              done: "Terminé",
            },
          }}
        />
      </div>
    );
}

