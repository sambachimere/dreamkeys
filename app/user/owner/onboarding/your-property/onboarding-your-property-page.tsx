'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { MinusCircleIcon, PlusCircleIcon } from '@heroicons/react/24/outline';

import { Profile } from '@/lib/ProfileUtils';
import { SelectableCard } from '@/components/ui/custom/selectable-card-legacy';
import {
  propertyStatesData,
  tenantSearchData,
  housingOrRoomRentingData,
  housingsEntirelyOrPartiallyRentedData,
  homesManagersData,
} from '@/lib/onboarding/owner/owner-onboarding-const';
import { TenantSearch } from '@/types/database/owner-onboarding/TenantSearch';
import { HousingOrRoomRenting } from '@/types/database/owner-onboarding/housing-or-room-renting';
import { Toggler } from '@/components/ui/custom/toggler';
import { PropertyStates } from '@/types/database/owner-onboarding/property-states';
import { updateUserProfileByUserId } from '@/services/client/profile-service';
import {
  Properties,
  updateProperties,
} from '@/services/client/properties-service';
import { updateMandate } from '@/services/client/mandates-legacy-service';
import { Lookup } from '@/types/lib/HERE/lookup';
import { GeoSearch } from '@/components/ui/custom/geo-search/geo-search';
import { OnboardingRoutes } from '../onboarding-layout';

