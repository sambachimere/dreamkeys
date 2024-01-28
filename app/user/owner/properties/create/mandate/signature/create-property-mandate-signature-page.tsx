"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { CheckIcon, MinusCircleIcon, PencilSquareIcon, PlusCircleIcon, TrashIcon, XMarkIcon } from "@heroicons/react/24/outline";

import { Profile } from "@/lib/ProfileUtils";

import { updateUserProfileByUserId } from "@/services/client/profile-service";
import { Properties, createProperties, deleteProperties, updateProperties } from "@/services/client/properties-service";
import { createMandate, updateMandate } from "@/services/client/mandates-service";
import { INITIAL_CREATE_PROPERTY_FORM_VALUE } from "@/components/views/properties/create-property-form";
import { CreatePropertyRoutes } from "@/app/user/owner/properties/create/create-property-layout";
import Link from "next/link";
import { TenantSearch } from "@/types/database/OwnerOnboarding/TenantSearch";
import { PropertyStates } from "@/types/database/OwnerOnboarding/PropertyStates";

import { Keys, SVGCompleteRentalManagementService, SVGUnpaidRentInsurance } from "@/public/svg-icons";
import { ModalTenantSearchService } from "@/components/UI/Modal/modal-tenant-search-service";
import { ModalCompleteRentalManagementService } from "../../../../fiscalite/modal-complete-rental-management-service";
import { Signatories, createSignatories, deleteSignatory, updateSignatory } from "@/services/client/signatories-service";
import { ContactModal } from "@/components/UI/Modal/contact-modal";
import { createEmbeddedSignatureRequest } from "@/app/actions";

