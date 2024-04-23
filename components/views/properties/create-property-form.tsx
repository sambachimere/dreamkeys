"use client";

import { Properties, createProperties, uploadPropertyMediaFiles } from "@/services/client/properties-service";
import { usePropertiesStore } from "@/stores/properties/properties-store";
import { PropertyMedia } from "@/types/database/Properties/property-medias/PropertyMedia";
import { classNames } from "@/lib/classNames";
import { PlusIcon } from "@heroicons/react/24/outline";
import { useUser } from "@supabase/auth-helpers-react";
import { useState } from "react";

type CreatePropertyFormProps = {
  children?: React.ReactNode;
  confirmCallback?: () => any;
  cancelCallback?: () => any;
  session?: any;
};

export const INITIAL_CREATE_PROPERTY_FORM_VALUE: Properties["Insert"] = {
  owner_id: "",
  address: "",
  construction_year: 0,
  floor_count: 0,
  floor_nb: 0,
  surface: 0,
  rent: 0,
  number_of_rooms: null,
  has_cellar: false,
  has_elevator: false,
  has_garage: false,
  has_terrace: false,
  property_medias: [],
  reference: null,
};

export function CreatePropertyForm({ children, confirmCallback, cancelCallback, session }: CreatePropertyFormProps) {
  // const user = useUser();
  const [fetchUserProperties] = usePropertiesStore((state) => [state.fetchUserProperties]);

  const [tmpPropertyImageFiles, setTmpPropertyImageFiles] = useState<File[]>([]);
  const [createPropertyForm, setCreatePropertyForm] = useState<Properties["Insert"]>({
    ...INITIAL_CREATE_PROPERTY_FORM_VALUE,
  });

  async function retrieveUserProperties() {
    if (!session?.user?.id) {
      console.warn("No active user");
      return;
    }

    fetchUserProperties({ userId: session.user.id });
  }

  async function handleCreateFormSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!session?.user?.id) {
      return console.warn("No active user");
    }

    // Upload files before insert new property
    const _property_medias: PropertyMedia[] = (
      await Promise.all(
        tmpPropertyImageFiles.map(async (file) => {
          // catch error and output only uploaded files
          try {
            const uploadedFilePath = await uploadPropertyMediaFiles(session.user.id, file);

            const _property_media: PropertyMedia = {
              image_filepath: uploadedFilePath || "",
              description: "image description",
            };

            return _property_media;
          } catch (e) {
            console.warn(e);
            return null;
          }
        }),
      )
    ).filter((item) => item !== null) as PropertyMedia[];

    const propertyToInsert: Properties["Insert"] = {
      ...createPropertyForm,
      property_medias: _property_medias.filter((item) => !!item), // * to trim null element is some uploads failed
    };

    // // console.log("[handleCreateFormSubmit] insert", propertyToInsert);

    await createProperties({
      userId: session?.user?.id,
      properties: [propertyToInsert],
    }).then(() => {
      setCreatePropertyForm({ ...INITIAL_CREATE_PROPERTY_FORM_VALUE });
      setTmpPropertyImageFiles([]);
      retrieveUserProperties();
    });
  }

  function handleCreateFormChange(key: keyof Properties["Insert"], value: any) {
    if (!(key in createPropertyForm)) {
      return; // console.log(`Key ${key} does not exist in creation form`);
    }

    setCreatePropertyForm((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <form className="flex w-full flex-col gap-4" onSubmit={handleCreateFormSubmit}>
      <header className="flex items-center justify-center text-center">
        <h2 className="text-xl sm:text-3xl">Ajouter une propriété</h2>
      </header>

      <div className="flex flex-col gap-4 [&>*]:flex [&>*]:flex-col [&>div>label]:mb-1">
        <div>
          <label htmlFor="address_create_input">Adresse</label>
          <div className="overflow-hidden rounded-full border">
            <input
              className="w-full border-none outline-none"
              type="text"
              id="address_create_input"
              value={createPropertyForm.address}
              onChange={(e) => handleCreateFormChange("address", e.target.value)}
            />
          </div>
        </div>

        <div>
          <label htmlFor="construction_year_create_input">Année de construction</label>
          <div className="overflow-hidden rounded-full border">
            <input
              className="w-full border-none outline-none"
              type="number"
              id="construction_year_create_input"
              value={createPropertyForm.construction_year || ""}
              onChange={(e) => handleCreateFormChange("construction_year", e.target.value)}
            />
          </div>
        </div>

        <div>
          <label htmlFor="floor_count_create_input">Nombres d'étages</label>
          <div className="overflow-hidden rounded-full border">
            <input
              className="w-full border-none outline-none"
              type="number"
              id="floor_count_create_input"
              value={createPropertyForm.floor_count || ""}
              onChange={(e) => handleCreateFormChange("floor_count", e.target.value)}
            />
          </div>
        </div>

        <div>
          <label htmlFor="floor_nb_create_input">Etage de la propriété</label>
          <div className="overflow-hidden rounded-full border">
            <input
              className="w-full border-none outline-none"
              type="text"
              id="floor_nb_create_input"
              value={createPropertyForm.floor_nb || ""}
              onChange={(e) => handleCreateFormChange("floor_nb", e.target.value)}
            />
          </div>
        </div>

        <div>
          <label htmlFor="price_create_input">Loyer/mois</label>
          <div className="overflow-hidden rounded-full border">
            <input
              className="w-full border-none outline-none"
              type="number"
              id="price_create_input"
              value={createPropertyForm.rent || ""}
              onChange={(e) => handleCreateFormChange("rent", e.target.value)}
            />
          </div>
        </div>

        <div>
          <label htmlFor="surface_create_input">Surface</label>
          <div className="overflow-hidden rounded-full border">
            <input
              className="w-full border-none outline-none"
              type="number"
              id="surface_create_input"
              value={createPropertyForm.surface || ""}
              onChange={(e) => handleCreateFormChange("surface", e.target.value)}
            />
          </div>
        </div>
      </div>

      <footer className="flex w-full flex-col items-start gap-2 pb-4 sm:flex-row sm:items-center sm:pb-0">
        <button
          className={classNames(
            "flex items-center gap-2 rounded-full border border-greenDK bg-white p-2 text-greenDK",
            "group hover:bg-greenDK hover:text-white",
          )}
          type="submit"
          onClick={() => confirmCallback?.()}
        >
          <div className="w-fit rounded-full bg-greenDK p-1 group-hover:bg-white">
            <PlusIcon className="w-6 text-white group-hover:text-greenDK" />
          </div>
          <p>Ajouter cette priopriété</p>
        </button>

        <button
          className={classNames(
            "flex items-center gap-2 rounded-full border border-greenDK bg-white px-4 py-2 text-greenDK",
            "group hover:bg-greenDK hover:text-white",
          )}
          type="button"
          onClick={() => cancelCallback?.()}
        >
          <p>Annuler</p>
        </button>
      </footer>
    </form>
  );
}