export function OnboardingYourPropertyPage({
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

  // const [userPropertiesByMandateId, setuserPropertiesByMandateId] = useState<Properties["Row"][]>([]);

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

  function handleOnSelectableCardClick(cardType, cardId) {
    switch (cardType) {
      case (cardType = 'propertyStates'):
        setPropertyStates((prevState) => {
          const newState = prevState.map((propertyState) => {
            if (propertyState.id === cardId) {
              const _userPropertiesByMandateId = userPropertiesByMandateId.map(
                (property) => {
                  if (
                    property.property_id ===
                    userPropertiesByMandateId[0].property_id
                  ) {
                    return { ...property, furnished: propertyState.name };
                  } else {
                    return property;
                  }
                },
              );
              setUserPropertiesByMandateId(_userPropertiesByMandateId);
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
              const _userPropertiesByMandateId = userPropertiesByMandateId.map(
                (property) => {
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
                },
              );
              setUserPropertiesByMandateId(_userPropertiesByMandateId);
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
              const _userPropertiesByMandateId = userPropertiesByMandateId.map(
                (property) => {
                  if (
                    property.property_id ===
                    userPropertiesByMandateId[0].property_id
                  ) {
                    return { ...property, tenant_search: tenantSearch.name };
                  } else {
                    return property;
                  }
                },
              );
              setUserPropertiesByMandateId(_userPropertiesByMandateId);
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

  async function updateUserProfile() {
    try {
      if (!session?.user) return;

      await updateUserProfileByUserId({
        userId: session?.user?.id,
        updateParams: {
          ...userProfile,
          last_onboarding_page: OnboardingRoutes.CONTACT,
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

  function handleLookupResult(lookupResult: Lookup) {
    if (!lookupResult?.position) return;

    // console.log("handleLookupResult", { lookupResult });

    const firstUserProperty = userPropertiesByMandateId[0];

    const _userPropertiesByMandateId = userPropertiesByMandateId.map(
      (property) => {
        if (property.property_id === firstUserProperty.property_id) {
          return {
            ...property,
            address: lookupResult.address.label,
            geo_coords: { ...lookupResult.position },
          };
        } else {
          return property;
        }
      },
    );
    // console.log("_userPropertiesByMandateId: ", _userPropertiesByMandateId);
    setUserPropertiesByMandateId(_userPropertiesByMandateId);
  }

  async function handleSubmit() {
    if (!session?.user || !mandate) return;

    try {
      updateUserProfile();
      updateUserMandate();
      updateUserProperties();
      toast.success('Vos informations ont bien été mises à jour');

      router.push(OnboardingRoutes.CONTACT);
    } catch (error) {
      console.error(error);
      toast.error(
        `Une erreur est survenue lors de la mise à jour de vos informations. Veuillez réessayer ou contacter nos équipes: +33 1 84 60 06 06.`,
      );
    }
  }

  const hideTenantSearch = housingOrRoomRenting.find(
    (item) => item.name === HousingOrRoomRenting.ROOM && item.selected,
  );
  const displayPinelProperty = propertyStates.find(
    (item) => item.name === PropertyStates.NOT_FURNISHED && item.selected,
  );
  const displayFlatSurfaceInput = tenantSearch.find(
    (item) => item.name === TenantSearch.RESEARCHED && item.selected,
  );

  return (
    <div className="flex flex-col">
      <div className="mt-16 pb-20 2xl:ml-[200px] 2xl:mt-0 2xl:border-l">
        <div className="flex flex-col gap-5 p-5 md:gap-10 2xl:min-h-screen 2xl:p-0 2xl:pb-10 2xl:pl-7 2xl:pt-5">
          <p className="text-greenDK text-2xl 2xl:text-4xl">Votre logement</p>

          {/* {userProfile?.multiple_housings ? ( */}
          {mandate?.multiple_housings ? (
            <div className="flex flex-col gap-10">
              <div className="space-y-5">
                <p className="font-semibold sm:leading-none">
                  Combien de logements souhaitez-vous nous confier ?
                </p>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <MinusCircleIcon
                      onClick={() =>
                        setMandate({
                          ...mandate,
                          num_of_housings:
                            Math.min(
                              Math.max(mandate?.num_of_housings, 1),
                              100,
                            ) - 1,
                        })
                      }
                      className="text-greenDK h-10 w-10 cursor-pointer"
                      aria-hidden="true"
                    />
                    <div className="relative flex w-[150px] items-center">
                      <input
                        className="border-grayDK w-full rounded-full px-5 font-bold"
                        min="2"
                        max="100"
                        type="number"
                        name="num_of_housings"
                        onChange={(e) =>
                          setMandate({
                            ...mandate,
                            num_of_housings: parseInt(e.target.value),
                          })
                        }
                        value={
                          mandate?.num_of_housings >= 2
                            ? mandate.num_of_housings
                            : 2
                        }
                      />
                      <p className="absolute left-[50px]">logement(s)</p>
                    </div>
                    <PlusCircleIcon
                      onClick={() =>
                        setMandate({
                          ...mandate,
                          num_of_housings: mandate.num_of_housings + 1,
                        })
                      }
                      className="text-greenDK h-10 w-10 cursor-pointer"
                      aria-hidden="true"
                    />
                  </div>
                  <button
                    className="text-greenDK underline"
                    onClick={() =>
                      setMandate({ ...mandate, multiple_housings: false })
                    }
                  >
                    J'ai un logement à confier à DreamKeys
                  </button>
                </div>
              </div>
              <div className="space-y-5">
                <p className="font-semibold sm:leading-none">
                  Qui gère vos logements actuellement ?{' '}
                  <span className="text-grayDK">
                    (plusieurs choix possibles)
                  </span>
                </p>
                <div className="grid gap-5 sm:grid-cols-3 sm:gap-10">
                  {homesManagers.map((homeManager) => (
                    <SelectableCard
                      key={homeManager.id}
                      handleOnCardClick={() =>
                        handleOnSelectableCardClick(
                          'homesManagers',
                          homeManager.id,
                        )
                      }
                      name={homeManager.name}
                      selected={homeManager.selected}
                      SVGWidth={homeManager.SVGWidth}
                      useTailwind={homeManager.useTailwind}
                    >
                      {homeManager.selected
                        ? homeManager.selectedSVG
                        : homeManager.SVG}
                    </SelectableCard>
                  ))}
                </div>
              </div>
              <div className="space-y-5">
                <p className="font-semibold sm:leading-none">
                  Possédez-vous des logements avec location à la chambre ?
                </p>
                <div className="grid gap-5 sm:grid-cols-3 sm:gap-10">
                  {housingsEntirelyOrPartiallyRented.map((item) => (
                    <SelectableCard
                      key={item.id}
                      handleOnCardClick={() =>
                        handleOnSelectableCardClick(
                          'housingsEntirelyOrPartiallyRented',
                          item.id,
                        )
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
            </div>
          ) : (
            <div className="flex flex-col gap-10">
              <div className="space-y-5">
                <p className="font-semibold sm:leading-none">
                  Où se situe votre logement ?
                </p>

                <div className="space-y-2">
                  <GeoSearch
                    onLookupResult={handleLookupResult}
                    propertyAddres={userPropertiesByMandateId[0]?.address}
                  />
                  {mandate && (
                    <button
                      className="text-greenDK underline"
                      onClick={() =>
                        setMandate({
                          ...mandate,
                          multiple_housings: true,
                          num_of_housings: 2,
                        })
                      }
                    >
                      J'ai plusieurs logements à confier à DreamKeys
                    </button>
                  )}
                </div>
              </div>
              <div className="space-y-5">
                <p className="font-semibold sm:leading-none">
                  Combien de pièces possède-t-il ?
                </p>

                <div className="flex items-center gap-2">
                  {[...Array(5)].map((_, index) => (
                    <button
                      key={`num-of-rooms-${index}`}
                      onClick={() =>
                        handleChangePropertyNumberOfRooms(
                          userPropertiesByMandateId[0].property_id,
                          index + 1,
                        )
                      }
                      className={`border-grayDK hover:border-greenDK hover:text-greenDK flex items-center rounded-full border border-dashed px-4 py-2 transition duration-300 ease-in-out hover:bg-[#f0faf8] ${
                        userPropertiesByMandateId[0]
                          ? Number(
                              userPropertiesByMandateId[0].number_of_rooms,
                            ) ===
                            index + 1
                            ? 'border-greenDK text-greenDK bg-[#f0faf8]'
                            : ''
                          : ''
                      }`}
                    >
                      {index + 1 === 1 ? (
                        <span>Studio</span>
                      ) : (
                        (index + 1 === 5 && <span>5+</span>) || index + 1
                      )}
                    </button>
                  ))}
                </div>
              </div>
              {userPropertiesByMandateId[0]
                ? Number(userPropertiesByMandateId[0].number_of_rooms) > 2 && (
                    <div className="space-y-5">
                      <p className="font-semibold sm:leading-none">
                        Souhaitez-vous louer les chambres indi­vi­duellement ?
                      </p>
                      <div className="grid gap-5 sm:grid-cols-3 sm:gap-10">
                        {housingOrRoomRenting.map((item) => (
                          <SelectableCard
                            key={item.id}
                            handleOnCardClick={() =>
                              handleOnSelectableCardClick(
                                'housingOrRoomRenting',
                                item.id,
                              )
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
                  )
                : null}
              <div className="space-y-5">
                <p className="font-semibold sm:leading-none">
                  Le logement sera-t-il loué meublé ?
                </p>
                <div className="grid gap-5 sm:grid-cols-3 sm:gap-10">
                  {propertyStates.map((propertyState) => (
                    <SelectableCard
                      key={propertyState.id}
                      handleOnCardClick={() =>
                        handleOnSelectableCardClick(
                          'propertyStates',
                          propertyState.id,
                        )
                      }
                      name={propertyState.name}
                      selected={propertyState.selected}
                      SVGWidth={propertyState.SVGWidth}
                      useTailwind={propertyState.useTailwind}
                    >
                      {propertyState.selected
                        ? propertyState.selectedSVG
                        : propertyState.SVG}
                    </SelectableCard>
                  ))}
                </div>
              </div>
              {displayPinelProperty && (
                <div className="space-y-5">
                  <p className="font-semibold sm:leading-none">
                    Est-ce un logement Pinel ?
                  </p>
                  <Toggler
                    enabled={userPropertiesByMandateId[0]?.pinel}
                    setEnabled={() => {
                      const _userPropertiesByMandateId =
                        userPropertiesByMandateId.map((property) => {
                          if (
                            property.property_id ===
                            userPropertiesByMandateId[0].property_id
                          ) {
                            return { ...property, pinel: !property.pinel };
                          } else {
                            return property;
                          }
                        });
                      setUserPropertiesByMandateId(_userPropertiesByMandateId);
                    }}
                  />
                </div>
              )}
              {hideTenantSearch ? null : (
                <div className="space-y-5">
                  <p className="font-semibold sm:leading-none">
                    Recherchez-vous un nouveau locataire ?
                  </p>
                  <div className="grid gap-5 sm:grid-cols-2 sm:gap-10">
                    {tenantSearch.map((tenantSearch) => (
                      <SelectableCard
                        key={tenantSearch.id}
                        handleOnCardClick={() =>
                          handleOnSelectableCardClick(
                            'tenantSearch',
                            tenantSearch.id,
                          )
                        }
                        name={tenantSearch.name}
                        selected={tenantSearch.selected}
                        SVGWidth={tenantSearch.SVGWidth}
                        useTailwind={tenantSearch.useTailwind}
                      >
                        {tenantSearch.selected
                          ? tenantSearch.selectedSVG
                          : tenantSearch.SVG}
                      </SelectableCard>
                    ))}
                  </div>
                </div>
              )}
              {displayFlatSurfaceInput ? (
                <>
                  <div className="space-y-5">
                    <p className="font-semibold sm:leading-none">
                      Quelle est la surface totale du logement ?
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
                        value={
                          userPropertiesByMandateId[0]
                            ? userPropertiesByMandateId[0].surface
                            : 0
                        }
                        onChange={(e) => {
                          const _userPropertiesByMandateId =
                            userPropertiesByMandateId.map((property) => {
                              if (
                                property.property_id ===
                                userPropertiesByMandateId[0].property_id
                              ) {
                                return {
                                  ...property,
                                  surface: Number(e.target.value),
                                };
                              } else {
                                return property;
                              }
                            });
                          setUserPropertiesByMandateId(
                            _userPropertiesByMandateId,
                          );
                        }}
                        className={`border-greenDK w-52 rounded-l-full border-l text-2xl`}
                      />

                      <p className="border-greenDK flex items-center rounded-r-full border border-l-0 pl-3 pr-4 text-2xl">
                        m²
                      </p>
                    </div>
                  </div>
                  <div className="space-y-5">
                    <p className="font-semibold sm:leading-none">
                      Quel loyer charges comprises souhaitez-vous appliquer ?
                    </p>
                    <div className="flex">
                      <input
                        id="rent"
                        name="rent"
                        type="number"
                        placeholder="820"
                        step="50"
                        min="100"
                        value={
                          userPropertiesByMandateId[0]
                            ? userPropertiesByMandateId[0].rent
                            : 0
                        }
                        onChange={(e) => {
                          const _userPropertiesByMandateId =
                            userPropertiesByMandateId.map((property) => {
                              if (
                                property.property_id ===
                                userPropertiesByMandateId[0].property_id
                              ) {
                                return {
                                  ...property,
                                  rent: Number(e.target.value),
                                };
                              } else {
                                return property;
                              }
                            });
                          setUserPropertiesByMandateId(
                            _userPropertiesByMandateId,
                          );
                        }}
                        className="border-greenDK w-52 rounded-l-full border-l text-2xl"
                      />

                      <p className="border-greenDK flex items-center rounded-r-full border border-l-0 pl-3 pr-4 text-2xl">
                        {' '}
                        €{' '}
                      </p>
                    </div>
                    <p className="text-greenDK text-lg">
                      Un conseiller dédié vous accompagnera dans la fixation de
                      votre loyer à partir de notre connaissance du marché.
                    </p>
                  </div>
                </>
              ) : (
                <div className="space-y-5">
                  <p className="font-semibold sm:leading-none">
                    À quel prix (charges comprises), louez-vous votre bien ?
                  </p>
                  <div className="flex">
                    <input
                      id="rent"
                      name="rent"
                      type="number"
                      placeholder="820"
                      step="50"
                      min="100"
                      value={
                        userPropertiesByMandateId[0]
                          ? userPropertiesByMandateId[0].rent
                          : 0
                      }
                      onChange={(e) => {
                        const _userPropertiesByMandateId =
                          userPropertiesByMandateId.map((property) => {
                            if (
                              property.property_id ===
                              userPropertiesByMandateId[0].property_id
                            ) {
                              return {
                                ...property,
                                rent: Number(e.target.value),
                              };
                            } else {
                              return property;
                            }
                          });
                        setUserPropertiesByMandateId(
                          _userPropertiesByMandateId,
                        );
                      }}
                      className="border-greenDK w-52 rounded-l-full border-l text-2xl"
                    />

                    <p className="border-greenDK flex items-center rounded-r-full border border-l-0 pl-3 pr-4 text-2xl">
                      {' '}
                      €{' '}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="fixed bottom-0 left-0 z-40 flex h-20 w-full items-center gap-5 border-t  bg-white pl-5 lg:left-60 2xl:left-[473px]">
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
