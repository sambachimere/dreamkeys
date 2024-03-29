import { set } from 'date-fns';
import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import {
  PencilSquareIcon,
  PlusIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';
import { useUser } from '@supabase/auth-helpers-react';
import { Session } from '@supabase/supabase-js';

import { getPropertyDocumentImageSrc } from '@/services/client/properties-documents-service';
import {
  Properties,
  deletePropertyMediaFiles,
  getPropertyMediaSrc,
  updateProperties,
  uploadPropertyMediaFiles,
} from '@/services/client/properties-service';
import { usePropertiesStore } from '@/stores/PropertiesStore';
import { PropertyMedia } from '@/types/database/Properties/property-medias/PropertyMedia';
import { classNames } from '@/lib/classNames';
import { Switch } from '@/components/ui/switch';
import { PropertyStates } from '@/types/database/owner-onboarding/property-states';
import { Loader } from '@/components/ui/custom/loader/loader';

type UpdatePropertyFormProps = {
  children?: React.ReactNode;
  confirmCallback?: () => any;
  cancelCallback?: () => any;
  session: Session;
};

export function UpdatePropertyForm({
  children,
  confirmCallback,
  cancelCallback,
  session,
}: UpdatePropertyFormProps) {
  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }
  }, [session]);

  const user = useUser();
  const [selectedProperty] = usePropertiesStore((state) => [
    state.selectedProperty,
  ]);

  // temp-error-type-fix?
  // const [updatePropertyForm, setUpdatePropertyForm] = useState<Properties["Update"]>({
  //   ...selectedProperty,
  // });
  const [updatePropertyForm, setUpdatePropertyForm] = useState<any>({
    ...selectedProperty,
  });
  const [tmpPropertyImageFiles, setTmpPropertyImageFiles] = useState<File[]>(
    [],
  );

  const [isFurnished, setIsFurnished] = useState<boolean>(false);

  async function handleUpdateFormSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!session.user.id) {
      return console.warn('No user user');
    }

    // Upload files before insert new property
    const _newPropertyMedias: PropertyMedia[] = (
      await Promise.all(
        tmpPropertyImageFiles.map(async (file, i) => {
          // catch error and output only uploaded files
          try {
            const uploadedFilePath = await uploadPropertyMediaFiles(
              session.user.id,
              file,
            );

            const _propertyMedia: PropertyMedia = {
              image_filepath: uploadedFilePath,
              description: '',
            };

            return _propertyMedia;
          } catch (error) {
            console.warn(`[${i}, ${file.name}] Image upload error: `, error);
            return null;
          }
        }),
      )
    ).filter((property_media) => property_media !== null) as PropertyMedia[];

    // Remove null values from array
    const newPropertyMedias = _newPropertyMedias.filter(
      (property_media) => property_media !== null,
    );

    const _newProperty: Properties['Update'] = {
      ...updatePropertyForm,
      property_medias: [
        ...(updatePropertyForm.property_medias || []),
        ...newPropertyMedias,
      ],
      furnished: isFurnished
        ? PropertyStates.FURNISHED
        : PropertyStates.NOT_FURNISHED,
    };

    if ('properties_documents' in _newProperty)
      delete _newProperty['properties_documents'];
    if ('applications' in _newProperty) delete _newProperty['applications'];

    try {
      await updateProperties({
        userId: session.user.id,
        property: _newProperty,
      });

      toast.success('Propriété mise à jour avec succès');

      if (confirmCallback) {
        confirmCallback();
      }
    } catch (error) {
      console.error(error);
      toast.error('Erreur lors de la mise à jour de la propriété');
    }
  }

  function handleUpdateFormChange(key: keyof Properties['Update'], value: any) {
    if (!(key in updatePropertyForm)) {
      // return // console.log(`Key ${key} does not exist in creation form`);
    }

    setUpdatePropertyForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleMediasUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files) {
      return;
    }

    const files: File[] = Array.from(e.target.files);
    setTmpPropertyImageFiles((prev) => [...prev, ...files]);
  }

  function handleDeleteTmpImageFile(index: number) {
    const _tmpPropertyImageFiles = tmpPropertyImageFiles.filter(
      (_, i) => i !== index,
    );
    setTmpPropertyImageFiles([..._tmpPropertyImageFiles]);
  }

  async function handleDeleteImageFile(propertyMedia: PropertyMedia) {
    if (!user || !user.id) {
      return console.warn('No user user');
    }

    if (!selectedProperty) {
      return console.log('No selected property');
    }

    if (!selectedProperty.property_medias) {
      return console.log('No selected property medias');
    }

    try {
      // // console.log("handleDeleteImageFile", { propertyMedia });

      const _toDeletePropertyMedia = selectedProperty.property_medias.find(
        (_propertyMedia: PropertyMedia) =>
          _propertyMedia.image_filepath === propertyMedia.image_filepath,
      ) as PropertyMedia;

      // // console.log({ _toDeletePropertyMedia });

      if (!_toDeletePropertyMedia) {
        return console.warn('No property media found');
      }

      await deletePropertyMediaFiles([propertyMedia.image_filepath]);

      const _newPropertyMedias = selectedProperty.property_medias.filter(
        (_propertyMedia: PropertyMedia) => {
          // // console.log({ a: _propertyMedia.image_filepath, b: _toDeletePropertyMedia.description });
          return (
            _propertyMedia.image_filepath !==
            _toDeletePropertyMedia.image_filepath
          );
        },
      );
      const _newProperty: Properties['Update'] = {
        ...selectedProperty,
        property_medias: _newPropertyMedias,
      };

      // // console.log({ _newPropertyMedias });

      if ('properties_documents' in _newProperty)
        delete _newProperty['properties_documents'];
      if ('applications' in _newProperty) delete _newProperty['applications'];

      await updateProperties({
        userId: session.user.id,
        property: _newProperty,
      });

      toast.success('Propriété mise à jour avec succès');
      confirmCallback?.();
    } catch (error) {
      console.error(error);
      toast.error('Erreur lors de la mise à jour de la propriété');
    }
  }

  if (!selectedProperty) {
    return <Loader />;
  }

  return (
    <form
      className="flex h-full w-full flex-col gap-4"
      onSubmit={handleUpdateFormSubmit}
    >
      <header className="flex items-center justify-center text-center">
        <h2 className="text-3xl">Modifier cette propriété</h2>
      </header>

      <div className="flex flex-col gap-4 [&>*]:flex [&>*]:flex-col [&>div>label]:mb-1">
        <div>
          <label htmlFor="address_update_input">Adresse</label>
          <div className="overflow-hidden rounded-full border">
            <input
              className="w-full border-none outline-none"
              type="text"
              id="address_update_input"
              value={updatePropertyForm.address}
              onChange={(e) =>
                handleUpdateFormChange('address', e.target.value)
              }
            />
          </div>
        </div>

        <div>
          <label htmlFor="number_of_rooms_update_input">Nombre de pièces</label>
          <div className="overflow-hidden rounded-full border">
            <input
              className="w-full border-none outline-none"
              type="number"
              id="number_of_rooms_update_input"
              value={
                updatePropertyForm.number_of_rooms
                  ? updatePropertyForm.number_of_rooms
                  : 1
              }
              onChange={(e) =>
                handleUpdateFormChange('number_of_rooms', e.target.value)
              }
            />
          </div>
        </div>

        <div>
          <label htmlFor="number_of_rooms_update_input">Meublé</label>
          <Switch
            checked={isFurnished}
            onCheckedChange={() => setIsFurnished((prev) => !prev)}
          />
        </div>

        <div>
          <label htmlFor="construction_year_update_input">
            Année de construction
          </label>
          <div className="overflow-hidden rounded-full border">
            <input
              className="w-full border-none outline-none"
              type="number"
              id="construction_year_update_input"
              value={updatePropertyForm.construction_year || 2023}
              onChange={(e) =>
                handleUpdateFormChange('construction_year', e.target.value)
              }
            />
          </div>
        </div>

        <div>
          <label htmlFor="floor_count_update_input">Nombres d'étages</label>
          <div className="overflow-hidden rounded-full border">
            <input
              className="w-full border-none outline-none"
              type="number"
              id="floor_count_update_input"
              value={updatePropertyForm.floor_count || 1}
              onChange={(e) =>
                handleUpdateFormChange('floor_count', e.target.value)
              }
            />
          </div>
        </div>

        <div>
          <label htmlFor="floor_nb_update_input">Etage de la propriété</label>
          <div className="overflow-hidden rounded-full border">
            <input
              className="w-full border-none outline-none"
              type="text"
              id="floor_nb_update_input"
              value={updatePropertyForm.floor_nb || 1}
              onChange={(e) =>
                handleUpdateFormChange('floor_nb', e.target.value)
              }
            />
          </div>
        </div>

        <div>
          <label htmlFor="price_update_input">Loyer/mois</label>
          <div className="overflow-hidden rounded-full border">
            <input
              className="w-full border-none outline-none"
              type="number"
              id="price_update_input"
              value={updatePropertyForm.rent || 1}
              onChange={(e) => handleUpdateFormChange('rent', e.target.value)}
            />
          </div>
        </div>

        <div>
          <label htmlFor="surface_update_input">Surface</label>
          <div className="overflow-hidden rounded-full border">
            <input
              className="w-full border-none outline-none"
              type="number"
              id="surface_update_input"
              value={updatePropertyForm.surface || ''}
              onChange={(e) =>
                handleUpdateFormChange('surface', e.target.value)
              }
            />
          </div>
        </div>

        <div className="flex flex-col justify-start gap-4">
          <div>
            <label htmlFor="type_update_input">Medias</label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {selectedProperty.property_medias?.map(
                (propertyMedia: PropertyMedia) => (
                  <div
                    key={`selected-property-image-${propertyMedia.image_filepath}`}
                    className="group relative"
                  >
                    <img
                      src={getPropertyMediaSrc(propertyMedia)}
                      alt={propertyMedia.image_filepath}
                      className="aspect-square w-full"
                    />
                    <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                      <button
                        type="button"
                        onClick={() => handleDeleteImageFile(propertyMedia)}
                      >
                        <TrashIcon className="hover:text-greenDK w-7 text-white" />
                      </button>
                    </div>
                  </div>
                ),
              )}

              {tmpPropertyImageFiles.map((imageFile, i) => (
                <div
                  key={`selected-property-image-${imageFile.name}`}
                  className="border-greenDK group relative border-2 border-dashed"
                >
                  <img
                    src={URL.createObjectURL(imageFile)}
                    alt={imageFile.name}
                    className="aspect-square w-full"
                  />
                  <div className="absolute left-0 top-0 flex h-full w-full items-center justify-center opacity-0 group-hover:bg-[rgba(0,0,0,0.5)] group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={() => handleDeleteTmpImageFile(i)}
                    >
                      <TrashIcon className="hover:text-greenDK w-7 text-white" />
                    </button>
                  </div>
                </div>
              ))}

              <div className="hover:text-greenDK flex h-full w-full items-center justify-center text-gray-500">
                <label
                  className="flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2 border p-2 text-center"
                  htmlFor="type_update_input"
                >
                  <PlusIcon className="w-7" />
                  <span>Ajouter des medias</span>
                </label>
                <input
                  style={{
                    visibility: 'hidden',
                    position: 'absolute',
                  }}
                  type="file"
                  accept="image/*, application/pdf"
                  id="type_update_input"
                  onChange={(e) => handleMediasUpload(e)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="flex w-full flex-col items-start gap-4 pb-4 sm:flex-row sm:items-center sm:pb-0">
        <button
          className={classNames(
            'border-greenDK text-greenDK flex items-center gap-2 rounded-full border bg-white p-2',
            'hover:bg-greenDK group hover:text-white',
          )}
          type="submit"
          onClick={() => confirmCallback?.()}
        >
          <div className="bg-greenDK w-fit rounded-full p-1 group-hover:bg-white">
            <PlusIcon className="group-hover:text-greenDK w-6 text-white" />
          </div>
          <p>Mettre à jour cette priopriété</p>
        </button>

        <button
          className={classNames(
            'border-greenDK text-greenDK flex items-center gap-2 rounded-full border bg-white px-4 py-2',
            'hover:bg-greenDK group hover:text-white',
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