export function CreatePropertyMandateSignaturePage({ session, profile, lastProfileMandate, properties, signatories }) {
  const router = useRouter();
  const pathname = usePathname();

  const [userProfile, setUserProfile] = useState<Profile | null>(profile);
  const [mandate, setMandate] = useState(lastProfileMandate);
  const [userPropertiesByMandateId, setUserPropertiesByMandateId] = useState<Properties["Row"][]>(properties);
  const [signatoriesByMandateId, setSignatoriesByMandateId] = useState<Signatories["Row"][]>(signatories);

  const [createPropertyForm, setCreatePropertyForm] = useState<Properties["Insert"]>({
    ...INITIAL_CREATE_PROPERTY_FORM_VALUE,
  });
  const [createSignatoryForm, setCreateSignatoryForm] = useState<Signatories["Insert"]>({});

  const [displayPropertiesForms, setDisplayPropertiesForms] = useState<{}>({});
  const [displayCompanyForm, setDisplayCompanyForm] = useState(false);
  const [displayMainSignatoryForm, setDisplayMainSignatoryForm] = useState(false);
  const [displaySignatoriesForms, setDisplaySignatoriesForms] = useState<{}>({});
  const [openContactModal, setOpenContactModal] = useState(false);

  useEffect(() => {
    console.log("Profile user profile: ", userProfile);
  }, [userProfile]);

  function handleChangePropertiesByMandateId(e, propertyId) {
    const _userPropertiesByMandateId = userPropertiesByMandateId.map((property) => {
      if (property.property_id === propertyId) {
        return { ...property, [e.target.name]: e.target.value };
      } else {
        return property;
      }
    });

    // console.log("_userPropertiesByMandateId: ", _userPropertiesByMandateId);

    setUserPropertiesByMandateId(_userPropertiesByMandateId);
  }

  function handleChangePropertyNumberOfRooms(propertyId, value) {
    const _userPropertiesByMandateId = userPropertiesByMandateId.map((property) => {
      if (property.property_id === propertyId) {
        console.log("property: ", property);
        return { ...property, number_of_rooms: value };
      } else {
        return property;
      }
    });

    setUserPropertiesByMandateId(_userPropertiesByMandateId);
  }

  function handleChangeUserProfile(e) {
    if (userProfile) {
      setUserProfile({
        ...userProfile,
        [e.target.name]: e.target.value,
      });
    }
  }

  function handleChangeMandate(e) {
    if (mandate === null) {
      return;
    }

    setMandate({
      ...mandate,
      [e.target.name]: e.target.value,
    });
  }

  function handleChangeSignatoriesByMandateId(e, signatoryId) {
    const _signatoriesByMandateId = signatoriesByMandateId.map((signatory) => {
      if (signatory.id === signatoryId) {
        return { ...signatory, [e.target.name]: e.target.value };
      } else {
        return signatory;
      }
    });

    console.log("_updateSignatoriesByMandateId: ", _signatoriesByMandateId);

    setSignatoriesByMandateId(_signatoriesByMandateId);
  }

  async function updateUserProfile() {
    try {
      if (!session?.user) return;

      await updateUserProfileByUserId({
        userId: session?.user?.id,
        updateParams: {
          ...userProfile,
          current_create_property_page: CreatePropertyRoutes.END,
        },
      });
    } catch (error) {
      console.error(error);
    }
  }

  async function updateUserMandate() {
    try {
      if (!session?.user || !mandate) return;

      await updateMandate({
        userId: session?.user?.id,
        updateParams: {
          ...mandate,
          total_rent: userPropertiesByMandateId.reduce((acc, property) => acc + Number(property.rent), 0),
        },
        lastProfileMandateId: userProfile?.last_mandate_id,
      });

      // alert("Profile updated!");
    } catch (error) {
      console.error(error);
      // alert("Error updating the data!");
    }
  }

  async function createUserProperties(num) {
    if (!session?.user || !mandate) return;

    for (let i = 0; i < num; i++) {
      try {
        await createProperties({
          userId: session?.user?.id,
          properties: [{ ...createPropertyForm, mandate_id: userProfile?.last_mandate_id }],
        });
      } catch (error) {
        console.error(error);
      }
    }
  }

  async function updateUserProperties() {
    if (!session?.user) return;

    for (const property of userPropertiesByMandateId) {
      try {
        await updateProperties({
          userId: session.user.id,
          property: { ...property },
        });
        // toast.success("Vos informations ont bien été mises à jour");
      } catch (error) {
        console.error(error);
        // toast.error(`Erreur lors de la mise à jour de la propriété ${property.property_id}`);
      }
    }
  }

  async function handleDeleteProperty(propertyId) {
    alert("Êtes-vous sûr de vouloir supprimer ce bien ?");

    try {
      await deleteProperties({ propertyId: propertyId });
      toast.success("Le bien a été supprimé avec succès");

      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Une erreur est survenue lors de la suppression du bien");
    }
  }

  async function createMandateSignatories() {
    if (!session?.user || !mandate) return;

    try {
      const newSignatory = await createSignatories({
        mandateId: mandate.id,
        signatory: { ...createSignatoryForm },
      });

      setSignatoriesByMandateId((prevState) => [...prevState, newSignatory]);
    } catch (error) {
      console.error(error);
    }
  }

  async function updateMainSignatory() {
    try {
      if (!session?.user) return;

      const updatedSignatory = await updateUserProfileByUserId({
        userId: session?.user?.id,
        updateParams: {
          ...userProfile,
        },
      });
    } catch (error) {
      console.error(error);
    }
  }

  async function updateMandateSignatories() {
    if (!session?.user || !mandate) return;

    for (const signatory of signatoriesByMandateId) {
      try {
        await updateSignatory({
          mandateId: mandate.id,
          updateParams: { ...signatory },
        });
      } catch (error) {
        console.error(error);
      }
    }
  }

  async function handleDeleteSignatory(signatoryId) {
    alert("Êtes-vous sûr de vouloir supprimer ce signataire ?");

    try {
      await deleteSignatory({ signatoryId: signatoryId });
      toast.success("Le signataire a bien été supprimé");

      setSignatoriesByMandateId((prevState) => prevState.filter((signatory) => signatory.id !== signatoryId));
    } catch (error) {
      console.error(error);
      toast.error("Une erreur est survenue lors de la suppression du signataire");
    }
  }

  function handleDeleteCompany() {
    if (!mandate) {
      return;
    }

    alert("Êtes-vous sûr de vouloir supprimer cette société ?");

    setMandate({ ...mandate, company_name: "", siren_number: "", company_postal_address: "", owner_status: "Mono-propriétaire" });
  }

  function calculateTotalRent() {
    let totalRent = 0;

    if (mandate?.multiple_housings) {
      userPropertiesByMandateId.forEach((property) => {
        totalRent += property.rent;
      });
    } else {
      totalRent = userPropertiesByMandateId[0]?.rent;
    }

    if (mandate) {
      setMandate({ ...mandate, total_rent: totalRent });
    }

    return totalRent;
  }

  async function handleSubmit() {
    if (!session?.user || !mandate) return;

    try {
      // const res = await fetch("/api/mandate-signature", {
      //   method: "POST",
      // });
      updateUserProfile();
      updateUserMandate();
      updateUserProperties();
      toast.success("Vos informations ont bien été mises à jour");

      router.push(CreatePropertyRoutes.END);
    } catch (error) {
      console.error(error);
      toast.error(
        `Une erreur est survenue lors de la mise à jour de vos informations. Veuillez réessayer ou contacter nos équipes: +33 1 84 60 06 06.`
      );
    }
  }

  function numberOfRoomsConverter(numberOfRooms) {
    if (numberOfRooms === 1) {
      return "T1";
    } else if (numberOfRooms === 2) {
      return "T2";
    } else if (numberOfRooms === 3) {
      return "T3";
    } else if (numberOfRooms === 4) {
      return "T4";
    } else if (numberOfRooms >= 5) {
      return "T5";
    }
  }

  function displayTenantSearchBadge(tenantSearch) {
    if (tenantSearch === TenantSearch.RESEARCHED) {
      return <span className={`bg-greenDK/[0.2] text-greenDK px-2 py-1 text-sm`}>Besoin d'un locataire</span>;
    } else if (tenantSearch === TenantSearch.NOT_RESEARCHED) {
      return <span className={`bg-grayDK/[0.5] text-black/[0.3] px-2 py-1 text-sm`}>Pas besoin d'un locataire</span>;
    }
  }

  function displayPropertyCardDetails(property) {
    if (property.address.trim() === "") {
      return <p className="">À compléter</p>;
    } else {
      return (
        <>
          <span className="">{property.address}</span>
          <div className="flex items-center gap-2 sm:gap-3">
            {property.number_of_rooms && (
              <div className="flex items-center gap-3">
                <p>{numberOfRoomsConverter(property.number_of_rooms)}</p>
                <span className="text-greenDK">•</span>
              </div>
            )}
            {property.surface && (
              <div className="flex gap-3">
                <p>{property.surface}m2</p>
                <span className="text-greenDK">•</span>
              </div>
            )}
            {property.furnished && (
              <div className="flex gap-3">
                <p>{property.furnished}</p>
                <span className="text-greenDK">•</span>
              </div>
            )}
            {property.rent && (
              <div className="flex gap-3">
                <p>{property.rent}€</p>
              </div>
            )}
          </div>
          {displayTenantSearchBadge(property.tenant_search)}
        </>
      );
    }
  }

  function displayCompanyCardDetails(mandate) {
    if (mandate.company_postal_address.trim() === "") {
      return <p className="">À compléter</p>;
    } else {
      return (
        <>
          <p className="">{mandate.company_name}</p>
          <p className="">{mandate.siren_number}</p>
          <p className="">{mandate.company_postal_address}</p>
        </>
      );
    }
  }

  function displayMainSignatoryCardDetails() {
    if (userProfile?.postal_address?.trim() === "" || userProfile?.postal_address === null) {
      return <p className="text-orangeDK font-semibold">À compléter</p>;
    } else {
      return (
        <>
          <div className="flex items-center gap-2">
            <p className="">{userProfile?.first_name}</p>
            <p className="">{userProfile?.last_name}</p>
          </div>
          <p className="">{userProfile?.email}</p>
          <p className="">{userProfile?.postal_address}</p>
        </>
      );
    }
  }

  function displaySignatoryCardDetails(signatory) {
    if (signatory?.postal_address?.trim() === "" || signatory?.postal_address === null) {
      return <p className="">À compléter</p>;
    } else {
      return (
        <>
          <div className="flex items-center gap-2">
            <p className="">{signatory?.first_name}</p>
            <p className="">{signatory?.last_name}</p>
          </div>
          <p className="">{signatory?.email}</p>
          <p className="">{signatory?.postal_address}</p>
        </>
      );
    }
  }

  async function consultMandate() {
    const res = await createEmbeddedSignatureRequest();
    console.log("consultMandate -> createEmbeddedSignatureRequest -> res", res);
  }

  return (
    <div className="flex flex-col">
      <div className="pb-20 2xl:border-l mt-16 2xl:mt-0 2xl:ml-[200px]">
        <div className="flex flex-col gap-5 md:gap-10 p-5 2xl:p-0 2xl:pl-7 2xl:pt-5 2xl:pb-10 2xl:min-h-screen">
          <div className="flex flex-col gap-3">
            <p className="text-2xl 2xl:text-4xl text-greenDK">Complétez les informations de votre mandat DreamKeys</p>
            <p className="text-xl">Nous générons un mandat que vous pourrez consulter et signer en ligne.</p>
          </div>

          <div className="space-y-5">
            <h2 className="text-xl 2xl:text-3xl">Propriétaire(s)</h2>
            <p className="font-semibold sm:leading-none">Quel est votre statut ?</p>
            <div className="flex items-center gap-3 sm:gap-5">
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  name="owner_status"
                  id="mono_propriétaire"
                  className="checked:bg-greenDK focus:text-greenDK hover:text-greenDK focus:ring-greenDK cursor-pointer"
                  value="Mono-propriétaire"
                  onChange={handleChangeMandate}
                  checked={mandate?.owner_status === "Mono-propriétaire"}
                />
                <label htmlFor="mono_propriétaire" className="cursor-pointer">
                  Mono-propriétaire
                </label>
              </div>
              <div className="flex items-center gap-2 opacity-50">
                <input
                  type="radio"
                  name="owner_status"
                  id="indivision"
                  className="checked:bg-greenDK focus:text-greenDK hover:text-greenDK focus:ring-greenDK"
                  value="Indivision"
                  onChange={handleChangeMandate}
                  disabled={true}
                />
                <label htmlFor="indivision" className="">
                  Indivision
                </label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  name="owner_status"
                  id="company"
                  className="checked:bg-greenDK focus:text-greenDK hover:text-greenDK focus:ring-greenDK cursor-pointer"
                  value="Société"
                  onChange={handleChangeMandate}
                  checked={mandate?.owner_status === "Société"}
                />
                <label htmlFor="company" className="cursor-pointer">
                  Société
                </label>
              </div>
            </div>
            {mandate?.owner_status === "Société" && (
              <div className="p-5 shadow-shadowDK rounded-[8px]">
                <div className="flex items-center justify-between text-lg">
                  <p className="text-greenDK">Société</p>

                  {!displayCompanyForm && displayCompanyCardDetails(mandate)}

                  <div className="flex items-center gap-2">
                    {!displayCompanyForm && (
                      <PencilSquareIcon
                        className="h-8 w-8 text-grayDK cursor-pointer"
                        onClick={() => setDisplayCompanyForm(!displayCompanyForm)}
                      />
                    )}
                    <TrashIcon className="h-8 w-8 text-grayDK cursor-pointer" onClick={handleDeleteCompany} />
                  </div>
                </div>
                {displayCompanyForm && (
                  <>
                    <div className="flex flex-col gap-5 py-5">
                      <div className="space-y-3">
                        <p className="font-semibold sm:leading-none">Nom</p>
                        <div className="space-y-2">
                          <input
                            type="text"
                            name="company_name"
                            placeholder="Nom de la société"
                            onChange={handleChangeMandate}
                            value={mandate?.company_name}
                            className="border w-full border-grayDK px-4 py-2 rounded-full"
                          />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <p className="font-semibold sm:leading-none">SIREN</p>
                        <div className="space-y-2">
                          <input
                            type="text"
                            name="siren_number"
                            placeholder="362 521 879"
                            onChange={handleChangeMandate}
                            value={mandate?.siren_number}
                            className="border w-full border-grayDK px-4 py-2 rounded-full"
                          />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <p className="font-semibold sm:leading-none">Adresse postale</p>
                        <div className="space-y-2">
                          <input
                            type="text"
                            name="company_postal_address"
                            onChange={handleChangeMandate}
                            value={mandate?.company_postal_address}
                            className="border w-full border-grayDK px-4 py-2 rounded-full"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        updateUserMandate();
                        setDisplayCompanyForm(!displayCompanyForm);
                      }}
                      className="px-4 py-2 border border-greenDK text-greenDK hover:bg-greenDK hover:text-white rounded-full"
                    >
                      Enregistrer la société
                    </button>
                  </>
                )}
              </div>
            )}
            <div className="p-5 shadow-shadowDK rounded-[8px]">
              <div className="flex flex-col sm:flex-row items-center justify-between text-lg">
                <p className="text-greenDK">N°1</p>

                {!displayMainSignatoryForm && displayMainSignatoryCardDetails()}

                <div className="flex items-center gap-2">
                  {!displayCompanyForm && (
                    <PencilSquareIcon
                      className="h-8 w-8 text-grayDK cursor-pointer"
                      onClick={() => setDisplayMainSignatoryForm(!displayMainSignatoryForm)}
                    />
                  )}
                </div>
              </div>
              {displayMainSignatoryForm && (
                <>
                  <div className="flex flex-col gap-5 py-5">
                    <div className="space-y-3">
                      <p className="font-semibold sm:leading-none">Prénom</p>
                      <div className="space-y-2">
                        <input
                          type="text"
                          name="first_name"
                          placeholder="Charles"
                          onChange={handleChangeUserProfile}
                          value={userProfile?.first_name || ""}
                          className="border w-full border-grayDK px-4 py-2 rounded-full"
                        />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <p className="font-semibold sm:leading-none">Nom</p>
                      <div className="space-y-2">
                        <input
                          type="text"
                          name="last_name"
                          placeholder="Dupont"
                          onChange={handleChangeUserProfile}
                          value={userProfile?.last_name || ""}
                          className="border w-full border-grayDK px-4 py-2 rounded-full"
                        />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <p className="font-semibold sm:leading-none">Adresse email</p>
                      <div className="space-y-2">
                        <input
                          name="email"
                          onChange={handleChangeUserProfile}
                          value={userProfile?.email || ""}
                          disabled={true}
                          className="border border-grayDK px-4 py-2 rounded-full w-full bg-grayDK/[0.3]"
                        />
                        {/* <p className="text-sm">
                          L'adresse e-mail du premier signataire doit être la même que celle renseignée par le propriétaire à{" "}
                          <Link href={CreatePropertyRoutes.CONTACT} className="text-greenDK cursor-pointer">
                            l'étape 2 : contact.
                          </Link>
                        </p> */}
                      </div>
                    </div>
                    <div className="space-y-3">
                      <p className="font-semibold sm:leading-none">Adresse postale</p>
                      <div className="space-y-2">
                        <input
                          type="text"
                          name="postal_address"
                          onChange={handleChangeUserProfile}
                          value={userProfile?.postal_address || ""}
                          className={`${
                            userProfile?.postal_address?.trim()?.length === 0 || userProfile?.postal_address === null
                              ? "border border-red-500"
                              : "border border-grayDK"
                          } px-4 py-2 rounded-full w-full`}
                        />
                        {(userProfile?.postal_address?.trim()?.length === 0 || userProfile?.postal_address === null) && (
                          <p className="text-sm text-red-500">Merci d'indiquer une adresse valide.</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      updateMainSignatory();
                      setDisplayMainSignatoryForm(!displayMainSignatoryForm);
                    }}
                    className="px-4 py-2 border border-greenDK text-greenDK hover:bg-greenDK hover:text-white rounded-full"
                  >
                    Enregistrer le signataire
                  </button>
                </>
              )}
            </div>

            <div className="space-y-5">
              {signatoriesByMandateId?.map((signatory, index) => (
                <div
                  className="p-5 shadow-shadowDK rounded-[8px]"
                  key={`mandate-${signatory.mandate_id}-signatory-${signatory.id}`}
                >
                  <div className="flex flex-col sm:flex-row items-center justify-between text-lg">
                    {/* <p className="text-greenDK">N°{index === 0 ? "1" : index + 1}</p> */}
                    <p className="text-greenDK">N°{index + 2}</p>

                    {!displaySignatoriesForms[signatory.id] && displaySignatoryCardDetails(signatory)}

                    <div className="flex items-center gap-2">
                      {!displaySignatoriesForms[signatory.id] && (
                        <PencilSquareIcon
                          className="h-8 w-8 text-grayDK cursor-pointer"
                          onClick={() =>
                            setDisplaySignatoriesForms({
                              ...displaySignatoriesForms,
                              [signatory.id]: !displaySignatoriesForms[signatory.id],
                            })
                          }
                        />
                      )}
                      <TrashIcon
                        className="h-8 w-8 text-grayDK cursor-pointer"
                        onClick={() => handleDeleteSignatory(signatory.id)}
                      />
                    </div>
                  </div>
                  {displaySignatoriesForms[signatory.id] && (
                    <>
                      <div className="flex flex-col gap-5 py-5">
                        <div className="space-y-3">
                          <p className="font-semibold sm:leading-none">Prénom</p>

                          <div className="space-y-2">
                            <input
                              type="text"
                              name="first_name"
                              placeholder="Charles"
                              onChange={(e) => handleChangeSignatoriesByMandateId(e, signatory.id)}
                              value={signatory.first_name}
                              className="border w-full border-grayDK px-4 py-2 rounded-full"
                            />
                          </div>
                        </div>
                        <div className="space-y-3">
                          <p className="font-semibold sm:leading-none">Nom</p>
                          <div className="space-y-2">
                            <input
                              type="text"
                              name="last_name"
                              placeholder="Dupont"
                              onChange={(e) => handleChangeSignatoriesByMandateId(e, signatory.id)}
                              value={signatory.last_name}
                              className="border w-full border-grayDK px-4 py-2 rounded-full"
                            />
                          </div>
                        </div>
                        <div className="space-y-3">
                          <p className="font-semibold sm:leading-none">Adresse email</p>
                          <div className="space-y-2">
                            <input
                              name="email"
                              onChange={(e) => handleChangeSignatoriesByMandateId(e, signatory.id)}
                              value={signatory.email}
                              className="border border-grayDK px-4 py-2 rounded-full w-full"
                            />
                          </div>
                        </div>
                        <div className="space-y-3">
                          <p className="font-semibold sm:leading-none">Adresse postale</p>
                          <div className="space-y-2">
                            <input
                              type="text"
                              name="postal_address"
                              onChange={(e) => handleChangeSignatoriesByMandateId(e, signatory.id)}
                              value={signatory.postal_address}
                              className="border border-grayDK px-4 py-2 rounded-full w-full"
                            />
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          updateMandateSignatories();
                          setDisplaySignatoriesForms({
                            ...displaySignatoriesForms,
                            [signatory.id]: !displaySignatoriesForms[signatory.id],
                          });
                        }}
                        className="px-4 py-2 border border-greenDK text-greenDK hover:bg-greenDK hover:text-white rounded-full"
                      >
                        Enregistrer le signataire
                      </button>
                    </>
                  )}
                </div>
              ))}
            </div>

            <button className="flex items-center space-x-1" onClick={createMandateSignatories}>
              <PlusCircleIcon className="text-greenDK h-10 w-10" aria-hidden="true" />
              <p className="">Ajouter un signataire</p>
            </button>
          </div>
          <hr />

          <div className="space-y-5">
            <h2 className="text-xl 2xl:text-3xl">Désignation des biens</h2>

            <div className="space-y-5">
              {userPropertiesByMandateId.map((property, index) => (
                <div className="p-5 shadow-shadowDK rounded-[8px]" key={`property-${property.property_id}`}>
                  <div
                    className="flex flex-col sm:flex-row items-center justify-between gap-3 text-lg"
                    key={`housing-${property.property_id}`}
                  >
                    <p className="text-greenDK">N°{index + 1}</p>
                    {/* {!displayPropertiesForms[property.property_id] && <p className="text-lg">À compléter</p>} */}

                    {!displayPropertiesForms[property.property_id] && displayPropertyCardDetails(property)}

                    <div className="flex items-center gap-2">
                      {!displayPropertiesForms[property.property_id] && (
                        <PencilSquareIcon
                          className="h-8 w-8 text-grayDK cursor-pointer"
                          onClick={() =>
                            setDisplayPropertiesForms({
                              ...displayPropertiesForms,
                              [property.property_id]: !displayPropertiesForms[property.property_id],
                            })
                          }
                        />
                      )}
                      <TrashIcon
                        className="h-8 w-8 text-grayDK cursor-pointer"
                        onClick={() => handleDeleteProperty(property.property_id)}
                      />
                    </div>
                  </div>
                  {displayPropertiesForms[property.property_id] && (
                    <>
                      <div className="flex flex-col gap-5 py-5">
                        <div className="space-y-3">
                          <p className="font-semibold sm:leading-none">Adresse du logement</p>

                          <div className="space-y-2">
                            <input
                              type="text"
                              name="address"
                              placeholder="Adresse du logement"
                              onChange={(e) => handleChangePropertiesByMandateId(e, property.property_id)}
                              value={property.address}
                              className="border w-full border-grayDK px-4 py-2 rounded-full"
                            />
                          </div>
                        </div>
                        <div className="space-y-3">
                          <p className="font-semibold sm:leading-none">Nombre de pièces</p>

                          <div className="flex items-center gap-2">
                            {[...Array(5)].map((_, index) => (
                              <button
                                key={`number-of-rooms-${index + 1}`}
                                onClick={() => handleChangePropertyNumberOfRooms(property.property_id, index + 1)}
                                className={`flex items-center py-2 px-4 border border-dashed border-grayDK rounded-full hover:bg-[#f0faf8] hover:text-greenDK hover:border-greenDK transition duration-300 ease-in-out ${
                                  Number(property.number_of_rooms) === index + 1 ? "bg-[#f0faf8] text-greenDK border-greenDK" : ""
                                }`}
                              >
                                {index + 1 === 1 ? <span>Studio</span> : (index + 1 === 5 && <span>5+</span>) || index + 1}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-3">
                          <p className="font-semibold sm:leading-none">Surface</p>
                          <div className="flex">
                            <input
                              id="surface"
                              name="surface"
                              type="number"
                              placeholder="34"
                              step="1"
                              min="5"
                              max="5000"
                              value={property.surface}
                              onChange={(e) => {
                                const _updatePropertiesByMandateId = userPropertiesByMandateId.map((updateProperty) => {
                                  if (updateProperty.property_id === property.property_id) {
                                    return { ...updateProperty, surface: Number(e.target.value) };
                                  } else {
                                    return updateProperty;
                                  }
                                });
                                setUserPropertiesByMandateId(_updatePropertiesByMandateId);
                              }}
                              className={`border-l border-greenDK rounded-l-full w-52 text-md`}
                            />

                            <p className="border border-l-0 border-greenDK rounded-r-full flex items-center pl-3 pr-4 text-md">
                              m²
                            </p>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <p className="font-semibold sm:leading-none">Meublé?</p>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                const _updatePropertiesByMandateId = userPropertiesByMandateId.map((updateProperty) => {
                                  if (updateProperty.property_id === property.property_id) {
                                    return { ...updateProperty, furnished: PropertyStates.FURNISHED };
                                  } else {
                                    return updateProperty;
                                  }
                                });
                                setUserPropertiesByMandateId(_updatePropertiesByMandateId);
                              }}
                              className={`flex items-center py-2 px-4 border border-dashed border-grayDK rounded-full hover:bg-[#f0faf8] hover:text-greenDK hover:border-greenDK transition duration-300 ease-in-out ${
                                property.furnished === PropertyStates.FURNISHED ? "bg-[#f0faf8] text-greenDK border-greenDK" : ""
                              }`}
                            >
                              Oui
                            </button>
                            <button
                              onClick={() => {
                                const _updatePropertiesByMandateId = userPropertiesByMandateId.map((updateProperty) => {
                                  if (updateProperty.property_id === property.property_id) {
                                    return { ...updateProperty, furnished: PropertyStates.NOT_FURNISHED };
                                  } else {
                                    return updateProperty;
                                  }
                                });
                                setUserPropertiesByMandateId(_updatePropertiesByMandateId);
                              }}
                              className={`flex items-center py-2 px-4 border border-dashed border-grayDK rounded-full hover:bg-[#f0faf8] hover:text-greenDK hover:border-greenDK transition duration-300 ease-in-out ${
                                property.furnished === PropertyStates.NOT_FURNISHED
                                  ? "bg-[#f0faf8] text-greenDK border-greenDK"
                                  : ""
                              }`}
                            >
                              Non
                            </button>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <p className="font-semibold sm:leading-none">Loyer charges comprises</p>
                          <div className="flex">
                            <input
                              id="rent"
                              name="rent"
                              type="number"
                              placeholder="820"
                              step="50"
                              min="100"
                              value={property.rent}
                              onChange={(e) => {
                                const _updatePropertiesByMandateId = userPropertiesByMandateId.map((updateProperty) => {
                                  if (updateProperty.property_id === property.property_id) {
                                    return { ...updateProperty, rent: Number(e.target.value) };
                                  } else {
                                    return updateProperty;
                                  }
                                });
                                setUserPropertiesByMandateId(_updatePropertiesByMandateId);

                                calculateTotalRent();
                              }}
                              className={`border-l border-greenDK rounded-l-full w-52 text-md`}
                            />

                            <p className="border border-l-0 border-greenDK rounded-r-full flex items-center pl-3 pr-4 text-md">
                              {" "}
                              €{" "}
                            </p>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <p className="font-semibold sm:leading-none">Besoin d'un locataire ?</p>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                const _updatePropertiesByMandateId = userPropertiesByMandateId.map((updateProperty) => {
                                  if (updateProperty.property_id === property.property_id) {
                                    return { ...updateProperty, tenant_search: TenantSearch.RESEARCHED };
                                  } else {
                                    return updateProperty;
                                  }
                                });
                                setUserPropertiesByMandateId(_updatePropertiesByMandateId);
                              }}
                              className={`flex items-center py-2 px-4 border border-dashed border-grayDK rounded-full hover:bg-[#f0faf8] hover:text-greenDK hover:border-greenDK transition duration-300 ease-in-out ${
                                property.tenant_search === TenantSearch.RESEARCHED
                                  ? "bg-[#f0faf8] text-greenDK border-greenDK"
                                  : ""
                              }`}
                            >
                              Oui
                            </button>
                            <button
                              onClick={() => {
                                const _updatePropertiesByMandateId = userPropertiesByMandateId.map((updateProperty) => {
                                  if (updateProperty.property_id === property.property_id) {
                                    return { ...updateProperty, tenant_search: TenantSearch.NOT_RESEARCHED };
                                  } else {
                                    return updateProperty;
                                  }
                                });
                                setUserPropertiesByMandateId(_updatePropertiesByMandateId);
                              }}
                              className={`flex items-center py-2 px-4 border border-dashed border-grayDK rounded-full hover:bg-[#f0faf8] hover:text-greenDK hover:border-greenDK transition duration-300 ease-in-out ${
                                property.tenant_search === TenantSearch.NOT_RESEARCHED
                                  ? "bg-[#f0faf8] text-greenDK border-greenDK"
                                  : ""
                              }`}
                            >
                              Non
                            </button>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          updateUserProperties();
                          setDisplayPropertiesForms({
                            ...displayPropertiesForms,
                            [property.property_id]: !displayPropertiesForms[property.property_id],
                          });
                        }}
                        className="px-4 py-2 border border-greenDK text-greenDK hover:bg-greenDK hover:text-white rounded-full"
                      >
                        Enregistrer le logement
                      </button>
                    </>
                  )}
                </div>
              ))}
            </div>
            <button className="flex items-center space-x-1" onClick={() => createUserProperties(1)}>
              <PlusCircleIcon className="text-greenDK h-10 w-10" aria-hidden="true" />
              <p className="">Ajouter un logement</p>
            </button>
          </div>

          <hr />

          <div className="space-y-5">
            <h2 className="text-xl 2xl:text-3xl">Offre choisie</h2>

            <div className="grid sm:grid-cols-3 gap-5">
              <TenantSearchService handleChange={handleChangeMandate} mandate={mandate} shortVersion />
              <CompleteRentalManagementService handleChange={handleChangeMandate} mandate={mandate} shortVersion />
              <UnpaidRentInsurance
                handleChange={handleChangeMandate}
                mandate={mandate}
                shortVersion
                setMandate={() => setMandate({ ...mandate, quote_unpaid_rent_insurance_service: "NON CHOISI" })}
              />
            </div>
            <div className="bg-greenDK/[0.2] text-greenDK text-center text-xl p-5">
              <p>Tous nos frais sont déductibles des impôts.</p>
            </div>
            {mandate && (
              <div>
                <div className="flex items-center space-x-2">
                  <input
                    id="execute_contract"
                    name="execute_contract"
                    type="checkbox"
                    checked={mandate?.execute_contract}
                    onChange={() => setMandate({ ...mandate, execute_contract: !mandate.execute_contract })}
                    className="p-2 text-greenDK border-2 border-greenDK outline-none cursor-pointer"
                  />
                  <label htmlFor="execute_contract" className="cursor-pointer">
                    Faire exécuter le contrat sans attendre l'issue du délais de rétraction de 14 jours
                  </label>
                </div>
                <p className="italic text-xs sm:text-sm ml-7">
                  Si vous souhaitez bénéficier de ce délai de rétractation, les prestations du contrat ne commenceront qu'après 14
                  jours. Les services de reportage photo et la mise en ligne de l'annonce ne pourront pas être effectués pendant
                  ce temps. Aussi, si vous souhaitez renoncer à ce délai de rétractation, vous pourrez prévenir votre agent
                  DreamKeys par mail.
                </p>
              </div>
            )}
          </div>

          <div className="z-40 fixed bottom-0 left-0 lg:left-60 2xl:left-[473px] bg-white border-t w-full h-20  flex items-center pl-5 gap-5">
            <Link href={CreatePropertyRoutes.QUOTE} className="px-4 py-2 border border-grayDK text-grayDK rounded-full">
              Retour
            </Link>
            <button
              onClick={() => setOpenContactModal(true)}
              className="px-4 py-2 border border-greenDK text-greenDK rounded-full hidden sm:block"
            >
              Contacter un conseiller DreamKeys
            </button>
            {/* <button onClick={handleSubmit} className="px-4 py-2 bg-greenDK text-white rounded-full">
              Consulter le mandat
            </button> */}
            <form action={consultMandate}>
              <button type="submit" className="px-4 py-2 bg-greenDK text-white rounded-full">
                Consulter le mandat
              </button>
            </form>
          </div>
        </div>
      </div>
      <ContactModal openContactModal={openContactModal} setOpenContactModal={() => setOpenContactModal(!openContactModal)} />
    </div>
  );
}

