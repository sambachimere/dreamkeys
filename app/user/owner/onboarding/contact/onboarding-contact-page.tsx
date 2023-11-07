"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { MinusCircleIcon, PlusCircleIcon } from "@heroicons/react/24/outline";

import { Profile } from "@/lib/ProfileUtils";
import { SelectableCard } from "@/components/UI/SelectableCard";
import {
  propertyStatesData,
  tenantSearchData,
  housingOrRoomRentingData,
  housingsEntirelyOrPartiallyRentedData,
  homesManagersData,
} from "@/lib/OwnerOnboardingUtils";
import { updateUserProfileByUserId } from "@/services/client/ProfileService";
import { Properties, createProperties, updateProperties } from "@/services/client/PropertiesService";
import { updateMandate } from "@/services/client/MandatesService";
import { INITIAL_CREATE_PROPERTY_FORM_VALUE } from "@/components/Properties/CreatePropertyForm";
import { OnboardingRoutes } from "../onboarding-layout";
import Link from "next/link";

export function OnboardingContactPage({ session, profile, lastProfileMandate, properties }) {
  const router = useRouter();
  const pathname = usePathname();

  const [userProfile, setUserProfile] = useState<Profile | null>(profile);
  const [mandate, setMandate] = useState(lastProfileMandate);
  const [userPropertiesByMandateId, setUserPropertiesByMandateId] = useState<Properties["Row"][]>(properties);
  const [createPropertyForm, setCreatePropertyForm] = useState<Properties["Insert"]>({
    ...INITIAL_CREATE_PROPERTY_FORM_VALUE,
  });

  // Applicant selectable cards data
  const [propertyStates, setPropertyStates] = useState(propertyStatesData);
  const [housingOrRoomRenting, setHousingOrRoomRenting] = useState(housingOrRoomRentingData);
  const [housingsEntirelyOrPartiallyRented, setHousingsEntirelyOrPartiallyRented] = useState(
    housingsEntirelyOrPartiallyRentedData
  );
  const [tenantSearch, setTenantSearch] = useState(tenantSearchData);
  const [homesManagers, setHomesManagers] = useState(homesManagersData);

  useEffect(() => {
    setHomesManagers((prevState) =>
      prevState.map((homesManager) => ({
        ...homesManager,
        selected: mandate?.housings_managers?.includes(homesManager.name) ? true : false,
      }))
    );
    setHousingsEntirelyOrPartiallyRented((prevState) =>
      prevState.map((item) => ({
        ...item,
        selected: item.name === mandate?.entirely_or_partially_rented,
      }))
    );
  }, [mandate]);

  useEffect(() => {
    setPropertyStates((prevState) =>
      prevState.map((propertyState) => ({
        ...propertyState,
        selected: propertyState.name === userPropertiesByMandateId[0]?.furnished,
      }))
    );

    setHousingOrRoomRenting((prevState) =>
      prevState.map((housingOrRoomRenting) => ({
        ...housingOrRoomRenting,
        selected: housingOrRoomRenting.name === userPropertiesByMandateId[0]?.housing_or_room_renting,
      }))
    );

    setTenantSearch((prevState) =>
      prevState.map((tenantSearch) => ({
        ...tenantSearch,
        selected: tenantSearch.name === userPropertiesByMandateId[0]?.tenant_search,
      }))
    );
  }, [userPropertiesByMandateId]);

  useEffect(() => {
    console.log("Profile user profile: ", userProfile);
  }, [userProfile]);

  function handleOnSelectableCardClick(cardType, cardId) {
    switch (cardType) {
      case (cardType = "propertyStates"):
        setPropertyStates((prevState) => {
          const newState = prevState.map((propertyState) => {
            if (propertyState.id === cardId) {
              const _userPropertiesByMandateId = userPropertiesByMandateId.map((property) => {
                if (property.property_id === userPropertiesByMandateId[0].property_id) {
                  return { ...property, furnished: propertyState.name };
                } else {
                  return property;
                }
              });
              setUserPropertiesByMandateId(_userPropertiesByMandateId);
            }
            return {
              ...propertyState,
              selected: propertyState.id === cardId ? !propertyState.selected : false,
            };
          });

          return newState;
        });
      case (cardType = "housingOrRoomRenting"):
        setHousingOrRoomRenting((prevState) => {
          const newState = prevState.map((housingOrRoomRenting) => {
            if (housingOrRoomRenting.id === cardId) {
              const _userPropertiesByMandateId = userPropertiesByMandateId.map((property) => {
                if (property.property_id === userPropertiesByMandateId[0].property_id) {
                  return { ...property, housing_or_room_renting: housingOrRoomRenting.name };
                } else {
                  return property;
                }
              });
              setUserPropertiesByMandateId(_userPropertiesByMandateId);
            }
            return {
              ...housingOrRoomRenting,
              selected: housingOrRoomRenting.id === cardId ? !housingOrRoomRenting.selected : false,
            };
          });

          return newState;
        });
      case (cardType = "tenantSearch"):
        setTenantSearch((prevState) => {
          const newState = prevState.map((tenantSearch) => {
            if (tenantSearch.id === cardId) {
              const _userPropertiesByMandateId = userPropertiesByMandateId.map((property) => {
                if (property.property_id === userPropertiesByMandateId[0].property_id) {
                  return { ...property, tenant_search: tenantSearch.name };
                } else {
                  return property;
                }
              });
              setUserPropertiesByMandateId(_userPropertiesByMandateId);
            }
            return {
              ...tenantSearch,
              selected: tenantSearch.id === cardId ? !tenantSearch.selected : false,
            };
          });

          return newState;
        });
      case (cardType = "homesManagers"):
        setHomesManagers((prevState) => {
          const newState = prevState.map((homeManager) => {
            if (homeManager.id === cardId && mandate) {
              let _housing_managers = mandate.housings_managers;
              if (mandate.housings_managers !== null && homeManager.selected) {
                _housing_managers = mandate.housings_managers.filter((manager) => manager !== homeManager.name);
              } else if (mandate.housings_managers !== null && !homeManager.selected) {
                _housing_managers = Array.from(new Set([...mandate.housings_managers, homeManager.name]));
              } else {
                _housing_managers = [homeManager.name];
              }
              console.log("_housing_managers", _housing_managers);
              setMandate({
                ...mandate,
                housings_managers: _housing_managers,
              });
            }
            return {
              ...homeManager,
              selected: homeManager.id === cardId ? !homeManager.selected : homeManager.selected,
            };
          });

          return newState;
        });
      case (cardType = "housingsEntirelyOrPartiallyRented"):
        setHousingsEntirelyOrPartiallyRented((prevState) => {
          const newState = prevState.map((item) => {
            if (item.id === cardId && mandate) {
              setMandate({
                ...mandate,
                entirely_or_partially_rented: item.name,
              });
            }
            return {
              ...item,
              selected: item.id === cardId ? !item.selected : false,
            };
          });

          return newState;
        });
    }
  }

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

  async function updateUserProfile() {
    try {
      if (!session?.user) return;

      await updateUserProfileByUserId({
        userId: session?.user?.id,
        updateParams: {
          ...userProfile,
          last_onboarding_page: OnboardingRoutes.PROJECT,
        },
      });

      // alert("Profile updated!");
    } catch (error) {
      console.error(error);
      // alert("Error updating the data!");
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

  async function handleSubmit() {
    if (!session?.user || !mandate) return;

    const numOfHousingsToCreate = mandate?.num_of_housings - userPropertiesByMandateId.length;
    // console.log("mandate.num_of_housings: ", mandate?.num_of_housings);
    createUserProperties(numOfHousingsToCreate);

    try {
      updateUserProfile();
      updateUserMandate();
      updateUserProperties();
      toast.success("Vos informations ont bien été mises à jour");

      router.push(OnboardingRoutes.PROJECT);
    } catch (error) {
      console.error(error);
      toast.error(
        `Une erreur est survenue lors de la mise à jour de vos informations. Veuillez réessayer ou contacter nos équipes: +33 1 84 60 06 06.`
      );
    }
  }

  return (
    <div className="flex flex-col">
      <div className="pb-20 2xl:border-l mt-16 2xl:mt-0 2xl:ml-[200px]">
        <div className="flex flex-col gap-5 md:gap-10 p-5 2xl:p-0 2xl:pl-7 2xl:pt-5 2xl:pb-10 2xl:min-h-screen">
          <p className="text-2xl 2xl:text-4xl text-greenDK">Confirmation de vos informations</p>

          <div className="flex flex-col gap-5 md:gap-10">
            <div className="space-y-3">
              <p className="font-semibold sm:leading-none">Prénom</p>
              <input
                className="border border-grayDK px-4 py-2 rounded-full w-full"
                name="first_name"
                onChange={handleChangeUserProfile}
                value={userProfile?.first_name || ""}
              />
            </div>
            <div className="space-y-3">
              <p className="font-semibold sm:leading-none">Nom</p>
              <input
                className="border border-grayDK px-4 py-2 rounded-full w-full"
                name="last_name"
                onChange={handleChangeUserProfile}
                value={userProfile?.last_name || ""}
              />
            </div>
            <div className="space-y-3">
              <p className="font-semibold sm:leading-none">Numéro de téléphone</p>
              <input
                type="tel"
                name="phone_number"
                onChange={handleChangeUserProfile}
                value={userProfile?.phone_number || ""}
                className="border border-grayDK px-4 py-2 rounded-full w-full"
              />
            </div>
            <div className="space-y-3">
              <p className="font-semibold sm:leading-none">Adresse email</p>
              <input
                className="border border-grayDK px-4 py-2 rounded-full w-full"
                name="email"
                onChange={handleChangeUserProfile}
                value={userProfile?.email || ""}
              />
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <input
                id="receive_newsletter"
                name="receive_newsletter"
                type="checkbox"
                checked={userProfile?.receive_newsletter || false}
                onChange={() => {
                  if (userProfile) {
                    setUserProfile({ ...userProfile, receive_newsletter: !userProfile.receive_newsletter });
                  }
                }}
                className="p-3 text-greenDK border-2 border-greenDK outline-none cursor-pointer"
              />
              <label htmlFor="receive_newsletter" className="cursor-pointer">
                Je souhaite recevoir des mails d'informations liées à l’actualité immobilière de la part de DreamKeys.
              </label>
            </div>
          </div>

          <div className="z-40 fixed bottom-0 left-0 lg:left-60 2xl:left-[473px] bg-white border-t w-full h-20  flex items-center pl-5 gap-5">
            <Link href={OnboardingRoutes.YOUR_PROPERTY} className="px-4 py-2 border border-grayDK text-grayDK rounded-full">
              Retour
            </Link>
            <button onClick={handleSubmit} className="px-4 py-2 bg-greenDK text-white rounded-full">
              Valider les informations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
