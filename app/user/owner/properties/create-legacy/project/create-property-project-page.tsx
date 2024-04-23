'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import {
  CheckIcon,
  MinusCircleIcon,
  PencilSquareIcon,
  PlusCircleIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';

import { Profile } from '@/lib/ProfileUtils';
import { SelectableCard } from '@/components/ui/custom/selectable-card-legacy';
import {
  propertyStatesData,
  tenantSearchData,
  housingOrRoomRentingData,
  housingsEntirelyOrPartiallyRentedData,
  homesManagersData,
  housingAvailabilityData,
} from '@/lib/onboarding/owner/owner-onboarding-const';
import { updateUserProfileByUserId } from '@/services/client/profile-service';
import {
  Properties,
  createProperties,
  deleteProperties,
  updateProperties,
} from '@/services/client/properties-service';
import { updateMandate } from '@/services/client/mandates-legacy-service';
import { INITIAL_CREATE_PROPERTY_FORM_VALUE } from '@/components/views/properties/create-property-form';
import { CreatePropertyRoutes } from '../create-property-layout';
import Link from 'next/link';
import { TenantSearch } from '@/types/database/owner-onboarding/TenantSearch';
import { PropertyStates } from '@/types/database/owner-onboarding/property-states';
import { SpecialNeeds } from '@/types/database/owner-onboarding/special-needs';
import { Toggler } from '@/components/ui/custom/toggler';
import { HearAboutDreamkeys } from '@/types/database/owner-onboarding/hear-about-dreamkeys';
import { set } from 'date-fns';