const tenantSearchPremiumServices = [
  "DreamKeys récupère vos clés où vous le souhaitez",
  "Confiez-nous les travaux et l’ameublement pré-location",
  "Déléguez la réception de votre logement neuf (VEFA)",
  "Maintenez en permanence votre annonce sur nos emplacements les plus premiums",
  "Boostez la visiblité de votre appartement sur SeLoger",
];

function TenantSearchService({ handleChange, mandate, shortVersion = false }) {
  const [openServiceModal, setOpenServiceModal] = useState(false);

  return (
    <>
      <div
        className={`${
          mandate.quote_tenant_search_service === "STANDARD"
            ? "border"
            : mandate.quote_tenant_search_service === "PREMIUM"
            ? "border-2"
            : ""
        } rounded-[3px] border-greenDK shadow-shadowDK flex flex-col justify-between`}
      >
        <div>
          <div className="grid grid-cols-3 gap-1 bg-grayDK/10 border-b">
            <div className="flex flex-col items-center justify-center gap-3 border-r text-center py-3 text-sm">
              <input
                type="radio"
                name="quote_tenant_search_service"
                id="quote_tenant_search_service_not_chosen"
                className="checked:bg-greenDK focus:text-greenDK hover:text-greenDK focus:ring-greenDK cursor-pointer h-5 w-5"
                value="NON CHOISI"
                onChange={handleChange}
                checked={mandate.quote_tenant_search_service === "NON CHOISI"}
              />
              <label htmlFor="quote_tenant_search_service_not_chosen" className="cursor-pointer">
                NON CHOISI
              </label>
            </div>
            <div className="flex flex-col items-center gap-3 border-r text-center py-3 text-sm">
              <input
                type="radio"
                name="quote_tenant_search_service"
                id="quote_tenant_search_service_standard"
                className="checked:bg-greenDK focus:text-greenDK hover:text-greenDK focus:ring-greenDK cursor-pointer h-5 w-5"
                value="STANDARD"
                onChange={handleChange}
                checked={mandate.quote_tenant_search_service === "STANDARD"}
              />
              <label htmlFor="quote_tenant_search_service_standard" className="cursor-pointer">
                STANDARD
              </label>
            </div>
            <div className="flex flex-col items-center gap-3 text-center py-3 text-sm">
              <input
                type="radio"
                name="quote_tenant_search_service"
                id="quote_tenant_search_service_premium"
                className="checked:bg-greenDK focus:text-greenDK hover:text-greenDK focus:ring-greenDK cursor-pointer h-5 w-5"
                value="PREMIUM"
                onChange={handleChange}
                checked={mandate.quote_tenant_search_service === "PREMIUM"}
              />
              <label htmlFor="quote_tenant_search_service_premium" className="cursor-pointer">
                PREMIUM
              </label>
            </div>
          </div>
          <div className={`${mandate.quote_tenant_search_service === "NON CHOISI" && "opacity-50"}`}>
            <div className="text-center py-5">
              <div className="flex items-center justify-center">
                <div className="w-16 mb-5">
                  <Keys />
                </div>
              </div>
              <p className="text-greenDK text-2xl">Recherche de locataire</p>
              <p className="text-xl">
                {mandate?.quote_tenant_search_service === "PREMIUM" ? "100 % d’un mois de loyer" : "75 % d’un mois de loyer"}
              </p>
              <p className="text-grayDK">charges comprises TTC</p>
              {mandate.quote_tenant_search_service === "PREMIUM" ? (
                <p className="text-grayDK text-xl">
                  soit<span className="text-greenDK"> ~ {mandate.total_rent} € / loc.</span>
                </p>
              ) : (
                <p className="text-grayDK text-xl">
                  soit<span className="text-greenDK"> ~ {Math.floor((mandate.total_rent * 75) / 100)} € / loc.</span>
                </p>
              )}
            </div>
            {!shortVersion && (
              <div className="flex flex-col gap-5 px-5 text-[15px]">
                <div className="flex items-center gap-5">
                  <div className="w-fit">
                    <CheckIcon className="w-[30px] text-greenDK" />
                  </div>
                  <p>Échangez avec des experts qui vous accompagneront dans votre projet</p>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-fit">
                    <CheckIcon className="w-[30px] text-greenDK" />
                  </div>
                  <p>Bénéficiez d’un reportage professionnel avec visite virtuelle</p>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-fit">
                    <CheckIcon className="w-[30px] text-greenDK" />
                  </div>
                  <p>Faites votre choix parmi des dossiers de qualité validés par nos technologies et nos équipes</p>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-fit">
                    <CheckIcon className="w-[30px] text-greenDK" />
                  </div>
                  <p>Déléguez la rédaction des contrats et de l'état des lieux</p>
                </div>
                {tenantSearchPremiumServices.map((service, index) => (
                  <div className="flex items-center gap-5" key={`tenant-search-premium-service-${index}`}>
                    <div className="w-fit">
                      {mandate.quote_tenant_search_service === "PREMIUM" ? (
                        <CheckIcon className="w-[30px] text-greenDK" />
                      ) : (
                        <XMarkIcon className="w-[30px] text-grayDK" />
                      )}
                    </div>
                    <p className={`${mandate.quote_tenant_search_service === "PREMIUM" ? "" : "text-grayDK"}`}>
                      <span
                        className={`${
                          mandate.quote_tenant_search_service === "PREMIUM"
                            ? "bg-greenDK/[0.2] text-greenDK"
                            : "bg-grayDK/[0.5] text-black/[0.3]"
                        } px-2 py-1 text-xs`}
                      >
                        Premium
                      </span>{" "}
                      {service}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className={`${mandate.quote_tenant_search_service === "NON CHOISI" && "opacity-50"} p-5`}>
          <button className="bg-greenDK py-3 text-white rounded-full w-full" onClick={() => setOpenServiceModal(true)}>
            En savoir plus
          </button>
        </div>
      </div>
      <ModalTenantSearchService openServiceModal={openServiceModal} setOpenServiceModal={() => setOpenServiceModal(false)} />
    </>
  );
}

const completeRentalManagementPremiumServices = [
  "Laissez DreamKeys payer vos charges de copropriété",
  "Relocation offerte si votre locataire reste moins de 6 mois",
  "Laissez-nous gérer vos chantiers supérieurs à 2 000 € TTC",
  "En cas d’impayé : laissez-nous gérer intégralement votre contentieux",
  "Aide à la déclaration fiscale complète",
  "Profitez des offres et réductions du Club DreamKeys",
];

function CompleteRentalManagementService({ handleChange, mandate, shortVersion = false }) {
  const [openServiceModal, setOpenServiceModal] = useState(false);

  return (
    <>
      <div
        className={`${
          mandate.quote_complete_rental_management_service === "STANDARD"
            ? "border"
            : mandate.quote_complete_rental_management_service === "PREMIUM"
            ? "border-2"
            : ""
        } rounded-[3px] border-greenDK shadow-shadowDK flex flex-col justify-between`}
      >
        <div>
          <div className="grid grid-cols-3 gap-1 bg-grayDK/10 border-b">
            <div className="flex flex-col items-center justify-center gap-3 border-r text-center py-3 text-sm">
              <input
                type="radio"
                name="quote_complete_rental_management_service"
                id="quote_complete_rental_management_service_not_chosen"
                className="checked:bg-greenDK focus:text-greenDK hover:text-greenDK focus:ring-greenDK cursor-pointer h-5 w-5"
                value="NON CHOISI"
                onChange={handleChange}
                checked={mandate.quote_complete_rental_management_service === "NON CHOISI"}
              />
              <label htmlFor="quote_complete_rental_management_service_not_chosen" className="cursor-pointer">
                NON CHOISI
              </label>
            </div>
            <div className="flex flex-col items-center gap-3 border-r text-center py-3 text-sm">
              <input
                type="radio"
                name="quote_complete_rental_management_service"
                id="quote_complete_rental_management_service_standard"
                className="checked:bg-greenDK focus:text-greenDK hover:text-greenDK focus:ring-greenDK cursor-pointer h-5 w-5"
                value="STANDARD"
                onChange={handleChange}
                checked={mandate.quote_complete_rental_management_service === "STANDARD"}
              />
              <label htmlFor="quote_complete_rental_management_service_standard" className="cursor-pointer">
                STANDARD
              </label>
            </div>
            <div className="flex flex-col items-center gap-3 text-center py-3 text-sm">
              <input
                type="radio"
                name="quote_complete_rental_management_service"
                id="quote_complete_rental_management_service_premium"
                className="checked:bg-greenDK focus:text-greenDK hover:text-greenDK focus:ring-greenDK cursor-pointer h-5 w-5"
                value="PREMIUM"
                onChange={handleChange}
                checked={mandate.quote_complete_rental_management_service === "PREMIUM"}
              />
              <label htmlFor="quote_complete_rental_management_service_premium" className="cursor-pointer">
                PREMIUM
              </label>
            </div>
          </div>
          <div className={`${mandate.quote_complete_rental_management_service === "NON CHOISI" && "opacity-50"}`}>
            <div className="text-center py-5">
              <div className="flex items-center justify-center mb-5">
                <div className="w-16">
                  <SVGCompleteRentalManagementService />
                </div>
              </div>
              <p className="text-greenDK text-2xl">Gestion locative complète</p>
              <p className="text-xl">
                {mandate.quote_complete_rental_management_service === "PREMIUM" ? "5,9 % du loyer" : "3,9 % du loyer"}
              </p>
              <p className="text-grayDK">charges comprises TTC / mois</p>
              {mandate.quote_complete_rental_management_service === "PREMIUM" ? (
                <p className="text-grayDK">
                  soit
                  <span className="text-greenDK text-xl"> ~ {Math.floor((mandate.total_rent * 5.9) / 100)} € / loc.</span>
                </p>
              ) : (
                <p className="text-grayDK">
                  soit
                  <span className="text-greenDK text-xl"> ~ {Math.floor((mandate.total_rent * 3.9) / 100)} € / loc.</span>
                </p>
              )}
            </div>
            {!shortVersion && (
              <div className="flex flex-col gap-5 px-5 text-[15px]">
                <div className="flex items-center gap-5">
                  <div className="w-fit">
                    <CheckIcon className="w-[30px] text-greenDK" />
                  </div>
                  <p>Déléguez la relation avec votre locataire, votre syndic, vos assureurs et les impôts</p>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-fit">
                    <CheckIcon className="w-[30px] text-greenDK" />
                  </div>
                  <p>Laissez-nous éditer vos avis d’échéances / quittances, indexer vos loyers et réviser vos charges</p>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-fit">
                    <CheckIcon className="w-[30px] text-greenDK" />
                  </div>
                  <p>Recevez vos loyers à J+5</p>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-fit">
                    <CheckIcon className="w-[30px] text-greenDK" />
                  </div>
                  <p>Suivez votre gestion en temps réel (comptabilité, incidents) sur votre espace</p>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-fit">
                    <CheckIcon className="w-[30px] text-greenDK" />
                  </div>
                  <p>Confiez-nous la gestion de vos travaux jusqu’à 2 000 € TTC</p>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-fit">
                    <CheckIcon className="w-[30px] text-greenDK" />
                  </div>
                  <p>En cas d’impayé : laissez-nous gérer les relances jusqu’au contentieux</p>
                </div>
                {completeRentalManagementPremiumServices.map((service, index) => (
                  <div className="flex items-center gap-5" key={`complete-rental-management-premium-service-${index}`}>
                    <div className="w-fit">
                      {mandate.quote_complete_rental_management_service === "PREMIUM" ? (
                        <CheckIcon className="w-[30px] text-greenDK" />
                      ) : (
                        <XMarkIcon className="w-[30px] text-grayDK" />
                      )}
                    </div>
                    <p className={`${mandate.quote_complete_rental_management_service === "PREMIUM" ? "" : "text-grayDK"}`}>
                      <span
                        className={`${
                          mandate.quote_complete_rental_management_service === "PREMIUM"
                            ? "bg-greenDK/[0.2] text-greenDK"
                            : "bg-grayDK/[0.5] text-black/[0.3]"
                        } px-2 py-1 text-xs`}
                      >
                        Premium
                      </span>{" "}
                      {service}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className={`${mandate.quote_complete_rental_management_service === "NON CHOISI" && "opacity-50"} p-5`}>
          <button className="bg-greenDK py-3 text-white rounded-full w-full" onClick={() => setOpenServiceModal(true)}>
            En savoir plus
          </button>
        </div>
      </div>
      <ModalCompleteRentalManagementService
        openServiceModal={openServiceModal}
        setOpenServiceModal={() => setOpenServiceModal(false)}
      />
    </>
  );
}
function UnpaidRentInsurance({ handleChange, mandate, setMandate, shortVersion = false }) {
  // const [setMandate] = useMandateStore((state) => [state.setMandate]);

  useEffect(() => {
    if (mandate.quote_complete_rental_management_service === "STANDARD") {
      return;
    } else if (mandate.quote_complete_rental_management_service === "PREMIUM") {
      return;
    } else if (mandate.quote_complete_rental_management_service === "NON CHOISI") {
      // setMandate({ ...mandate, quote_unpaid_rent_insurance_service: "NON CHOISI" });
      setMandate;
    }
    // console.log("quote_complete_rental_management_service: ", mandate.quote_complete_rental_management_service);
    // console.log("quote_unpaid_rent_insurance_service: ", mandate.quote_unpaid_rent_insurance_service);
  }, [mandate.quote_complete_rental_management_service, mandate.quote_unpaid_rent_insurance_service]);

  return (
    <div
      className={`${
        mandate.quote_unpaid_rent_insurance_service === "STANDARD" ? "border" : ""
      } rounded-[3px] border-greenDK shadow-shadowDK flex flex-col justify-between`}
    >
      <div>
        <div className="grid grid-cols-2 gap-1 bg-grayDK/10 border-b">
          <div className="flex flex-col items-center justify-center gap-3 border-r text-center py-3 text-sm">
            <input
              type="radio"
              name="quote_unpaid_rent_insurance_service"
              id="quote_unpaid_rent_insurance_service_not_chosen"
              className="checked:bg-greenDK focus:text-greenDK hover:text-greenDK focus:ring-greenDK cursor-pointer h-5 w-5"
              value="NON CHOISI"
              onChange={handleChange}
              checked={mandate.quote_unpaid_rent_insurance_service === "NON CHOISI"}
            />
            <label htmlFor="quote_unpaid_rent_insurance_service_not_chosen" className="cursor-pointer">
              NON CHOISI
            </label>
          </div>
          <div
            className={`${
              mandate.quote_complete_rental_management_service === "NON CHOISI" ? "opacity-50" : ""
            } flex flex-col items-center gap-3 border-r text-center py-3 text-sm`}
          >
            <input
              type="radio"
              name="quote_unpaid_rent_insurance_service"
              id="quote_unpaid_rent_insurance_service_standard"
              className={`${
                mandate.quote_complete_rental_management_service !== "NON CHOISI" && "cursor-pointer"
              } checked:bg-greenDK focus:text-greenDK hover:text-greenDK focus:ring-greenDK h-5 w-5`}
              value="STANDARD"
              disabled={mandate.quote_complete_rental_management_service === "NON CHOISI"}
              onChange={handleChange}
              checked={mandate.quote_unpaid_rent_insurance_service === "STANDARD"}
            />
            <label
              htmlFor="quote_unpaid_rent_insurance_service_standard"
              className={`${mandate.quote_complete_rental_management_service !== "NON CHOISI" && "cursor-pointer"}`}
            >
              STANDARD
            </label>
          </div>
        </div>
        <div className={`${mandate.quote_unpaid_rent_insurance_service === "NON CHOISI" ? "opacity-50" : ""}`}>
          <div className="text-center py-5">
            <div className="flex items-center justify-center">
              <div className="w-16 mb-5">
                <SVGUnpaidRentInsurance />
              </div>
            </div>
            <p className="text-greenDK text-2xl">Assurance loyers impayés</p>
            <p className="text-xl">2.5 % du loyer</p>
            <p className="text-grayDK">charges comprises TTC / mois</p>
            <p className="text-grayDK">
              soit<span className="text-greenDK text-xl"> ~ {Math.floor((mandate.total_rent * 2.5) / 100)} € / loc.</span>
            </p>
          </div>
          {!shortVersion && (
            <div className="flex flex-col gap-5 px-5 pb-5 text-[15px]">
              <div className="flex items-center gap-5">
                <div className="w-fit">
                  <CheckIcon className="w-[30px] text-greenDK" />
                </div>
                <p>
                  Couvrez les loyers impayés, les détériorations immobilières, votre protection juridique et le taux d’effort
                  locataire
                </p>
              </div>
              <div className="flex items-center gap-5">
                <div className="w-fit">
                  <div className="w-[30px]" />
                </div>
                <div>
                  <p className="font-semibold">Plafonds :</p>
                  <ul>
                    <li>
                      <span className="text-greenDK">•</span> Loyers impayés : aucune limite de montant ni de durée (sans
                      franchise)
                    </li>
                    <li>
                      <span className="text-greenDK">•</span> Détériorations immobilières : 10 000€ par sinistre et par lot (sans
                      franchise)
                    </li>
                    <li>
                      <span className="text-greenDK">•</span> Protection juridique : 16 000€ TTC maximum (200€ de franchise)
                    </li>
                    <li>
                      <span className="text-greenDK">•</span> Taux d’effort locataire : maximum 40
                    </li>
                  </ul>
                </div>
              </div>
              <div className="flex items-center gap-5">
                <div className="w-fit">
                  <CheckIcon className="w-[30px] text-greenDK" />
                </div>
                <p>DreamKeys présente et fait valider les dossiers locatifs auprès de votre assureur</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
