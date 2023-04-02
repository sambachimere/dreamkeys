import { AuthGuard } from "@/layouts/AuthGuard";
import {
  createProperties,
  deleteProperties,
  getUserProperties,
  Properties,
  updateProperties,
  uploadPropertyMediaFiles,
} from "@/services/PropertiesService";
import { PropertyMedia } from "@/types/database/PropertyMedia";
import { SUPABASE_PUBLIC_STORAGE_URL } from "@/utils/supabase";
import { useSession } from "@supabase/auth-helpers-react";
import type { NextPage } from "next";
import Link from "next/link";
import { useEffect, useState } from "react";

const INITIAL_CREATE_PROPERTY_FORM_VALUE: Properties["Insert"] = {
  owner_id: "",
  address: "",
  construction_year: 0,
  floor_count: 0,
  floor_nb: 0,
  surface: 0,
  price: 0,
  has_cellar: false,
  has_elevator: false,
  has_garage: false,
  has_terrace: false,
  property_medias: [],
};

const PropertiesPage: NextPage = () => {
  const session = useSession();
  const [properties, setProperties] = useState<Properties["Row"][]>([]);
  const [tmpPropertyImageFiles, setTmpPropertyImageFiles] = useState<File[]>([]);
  const [createPropertyForm, setCreatePropertyForm] = useState<Properties["Insert"]>({
    ...INITIAL_CREATE_PROPERTY_FORM_VALUE,
  });
  const [updatePropertyForm, setUpdatePropertyForm] = useState<Properties["Update"] | null>(null);
  const [updatingFormId, setUpdatingFormId] = useState(null);

  // Loading states
  const [isTmpFileUploading, setIsTmpFileUploading] = useState(false);

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }

    retrieveUserProperties();
  }, [session]);

  async function retrieveUserProperties() {
    const _properties = await getUserProperties({ userId: session.user.id });

    if (!_properties) {
      return console.warn("No property retrieved");
    }

    setProperties(_properties);
  }

  async function deleteUserProperties(propertyId: Properties["Row"]["property_id"]) {
    await deleteProperties({ propertyId }).then(() => retrieveUserProperties());
  }

  function toggleUpdateProperty(property: Properties["Row"]) {
    setUpdatingFormId(property?.property_id ?? null);
    setUpdatePropertyForm({ ...(property ?? { ...INITIAL_CREATE_PROPERTY_FORM_VALUE }) });
  }

  function handleCreateFormChange(key: keyof Properties["Insert"], value: any) {
    if (!(key in createPropertyForm)) {
      return console.log(`Key ${key} does not exist in creation form`);
    }

    setCreatePropertyForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleUpdateFormChange(key: keyof Properties["Insert"], value: any) {
    if (!(key in updatePropertyForm)) {
      return console.log(`Key ${key} does not exist in creation form`);
    }

    setUpdatePropertyForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleLoadTmpPropertyImageFile(e: React.ChangeEvent<HTMLInputElement>) {
    try {
      setIsTmpFileUploading(true);

      if (!e.target.files || e.target.files.length === 0) {
        throw new Error("You must select an image to upload.");
      }

      const file = e.target.files[0];
      setTmpPropertyImageFiles((prev) => [...prev, file]);
    } catch (error) {
      // alert("Error uploading avatar!");
      console.warn(error);
    } finally {
      setIsTmpFileUploading(false);
    }
  }

  async function handleCreateFormSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!session.user.id) {
      return console.warn("No active session");
    }

    // Upload files before insert new property
    const _property_medias: PropertyMedia[] = await Promise.all(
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
        }
      })
    );

    const propertyToInsert: Properties["Insert"] = {
      ...createPropertyForm,
      property_medias: _property_medias.filter((item) => !!item), // * to trim null element is some uploads failed
    };

    console.log("[handleCreateFormSubmit] insert", propertyToInsert);

    await createProperties({
      userId: session.user.id,
      properties: [propertyToInsert],
    }).then(() => {
      setCreatePropertyForm({ ...INITIAL_CREATE_PROPERTY_FORM_VALUE });
      setTmpPropertyImageFiles([]);
      retrieveUserProperties();
    });
  }

  async function handleUpdateUserProperties() {
    await updateProperties({
      userId: session.user.id,
      property: updatePropertyForm,
    }).then(() => {
      setUpdatingFormId(null);
      setUpdatePropertyForm({ ...INITIAL_CREATE_PROPERTY_FORM_VALUE });
      retrieveUserProperties();
    });
  }

  return (
    <AuthGuard>
      <h2>Owner home</h2>

      <div className="p-4">
        <h3>Add a property</h3>

        <form onSubmit={handleCreateFormSubmit}>
          <div className="grid grid-cols-5 gap-2">
            <div>
              <label htmlFor="address_create_input">address</label>
              <input
                type="text"
                id="address_create_input"
                value={createPropertyForm.address}
                onChange={(e) => handleCreateFormChange("address", e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="construction_year_create_input">construction_year</label>
              <input
                type="number"
                id="construction_year_create_input"
                value={createPropertyForm.construction_year}
                onChange={(e) => handleCreateFormChange("construction_year", e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="floor_count_create_input">floor_count</label>
              <input
                type="number"
                id="floor_count_create_input"
                value={createPropertyForm.floor_count}
                onChange={(e) => handleCreateFormChange("floor_count", e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="floor_nb_create_input">floor_nb</label>
              <input
                type="text"
                id="floor_nb_create_input"
                value={createPropertyForm.floor_nb}
                onChange={(e) => handleCreateFormChange("floor_nb", e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="price_create_input">price</label>
              <input
                type="number"
                id="price_create_input"
                value={createPropertyForm.price}
                onChange={(e) => handleCreateFormChange("price", e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="surface_create_input">surface</label>
              <input
                type="number"
                id="surface_create_input"
                value={createPropertyForm.surface}
                onChange={(e) => handleCreateFormChange("surface", e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-5 gap-2">
            <div>
              <label htmlFor="has_cellar_create_input">has_cellar</label>
              <input
                type="checkbox"
                id="has_cellar_create_input"
                checked={createPropertyForm.has_cellar}
                onChange={(e) => handleCreateFormChange("has_cellar", !createPropertyForm.has_cellar)}
              />
            </div>

            <div>
              <label htmlFor="has_elevator_create_input">has_elevator</label>
              <input
                type="checkbox"
                id="has_elevator_create_input"
                checked={createPropertyForm.has_elevator}
                onChange={(e) => handleCreateFormChange("has_elevator", !createPropertyForm.has_elevator)}
              />
            </div>

            <div>
              <label htmlFor="has_garage_create_input">has_garage</label>
              <input
                type="checkbox"
                id="has_garage_create_input"
                checked={createPropertyForm.has_garage}
                onChange={(e) => handleCreateFormChange("has_garage", !createPropertyForm.has_garage)}
              />
            </div>

            <div>
              <label htmlFor="has_terrace_create_input">has_terrace</label>
              <input
                type="checkbox"
                id="has_terrace_create_input"
                checked={createPropertyForm.has_terrace}
                onChange={(e) => handleCreateFormChange("has_terrace", !createPropertyForm.has_terrace)}
              />
            </div>
          </div>

          <div className="grid grid-cols-[1fr_5fr]">
            <div>
              <label className="button primary block" htmlFor="single">
                {isTmpFileUploading ? "Uploading ..." : "Upload Image"}
              </label>
              <input
                style={{
                  visibility: "hidden",
                  position: "absolute",
                }}
                type="file"
                id="single"
                accept="image/*"
                onChange={handleLoadTmpPropertyImageFile}
                disabled={isTmpFileUploading}
              />
            </div>
            <div className="flex flex-col flex-wrap">
              {tmpPropertyImageFiles.map((imageFile) => (
                <p key={imageFile.name}>{imageFile.name}</p>
              ))}
            </div>
          </div>

          <button type="submit" className="bg-lime-600">
            Create
          </button>
        </form>
      </div>

      <hr />

      <div>
        <h3>List of properties</h3>

        {properties.map((property) => (
          <div className="border m-4">
            <Link
              href={{
                pathname: `/user/owner/properties/${property.property_id}`,
                query: { propertyId: property.property_id },
              }}
            >
              <div key={property.property_id}>
                <div className="grid grid-cols-4 gap-4">
                  <div className="grid grid-cols-2 gap-2">
                    <p className="justify-self-end">property_id :</p>
                    <p>{property.property_id}</p>
                    {updatingFormId === property.property_id && (
                      <input type="text" value={updatePropertyForm?.property_id} disabled />
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <p className="justify-self-end">owner_id :</p>
                    <p>{property.owner_id}</p>
                    {updatingFormId === property.property_id && (
                      <input type="text" value={updatePropertyForm?.owner_id} disabled />
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <p className="justify-self-end">address :</p>
                    <p>{property.address}</p>
                    {updatingFormId === property.property_id && (
                      <input
                        type="text"
                        value={updatePropertyForm?.address}
                        onChange={(e) => handleUpdateFormChange("address", e.target.value)}
                      />
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <p className="justify-self-end">construction_year :</p>
                    <p>{property.construction_year}</p>
                    {updatingFormId === property.property_id && (
                      <input
                        type="text"
                        value={updatePropertyForm?.construction_year}
                        onChange={(e) => handleUpdateFormChange("construction_year", e.target.value)}
                      />
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <p className="justify-self-end">floor_count :</p>
                    <p>{property.floor_count}</p>
                    {updatingFormId === property.property_id && (
                      <input
                        type="text"
                        value={updatePropertyForm?.floor_count}
                        onChange={(e) => handleUpdateFormChange("floor_count", e.target.value)}
                      />
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <p className="justify-self-end">floor_nb :</p>
                    <p>{property.floor_nb}</p>
                    {updatingFormId === property.property_id && (
                      <input
                        type="text"
                        value={updatePropertyForm?.floor_nb}
                        onChange={(e) => handleUpdateFormChange("floor_nb", e.target.value)}
                      />
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <p className="justify-self-end">surface :</p>
                    <p>{property.surface}</p>
                    {updatingFormId === property.property_id && (
                      <input
                        type="text"
                        value={updatePropertyForm?.surface}
                        onChange={(e) => handleUpdateFormChange("surface", e.target.value)}
                      />
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <p className="justify-self-end">price :</p>
                    <p>{property.price}</p>
                    {updatingFormId === property.property_id && (
                      <input
                        type="text"
                        value={updatePropertyForm?.price}
                        onChange={(e) => handleUpdateFormChange("price", e.target.value)}
                      />
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <p className="justify-self-end">has_cellar :</p>
                    <p>{String(property.has_cellar)}</p>
                    {updatingFormId === property.property_id && (
                      <input
                        type="checkbox"
                        checked={updatePropertyForm?.has_cellar}
                        onChange={(e) =>
                          handleUpdateFormChange("has_cellar", !updatePropertyForm?.has_cellar)
                        }
                      />
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <p className="justify-self-end">has_elevator :</p>
                    <p>{String(property.has_elevator)}</p>
                    {updatingFormId === property.property_id && (
                      <input
                        type="checkbox"
                        checked={updatePropertyForm?.has_elevator}
                        onChange={(e) =>
                          handleUpdateFormChange("has_elevator", !updatePropertyForm?.has_elevator)
                        }
                      />
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <p className="justify-self-end">has_garage :</p>
                    <p>{String(property.has_garage)}</p>
                    {updatingFormId === property.property_id && (
                      <input
                        type="checkbox"
                        checked={updatePropertyForm?.has_garage}
                        onChange={(e) =>
                          handleUpdateFormChange("has_garage", !updatePropertyForm?.has_garage)
                        }
                      />
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <p className="justify-self-end">has_terrace :</p>
                    <p>{String(property.has_terrace)}</p>
                    {updatingFormId === property.property_id && (
                      <input
                        type="checkbox"
                        checked={updatePropertyForm?.has_terrace}
                        onChange={(e) =>
                          handleUpdateFormChange("has_terrace", !updatePropertyForm?.has_terrace)
                        }
                      />
                    )}
                  </div>
                </div>

                <div>
                  <h3>images</h3>
                  <div className="flex space-x-2">
                    {property.property_medias.map((media: PropertyMedia, index) => {
                      return (
                        media && (
                          <div key={`${media.image_filepath}-${index}`} className="border">
                            <p>{media.image_filepath}</p>
                            <p>{media.description}</p>

                            <div className="w-[15rem] aspect-video">
                              <img
                                src={`${SUPABASE_PUBLIC_STORAGE_URL}/properties/${media.image_filepath}`}
                                alt=""
                              />
                            </div>
                          </div>
                        )
                      );
                    })}
                  </div>
                </div>
              </div>
            </Link>
            <div className="flex space-x-2">
              <button className="bg-red-700" onClick={() => deleteUserProperties(property.property_id)}>
                Delete
              </button>
              <button className="bg-yellow-700" onClick={() => toggleUpdateProperty(property)}>
                Update
              </button>
              {updatingFormId === property.property_id && (
                <>
                  <button className="bg-yellow-700" onClick={() => toggleUpdateProperty(null)}>
                    Cancel
                  </button>
                  <button className="bg-yellow-700" onClick={() => handleUpdateUserProperties()}>
                    Validate
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </AuthGuard>
  );
};

export default PropertiesPage;