export function CreatePropertyProjectPage({
  session,
  profile,
  lastProfileMandate,
  properties,
}) {
  const router = useRouter();
  const pathname = usePathname();

  const [userProfile, setUserProfile] = useState<Profile | null>(profile);
  const [mandate, setMandate] = useState(lastProfileMandate);
  const [userPropertiesByMandateId, setUserPropertiesByMandateId] =
    useState<Properties['Row'][]>(properties);
  const [createPropertyForm, setCreatePropertyForm] = useState<
    Properties['Insert']
  >({
    ...INITIAL_CREATE_PROPERTY_FORM_VALUE,
  });

  // Applicant selectable cards data
  const [propertyStates, setPropertyStates] = useState(propertyStatesData);
  const [housingOrRoomRenting, setHousingOrRoomRenting] = useState(
    housingOrRoomRentingData,
  );
  const [
    housingsEntirelyOrPartiallyRented,
    setHousingsEntirelyOrPartiallyRented,
  ] = useState(housingsEntirelyOrPartiallyRentedData);
  const [tenantSearch, setTenantSearch] = useState(tenantSearchData);
  const [homesManagers, setHomesManagers] = useState(homesManagersData);
  const [housingAvailability, setHousingAvailability] = useState(
    housingAvailabilityData,
  );

  const [displayPropertiesForms, setDisplayPropertiesForms] = useState<{}>({});

  useEffect(() => {
    setHomesManagers((prevState) =>
      prevState.map((homesManager) => ({
        ...homesManager,
        selected: mandate?.housings_managers?.includes(homesManager.name)
          ? true
          : false,
      })),
    );
    setHousingsEntirelyOrPartiallyRented((prevState) =>
      prevState.map((item) => ({
        ...item,
        selected: item.name === mandate?.entirely_or_partially_rented,
      })),
    );
    setHousingAvailability((prevState) =>
      prevState.map((item) => ({
        ...item,
        selected: item.name === mandate?.housings_availabilities,
      })),
    );
  }, [mandate]);

  useEffect(() => {
    setPropertyStates((prevState) =>
      prevState.map((propertyState) => ({
        ...propertyState,
        selected:
          propertyState.name === userPropertiesByMandateId[0]?.furnished,
      })),
    );

    setHousingOrRoomRenting((prevState) =>
      prevState.map((housingOrRoomRenting) => ({
        ...housingOrRoomRenting,
        selected:
          housingOrRoomRenting.name ===
          userPropertiesByMandateId[0]?.housing_or_room_renting,
      })),
    );

    setTenantSearch((prevState) =>
      prevState.map((tenantSearch) => ({
        ...tenantSearch,
        selected:
          tenantSearch.name === userPropertiesByMandateId[0]?.tenant_search,
      })),
    );
  }, [userPropertiesByMandateId]);

  // useEffect(() => {
  //   console.log("housing availability: ", mandate?.housings_availabilities);
  // }, [mandate]);

  function handleOnSelectableCardClick(cardType, cardId) {
    switch (cardType) {
      case (cardType = 'propertyStates'):
        setPropertyStates((prevState) => {
          const newState = prevState.map((propertyState) => {
            if (propertyState.id === cardId) {
              const _updatePropertiesByMandateId =
                userPropertiesByMandateId.map((property) => {
                  if (
                    property.property_id ===
                    userPropertiesByMandateId[0].property_id
                  ) {
                    return { ...property, furnished: propertyState.name };
                  } else {
                    return property;
                  }
                });
              setUserPropertiesByMandateId(_updatePropertiesByMandateId);
            }
            return {
              ...propertyState,
              selected:
                propertyState.id === cardId ? !propertyState.selected : false,
            };
          });

          return newState;
        });
      case (cardType = 'housingOrRoomRenting'):
        setHousingOrRoomRenting((prevState) => {
          const newState = prevState.map((housingOrRoomRenting) => {
            if (housingOrRoomRenting.id === cardId) {
              const _updatePropertiesByMandateId =
                userPropertiesByMandateId.map((property) => {
                  if (
                    property.property_id ===
                    userPropertiesByMandateId[0].property_id
                  ) {
                    return {
                      ...property,
                      housing_or_room_renting: housingOrRoomRenting.name,
                    };
                  } else {
                    return property;
                  }
                });
              setUserPropertiesByMandateId(_updatePropertiesByMandateId);
            }
            return {
              ...housingOrRoomRenting,
              selected:
                housingOrRoomRenting.id === cardId
                  ? !housingOrRoomRenting.selected
                  : false,
            };
          });

          return newState;
        });
      case (cardType = 'tenantSearch'):
        setTenantSearch((prevState) => {
          const newState = prevState.map((tenantSearch) => {
            if (tenantSearch.id === cardId) {
              const _updatePropertiesByMandateId =
                userPropertiesByMandateId.map((property) => {
                  if (
                    property.property_id ===
                    userPropertiesByMandateId[0].property_id
                  ) {
                    return { ...property, tenant_search: tenantSearch.name };
                  } else {
                    return property;
                  }
                });
              setUserPropertiesByMandateId(_updatePropertiesByMandateId);
            }
            return {
              ...tenantSearch,
              selected:
                tenantSearch.id === cardId ? !tenantSearch.selected : false,
            };
          });

          return newState;
        });
      case (cardType = 'homesManagers'):
        setHomesManagers((prevState) => {
          const newState = prevState.map((homeManager) => {
            if (homeManager.id === cardId && mandate) {
              let _housing_managers = mandate.housings_managers;
              if (mandate.housings_managers !== null && homeManager.selected) {
                _housing_managers = mandate.housings_managers.filter(
                  (manager) => manager !== homeManager.name,
                );
              } else if (
                mandate.housings_managers !== null &&
                !homeManager.selected
              ) {
                _housing_managers = Array.from(
                  new Set([...mandate.housings_managers, homeManager.name]),
                );
              } else {
                _housing_managers = [homeManager.name];
              }
              console.log('_housing_managers', _housing_managers);
              setMandate({
                ...mandate,
                housings_managers: _housing_managers,
              });
            }
            return {
              ...homeManager,
              selected:
                homeManager.id === cardId
                  ? !homeManager.selected
                  : homeManager.selected,
            };
          });

          return newState;
        });
      case (cardType = 'housingAvailability'):
        setHousingAvailability((prevState) => {
          const newState = prevState.map((housingAvailability) => {
            if (housingAvailability.id === cardId) {
              const _updatePropertiesByMandateId =
                userPropertiesByMandateId.map((property) => {
                  if (
                    property.property_id ===
                    userPropertiesByMandateId[0].property_id
                  ) {
                    return {
                      ...property,
                      availability: housingAvailability.name,
                    };
                  } else {
                    return property;
                  }
                });
              setUserPropertiesByMandateId(_updatePropertiesByMandateId);

              // if (mandate?.multiple_housings) {
              setMandate({
                ...mandate,
                housings_availabilities: housingAvailability.name,
              });
            }
            // }

            return {
              ...housingAvailability,
              selected:
                housingAvailability.id === cardId
                  ? !housingAvailability.selected
                  : false,
            };
          });

          return newState;
        });
      case (cardType = 'housingsEntirelyOrPartiallyRented'):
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
    const _userPropertiesByMandateId = userPropertiesByMandateId.map(
      (property) => {
        if (property.property_id === propertyId) {
          return { ...property, [e.target.name]: e.target.value };
        } else {
          return property;
        }
      },
    );

    // console.log("_userPropertiesByMandateId: ", _userPropertiesByMandateId);

    setUserPropertiesByMandateId(_userPropertiesByMandateId);
  }

  function handleChangePropertyNumberOfRooms(propertyId, value) {
    const _userPropertiesByMandateId = userPropertiesByMandateId.map(
      (property) => {
        if (property.property_id === propertyId) {
          console.log('property: ', property);
          return { ...property, number_of_rooms: value };
        } else {
          return property;
        }
      },
    );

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

  async function updateUserProfile() {
    try {
      if (!session?.user) return;

      await updateUserProfileByUserId({
        userId: session?.user?.id,
        updateParams: {
          ...userProfile,
          current_create_property_page: CreatePropertyRoutes.QUOTE,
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
          total_rent: userPropertiesByMandateId.reduce(
            (acc, property) => acc + Number(property.rent),
            0,
          ),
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
          properties: [
            { ...createPropertyForm, mandate_id: userProfile?.last_mandate_id },
          ],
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
    alert('Êtes-vous sûr de vouloir supprimer ce bien ?');

    try {
      await deleteProperties({ propertyId: propertyId });
      toast.success('Le bien a été supprimé avec succès');

      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error('Une erreur est survenue lors de la suppression du bien');
    }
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
      updateUserProfile();
      updateUserMandate();
      updateUserProperties();
      toast.success('Vos informations ont bien été mises à jour');

      router.push(CreatePropertyRoutes.QUOTE);
    } catch (error) {
      console.error(error);
      toast.error(
        `Une erreur est survenue lors de la mise à jour de vos informations. Veuillez réessayer ou contacter nos équipes: +33 1 84 60 06 06.`,
      );
    }
  }

  function numberOfRoomsConverter(numberOfRooms) {
    if (numberOfRooms === 1) {
      return 'T1';
    } else if (numberOfRooms === 2) {
      return 'T2';
    } else if (numberOfRooms === 3) {
      return 'T3';
    } else if (numberOfRooms === 4) {
      return 'T4';
    } else if (numberOfRooms >= 5) {
      return 'T5';
    }
  }

  function displayTenantSearchBadge(tenantSearch) {
    if (tenantSearch === TenantSearch.RESEARCHED) {
      return (
        <span className={`bg-greenDK/[0.2] text-greenDK px-2 py-1 text-sm`}>
          Besoin d'un locataire
        </span>
      );
    } else if (tenantSearch === TenantSearch.NOT_RESEARCHED) {
      return (
        <span className={`bg-grayDK/[0.5] px-2 py-1 text-sm text-black/[0.3]`}>
          Pas besoin d'un locataire
        </span>
      );
    }
  }

  function displayPropertyCardDetails(property) {
    if (property.address.trim() === '') {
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

  function displaySolutionsToSpecialNeeds() {
    if (mandate?.special_needs_due_to_situation === SpecialNeeds.EXPATRIATE) {
      return <ExpatriateSolution />;
    } else if (
      mandate?.special_needs_due_to_situation ===
      SpecialNeeds.RENT_MY_CURRENT_HOUSING
    ) {
      return <RentCurrentHousingSolution />;
    } else if (mandate?.special_needs_due_to_situation === SpecialNeeds.OLD) {
      return <OldSolution />;
    } else if (
      mandate?.special_needs_due_to_situation === SpecialNeeds.NEW_OR_PINEL
    ) {
      return <NewOrPinelSolution />;
    }
  }

  return (
    <div className="flex flex-col">
      <div className="mt-16 pb-20 2xl:ml-[200px] 2xl:mt-0 2xl:border-l">
        <div className="flex flex-col gap-5 p-5 md:gap-10 2xl:min-h-screen 2xl:p-0 2xl:pb-10 2xl:pl-7 2xl:pt-5">
          {mandate?.multiple_housings && (
            <>
              <div className="flex flex-col gap-3">
                <p className="text-greenDK text-2xl 2xl:text-4xl">
                  Décrivez-nous les logements
                </p>
                <p className="text-xl">
                  Veuillez compléter les informations essentielles sur les
                  différents logements.
                </p>
              </div>

              <div className="space-y-5">
                {userPropertiesByMandateId.map((property, index) => (
                  <div className="shadow-shadowDK rounded-[8px] p-5">
                    <div
                      className="flex items-center justify-between text-lg"
                      key={`housing-${property.property_id}`}
                    >
                      <p className="text-greenDK">N°{index + 1}</p>
                      {/* {!displayPropertiesForms[property.property_id] && <p className="text-lg">À compléter</p>} */}

                      {!displayPropertiesForms[property.property_id] &&
                        displayPropertyCardDetails(property)}

                      <div className="flex items-center gap-2">
                        {!displayPropertiesForms[property.property_id] && (
                          <PencilSquareIcon
                            className="text-grayDK h-8 w-8 cursor-pointer"
                            onClick={() =>
                              setDisplayPropertiesForms({
                                ...displayPropertiesForms,
                                [property.property_id]:
                                  !displayPropertiesForms[property.property_id],
                              })
                            }
                          />
                        )}
                        <TrashIcon
                          className="text-grayDK h-8 w-8 cursor-pointer"
                          onClick={() =>
                            handleDeleteProperty(property.property_id)
                          }
                        />
                      </div>
                    </div>
                    {displayPropertiesForms[property.property_id] && (
                      <>
                        <div className="flex flex-col gap-5 py-5">
                          <div className="space-y-3">
                            <p className="font-semibold sm:leading-none">
                              Adresse du logement
                            </p>

                            <div className="space-y-2">
                              <input
                                type="text"
                                name="address"
                                placeholder="Adresse du logement"
                                onChange={(e) =>
                                  handleChangePropertiesByMandateId(
                                    e,
                                    property.property_id,
                                  )
                                }
                                value={property.address}
                                className="border-grayDK w-full rounded-full border px-4 py-2"
                              />
                            </div>
                          </div>
                          <div className="space-y-3">
                            <p className="font-semibold sm:leading-none">
                              Nombre de pièces
                            </p>

                            <div className="flex items-center gap-2">
                              {[...Array(5)].map((_, index) => (
                                <button
                                  onClick={() =>
                                    handleChangePropertyNumberOfRooms(
                                      property.property_id,
                                      index + 1,
                                    )
                                  }
                                  className={`border-grayDK hover:border-greenDK hover:text-greenDK flex items-center rounded-full border border-dashed px-4 py-2 transition duration-300 ease-in-out hover:bg-[#f0faf8] ${
                                    Number(property.number_of_rooms) ===
                                    index + 1
                                      ? 'border-greenDK text-greenDK bg-[#f0faf8]'
                                      : ''
                                  }`}
                                >
                                  {index + 1 === 1 ? (
                                    <span>Studio</span>
                                  ) : (
                                    (index + 1 === 5 && <span>5+</span>) ||
                                    index + 1
                                  )}
                                </button>
                              ))}
                            </div>
                          </div>
                          <div className="space-y-3">
                            <p className="font-semibold sm:leading-none">
                              Surface
                            </p>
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
                                  const _userPropertiesByMandateId =
                                    userPropertiesByMandateId.map(
                                      (updateProperty) => {
                                        if (
                                          updateProperty.property_id ===
                                          property.property_id
                                        ) {
                                          return {
                                            ...updateProperty,
                                            surface: Number(e.target.value),
                                          };
                                        } else {
                                          return updateProperty;
                                        }
                                      },
                                    );
                                  setUserPropertiesByMandateId(
                                    _userPropertiesByMandateId,
                                  );
                                }}
                                className={`text-md border-greenDK w-52 rounded-l-full border-l`}
                              />

                              <p className="text-md border-greenDK flex items-center rounded-r-full border border-l-0 pl-3 pr-4">
                                m²
                              </p>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <p className="font-semibold sm:leading-none">
                              Meublé?
                            </p>

                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => {
                                  const _userPropertiesByMandateId =
                                    userPropertiesByMandateId.map(
                                      (updateProperty) => {
                                        if (
                                          updateProperty.property_id ===
                                          property.property_id
                                        ) {
                                          return {
                                            ...updateProperty,
                                            furnished: PropertyStates.FURNISHED,
                                          };
                                        } else {
                                          return updateProperty;
                                        }
                                      },
                                    );
                                  setUserPropertiesByMandateId(
                                    _userPropertiesByMandateId,
                                  );
                                }}
                                className={`border-grayDK hover:border-greenDK hover:text-greenDK flex items-center rounded-full border border-dashed px-4 py-2 transition duration-300 ease-in-out hover:bg-[#f0faf8] ${
                                  property.furnished ===
                                  PropertyStates.FURNISHED
                                    ? 'border-greenDK text-greenDK bg-[#f0faf8]'
                                    : ''
                                }`}
                              >
                                Oui
                              </button>
                              <button
                                onClick={() => {
                                  const _userPropertiesByMandateId =
                                    userPropertiesByMandateId.map(
                                      (updateProperty) => {
                                        if (
                                          updateProperty.property_id ===
                                          property.property_id
                                        ) {
                                          return {
                                            ...updateProperty,
                                            furnished:
                                              PropertyStates.NOT_FURNISHED,
                                          };
                                        } else {
                                          return updateProperty;
                                        }
                                      },
                                    );
                                  setUserPropertiesByMandateId(
                                    _userPropertiesByMandateId,
                                  );
                                }}
                                className={`border-grayDK hover:border-greenDK hover:text-greenDK flex items-center rounded-full border border-dashed px-4 py-2 transition duration-300 ease-in-out hover:bg-[#f0faf8] ${
                                  property.furnished ===
                                  PropertyStates.NOT_FURNISHED
                                    ? 'border-greenDK text-greenDK bg-[#f0faf8]'
                                    : ''
                                }`}
                              >
                                Non
                              </button>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <p className="font-semibold sm:leading-none">
                              Loyer charges comprises
                            </p>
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
                                  const _userPropertiesByMandateId =
                                    userPropertiesByMandateId.map(
                                      (updateProperty) => {
                                        if (
                                          updateProperty.property_id ===
                                          property.property_id
                                        ) {
                                          return {
                                            ...updateProperty,
                                            rent: Number(e.target.value),
                                          };
                                        } else {
                                          return updateProperty;
                                        }
                                      },
                                    );
                                  setUserPropertiesByMandateId(
                                    _userPropertiesByMandateId,
                                  );

                                  calculateTotalRent();
                                }}
                                className={`text-md border-greenDK w-52 rounded-l-full border-l`}
                              />

                              <p className="text-md border-greenDK flex items-center rounded-r-full border border-l-0 pl-3 pr-4">
                                {' '}
                                €{' '}
                              </p>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <p className="font-semibold sm:leading-none">
                              Besoin d'un locataire ?
                            </p>

                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => {
                                  const _userPropertiesByMandateId =
                                    userPropertiesByMandateId.map(
                                      (updateProperty) => {
                                        if (
                                          updateProperty.property_id ===
                                          property.property_id
                                        ) {
                                          return {
                                            ...updateProperty,
                                            tenant_search:
                                              TenantSearch.RESEARCHED,
                                          };
                                        } else {
                                          return updateProperty;
                                        }
                                      },
                                    );
                                  setUserPropertiesByMandateId(
                                    _userPropertiesByMandateId,
                                  );
                                }}
                                className={`border-grayDK hover:border-greenDK hover:text-greenDK flex items-center rounded-full border border-dashed px-4 py-2 transition duration-300 ease-in-out hover:bg-[#f0faf8] ${
                                  property.tenant_search ===
                                  TenantSearch.RESEARCHED
                                    ? 'border-greenDK text-greenDK bg-[#f0faf8]'
                                    : ''
                                }`}
                              >
                                Oui
                              </button>
                              <button
                                onClick={() => {
                                  const _userPropertiesByMandateId =
                                    userPropertiesByMandateId.map(
                                      (updateProperty) => {
                                        if (
                                          updateProperty.property_id ===
                                          property.property_id
                                        ) {
                                          return {
                                            ...updateProperty,
                                            tenant_search:
                                              TenantSearch.NOT_RESEARCHED,
                                          };
                                        } else {
                                          return updateProperty;
                                        }
                                      },
                                    );
                                  setUserPropertiesByMandateId(
                                    _userPropertiesByMandateId,
                                  );
                                }}
                                className={`border-grayDK hover:border-greenDK hover:text-greenDK flex items-center rounded-full border border-dashed px-4 py-2 transition duration-300 ease-in-out hover:bg-[#f0faf8] ${
                                  property.tenant_search ===
                                  TenantSearch.NOT_RESEARCHED
                                    ? 'border-greenDK text-greenDK bg-[#f0faf8]'
                                    : ''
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
                              [property.property_id]:
                                !displayPropertiesForms[property.property_id],
                            });
                          }}
                          className="border-greenDK text-greenDK hover:bg-greenDK rounded-full border px-4 py-2 hover:text-white"
                        >
                          Enregistrer le logement
                        </button>
                      </>
                    )}
                  </div>
                ))}
              </div>

              <button
                className="flex items-center space-x-1"
                onClick={() => createUserProperties(1)}
              >
                <PlusCircleIcon
                  className="text-greenDK h-10 w-10"
                  aria-hidden="true"
                />
                <p className="">Ajouter un logement</p>
              </button>
            </>
          )}
          <div className="flex flex-col gap-3">
            <p className="text-greenDK text-2xl 2xl:text-4xl">
              Parlez-nous de votre projet locatif
            </p>
            <p className="text-xl">
              Ces informations permettront à votre conseiller de mieux vous
              accompagner.
            </p>
          </div>

          <div className="space-y-5">
            {mandate?.multiple_housings ? (
              <p className="font-semibold sm:leading-none">
                À partir de quand vos logements sont-ils disponibles ?
              </p>
            ) : (
              <p className="font-semibold sm:leading-none">
                À partir de quand votre logement est-il disponible ?
              </p>
            )}
            <div className="grid gap-5 sm:grid-cols-3 sm:gap-10">
              {housingAvailability.map((item) => (
                <SelectableCard
                  key={item.id}
                  handleOnCardClick={() =>
                    handleOnSelectableCardClick('housingAvailability', item.id)
                  }
                  name={item.name}
                  selected={item.selected}
                  SVGWidth={item.SVGWidth}
                  useTailwind={item.useTailwind}
                >
                  {item.selected ? item.selectedSVG : item.SVG}
                </SelectableCard>
              ))}
            </div>
          </div>
          <div className="space-y-5">
            <label
              htmlFor="special-needs-due-to-situation-select"
              className="font-semibold"
            >
              Avez-vous des besoins particuliers dûs à votre situation ?
            </label>
            <select
              name="special_needs_due_to_situation"
              id="special-needs-due-to-situation-select"
              className="border-grayDK w-full cursor-pointer rounded-full border"
              onChange={handleChangeMandate}
              value={mandate?.special_needs_due_to_situation}
            >
              <option value="">--Choisir une option--</option>
              <option value={SpecialNeeds.EXPATRIATE}>
                {SpecialNeeds.EXPATRIATE}
              </option>
              <option value={SpecialNeeds.RENT_MY_CURRENT_HOUSING}>
                {SpecialNeeds.RENT_MY_CURRENT_HOUSING}
              </option>
              <option value={SpecialNeeds.OLD}>{SpecialNeeds.OLD}</option>
              <option value={SpecialNeeds.NEW_OR_PINEL}>
                {SpecialNeeds.NEW_OR_PINEL}
              </option>
              <option value={SpecialNeeds.NOTHING}>
                {SpecialNeeds.NOTHING}
              </option>
            </select>
            {displaySolutionsToSpecialNeeds()}
          </div>
          <div className="space-y-5">
            <p className="font-semibold sm:leading-none">
              Pour votre location / gestion, quel facteur est déterminant pour
              vous ?
            </p>
            <div className="">
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  name="most_important_factor"
                  id="save_time"
                  className="checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK cursor-pointer"
                  value="La rapidité (vitesse pour trouver un locataire)"
                  onChange={handleChangeMandate}
                  checked={
                    mandate?.most_important_factor ===
                    'La rapidité (vitesse pour trouver un locataire)'
                  }
                />
                <label htmlFor="save_time" className="cursor-pointer">
                  La rapidité (vitesse pour trouver un locataire)
                </label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  name="most_important_factor"
                  id="rent"
                  className="checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK cursor-pointer"
                  value="Le prix (tarifs attractifs)"
                  onChange={handleChangeMandate}
                  checked={
                    mandate?.most_important_factor ===
                    'Le prix (tarifs attractifs)'
                  }
                />
                <label htmlFor="rent" className="cursor-pointer">
                  Le prix (tarifs attractifs)
                </label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  name="most_important_factor"
                  id="security"
                  className="checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK cursor-pointer"
                  value="La sécurité (solvabilité du locataire, assurance GLI, ...)"
                  onChange={handleChangeMandate}
                  checked={
                    mandate?.most_important_factor ===
                    'La sécurité (solvabilité du locataire, assurance GLI, ...)'
                  }
                />
                <label htmlFor="security" className="cursor-pointer">
                  La sécurité (solvabilité du locataire, assurance GLI, ...)
                </label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  name="most_important_factor"
                  id="advice"
                  className="checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK cursor-pointer"
                  value="Le conseil / l'expertise (loyer, encadrement, Pinel, échanges avec un conseiller)"
                  onChange={handleChangeMandate}
                  checked={
                    mandate?.most_important_factor ===
                    "Le conseil / l'expertise (loyer, encadrement, Pinel, échanges avec un conseiller)"
                  }
                />
                <label htmlFor="advice" className="cursor-pointer">
                  Le conseil / l'expertise (loyer, encadrement, Pinel, échanges
                  avec un conseiller)
                </label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  name="most_important_factor"
                  id="tranquility"
                  className="checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK cursor-pointer"
                  value="La tranquillité (déléguer à 100%)"
                  onChange={handleChangeMandate}
                  checked={
                    mandate?.most_important_factor ===
                    'La tranquillité (déléguer à 100%)'
                  }
                />
                <label htmlFor="tranquility" className="cursor-pointer">
                  La tranquillité (déléguer à 100%)
                </label>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  name="most_important_factor"
                  id="reactivity"
                  className="checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK cursor-pointer"
                  value="La réactivité (résolution rapide des incidents dans votre bien)"
                  onChange={handleChangeMandate}
                  checked={
                    mandate?.most_important_factor ===
                    'La réactivité (résolution rapide des incidents dans votre bien)'
                  }
                />
                <label htmlFor="reactivity" className="cursor-pointer">
                  La réactivité (résolution rapide des incidents dans votre
                  bien)
                </label>
              </div>
            </div>
          </div>
          <div className="space-y-5">
            <p className="font-semibold sm:leading-none">
              Souhaitez-vous donner des informations supplémentaires sur votre
              projet ?
            </p>
            <textarea
              className="border-grayDK w-full rounded-[8px] border px-4 py-2"
              placeholder="Exemple: le logement est encore en travaux pour le moment. Vous pouvez le louer à partir du 1er octobre. Etc."
              rows={3}
              name="housings_infos"
              onChange={handleChangeMandate}
              value={mandate?.housings_infos}
            />
          </div>
          <div className="flex flex-col gap-5">
            <label
              htmlFor="hear-about-dreamkeys-select"
              className="font-semibold"
            >
              Comment avez-vous connu DreamKeys ?
            </label>
            <select
              name="hear_about_dreamkeys"
              id="hear-about-dreamkeys-select"
              className="border-grayDK w-full cursor-pointer rounded-full border"
              onChange={(e) =>
                setUserProfile({
                  ...userProfile,
                  hear_about_dreamkeys: e.target.value,
                })
              }
              value={userProfile?.hear_about_dreamkeys || ''}
            >
              <option value="">--Choisir une option--</option>
              <option value={HearAboutDreamkeys.SEARCH_ENGINES}>
                {HearAboutDreamkeys.SEARCH_ENGINES}
              </option>
              <option value={HearAboutDreamkeys.SOCIAL_NETWORKS}>
                {HearAboutDreamkeys.SOCIAL_NETWORKS}
              </option>
              <option value={HearAboutDreamkeys.PRESS}>
                {HearAboutDreamkeys.PRESS}
              </option>
              <option value={HearAboutDreamkeys.PARTNERS}>
                {HearAboutDreamkeys.PARTNERS}
              </option>
              <option value={HearAboutDreamkeys.RELATIVE}>
                {HearAboutDreamkeys.RELATIVE}
              </option>
              <option value={HearAboutDreamkeys.OTHER}>
                {HearAboutDreamkeys.OTHER}
              </option>
            </select>
            {userProfile?.hear_about_dreamkeys === HearAboutDreamkeys.OTHER && (
              <textarea
                className="border-grayDK w-full rounded-[8px] border px-4 py-2"
                placeholder="Précisez ici de quelle façon vous avez connu DreamKeys."
                rows={3}
                onChange={(e) =>
                  setUserProfile({
                    ...userProfile,
                    hear_about_dreamkeys_other: e.target.value,
                  })
                }
                value={userProfile?.hear_about_dreamkeys_other || ''}
              />
            )}
          </div>
          <div className="space-y-5">
            <p className="font-semibold sm:leading-none">
              Avez-vous un code promotionnel ?
            </p>
            <div className="flex items-center gap-5">
              {mandate && (
                <Toggler
                  enabled={mandate?.promotionnal_code}
                  setEnabled={() =>
                    setMandate({
                      ...mandate,
                      promotionnal_code: !mandate.promotionnal_code,
                    })
                  }
                />
              )}
              {mandate?.promotionnal_code && (
                <input
                  type="text"
                  name="the_promotionnal_code"
                  placeholder="Code promotionnel"
                  onChange={handleChangeMandate}
                  value={mandate?.the_promotionnal_code}
                  className="border-grayDK rounded-full border px-4 py-2"
                />
              )}
            </div>
            {/* {userProfile?.promotionnal_code && <p>La réduction sera visible sur vos prochaines factures.</p>} */}
          </div>

          <div className="fixed bottom-0 left-0 z-40 flex h-20 w-full items-center gap-5 border-t  bg-white pl-5 lg:left-60 2xl:left-[473px]">
            <Link
              href={CreatePropertyRoutes.YOUR_PROPERTY}
              className="border-grayDK text-grayDK rounded-full border px-4 py-2"
            >
              Retour
            </Link>
            <button
              onClick={handleSubmit}
              className="bg-greenDK rounded-full px-4 py-2 text-white"
            >
              Valider les informations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ExpatriateSolution() {
  return (
    <div>
      <p className="font-semibold">DreamKeys s'adapte à vos besoins:</p>
      <div className="flex items-center gap-2">
        <CheckIcon className="text-greenDK h-5 w-5" />
        <p>Communication facilitée par mail et WhatsApp</p>
      </div>
      <div className="flex items-center gap-2">
        <CheckIcon className="text-greenDK h-5 w-5" />
        <p>Interface dédiée pour un suivi complet en horaires décalés</p>
      </div>
    </div>
  );
}
function RentCurrentHousingSolution() {
  return (
    <div>
      <p className="font-semibold">DreamKeys s'adapte à vos besoins:</p>
      <div className="flex items-center gap-2">
        <CheckIcon className="text-greenDK h-5 w-5" />
        <p>Évitez d’être dérangé.e pendant votre déménagement</p>
      </div>
      <div className="flex items-center gap-2">
        <CheckIcon className="text-greenDK h-5 w-5" />
        <p>
          Préservez votre bien sur le long terme avec un état des lieux précis
        </p>
      </div>
    </div>
  );
}
function OldSolution() {
  return (
    <div>
      <p className="font-semibold">DreamKeys s'adapte à vos besoins:</p>
      <div className="flex items-center gap-2">
        <CheckIcon className="text-greenDK h-5 w-5" />
        <p>Évitez la vacance locative grâce aux visites 360°</p>
      </div>
      <div className="flex items-center gap-2">
        <CheckIcon className="text-greenDK h-5 w-5" />
        <p>Des offres adaptées pour préserver votre rentabilité</p>
      </div>
      <div className="flex items-center gap-2">
        <CheckIcon className="text-greenDK h-5 w-5" />
        <p>
          Un espace en ligne pour télécharger un récapitulatif détaillé des
          encaissements / décaissements
        </p>
      </div>
    </div>
  );
}
function NewOrPinelSolution() {
  return (
    <div>
      <p className="font-semibold">DreamKeys s'adapte à vos besoins:</p>
      <div className="flex items-center gap-2">
        <CheckIcon className="text-greenDK h-5 w-5" />
        <p>Recherche de locataires dès la pré-livraison</p>
      </div>
      <div className="flex items-center gap-2">
        <CheckIcon className="text-greenDK h-5 w-5" />
        <p>
          Des experts formés aux plafonds de loyer et aux plafonds de ressources
          des locataires
        </p>
      </div>
    </div>
  );
}
