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
  XMarkIcon,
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
import {
  Keys,
  SVGCompleteRentalManagementService,
  SVGUnpaidRentInsurance,
} from '@/components/ui/custom/svgs/svg-icons';
import { ModalTenantSearchService } from '@/components/ui/custom/modals/modal-tenant-search-service';
import { ModalCompleteRentalManagementService } from '../../../fiscalite/modal-complete-rental-management-service';

export function CreatePropertyQuotePage({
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

  useEffect(() => {
    console.log('Profile user profile: ', userProfile);
  }, [userProfile]);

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

              if (mandate?.multiple_housings) {
                setMandate({
                  ...mandate,
                  housings_availabilities: housingAvailability.name,
                });
              }
            }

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
          current_create_property_page: CreatePropertyRoutes.MANDATE_SIGNATURE,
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

      router.push(CreatePropertyRoutes.MANDATE_SIGNATURE);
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
        <span className={`bg-greenDK/[0.2] px-2 py-1 text-sm text-greenDK`}>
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

  return (
    <div className="flex flex-col">
      <div className="mt-16 pb-20 2xl:ml-[200px] 2xl:mt-0 2xl:border-l">
        <div className="flex flex-col gap-5 p-5 md:gap-10 2xl:min-h-screen 2xl:p-0 2xl:pb-10 2xl:pl-7 2xl:pt-5">
          <div className="flex flex-col gap-3">
            <p className="text-2xl text-greenDK 2xl:text-4xl">
              Personnalisez votre devis DreamKeys
            </p>
            <p className="text-xl">
              Sélectionnez le(s) service(s) de votre choix.{' '}
              <strong>
                {' '}
                Vous ne payez rien avant la sélection finale du locataire !
              </strong>
            </p>
          </div>
          <div className="flex flex-col gap-3">
            {mandate?.multiple_housings ? (
              <p>
                L'estimation des montants est basée sur les loyers renseignés à{' '}
                <Link
                  href={CreatePropertyRoutes.QUOTE}
                  className="cursor-pointer text-greenDK"
                >
                  l'étape 3
                </Link>
                .
              </p>
            ) : (
              <p>
                L'estimation des montants est basée sur le loyer renseigné à
                l'étape 1, et pourra toujours être modifiée plus tard.
              </p>
            )}

            <div className="flex flex-wrap items-center gap-5">
              {mandate?.multiple_housings ? (
                userPropertiesByMandateId.map((property, index) => (
                  <div key={`property-${property.address}-rent`}>
                    <p className="text-center italic text-grayDK">
                      {property.address}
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
                          const _updatePropertiesByMandateId =
                            userPropertiesByMandateId.map((updateProperty) => {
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
                            });
                          setUserPropertiesByMandateId(
                            _updatePropertiesByMandateId,
                          );

                          calculateTotalRent();
                        }}
                        className="w-52 rounded-l-full border-l border-greenDK text-2xl"
                      />

                      <p className="flex items-center rounded-r-full border border-l-0 border-greenDK pl-3 pr-4 text-2xl">
                        {' '}
                        €{' '}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div>
                  <p className="text-center italic text-grayDK">
                    {userPropertiesByMandateId[0].address}
                  </p>
                  <div className="flex">
                    <input
                      id="rent"
                      name="rent"
                      type="number"
                      placeholder="820"
                      step="50"
                      min="100"
                      value={userPropertiesByMandateId[0].rent}
                      onChange={(e) => {
                        const _updatePropertiesByMandateId =
                          userPropertiesByMandateId.map((updateProperty) => {
                            if (
                              updateProperty.property_id ===
                              userPropertiesByMandateId[0].property_id
                            ) {
                              return {
                                ...updateProperty,
                                rent: Number(e.target.value),
                              };
                            } else {
                              return updateProperty;
                            }
                          });
                        setUserPropertiesByMandateId(
                          _updatePropertiesByMandateId,
                        );

                        calculateTotalRent();
                      }}
                      className="w-52 rounded-l-full border-l border-greenDK text-2xl"
                    />

                    <p className="flex items-center rounded-r-full border border-l-0 border-greenDK pl-3 pr-4 text-2xl">
                      {' '}
                      €{' '}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            <TenantSearchService
              handleChange={handleChangeMandate}
              mandate={mandate}
            />
            <CompleteRentalManagementService
              handleChange={handleChangeMandate}
              mandate={mandate}
            />
            <UnpaidRentInsurance
              handleChange={handleChangeMandate}
              mandate={mandate}
              setMandate={() =>
                setMandate({
                  ...mandate,
                  quote_unpaid_rent_insurance_service: 'NON CHOISI',
                })
              }
            />
          </div>
          <div className="bg-greenDK/[0.2] p-5 text-center text-xl text-greenDK">
            <p>Tous nos frais sont déductibles des impôts.</p>
          </div>

          <div className="fixed bottom-0 left-0 z-40 flex h-20 w-full items-center gap-5 border-t  bg-white pl-5 lg:left-60 2xl:left-[473px]">
            <Link
              href={CreatePropertyRoutes.PROJECT}
              className="rounded-full border border-grayDK px-4 py-2 text-grayDK"
            >
              Retour
            </Link>
            <button
              onClick={handleSubmit}
              className="rounded-full bg-greenDK px-4 py-2 text-white"
            >
              Consulter le mandat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const tenantSearchPremiumServices = [
  'DreamKeys récupère vos clés où vous le souhaitez',
  'Confiez-nous les travaux et l’ameublement pré-location',
  'Déléguez la réception de votre logement neuf (VEFA)',
  'Maintenez en permanence votre annonce sur nos emplacements les plus premiums',
  'Boostez la visiblité de votre appartement sur SeLoger',
];

function TenantSearchService({ handleChange, mandate, shortVersion = false }) {
  const [openServiceModal, setOpenServiceModal] = useState(false);

  return (
    <>
      <div
        className={`${
          mandate.quote_tenant_search_service === 'STANDARD'
            ? 'border'
            : mandate.quote_tenant_search_service === 'PREMIUM'
              ? 'border-2'
              : ''
        } flex flex-col justify-between rounded-[3px] border-greenDK shadow-shadowDK`}
      >
        <div>
          <div className="grid grid-cols-3 gap-1 border-b bg-grayDK/10">
            <div className="flex flex-col items-center justify-center gap-3 border-r py-3 text-center text-sm">
              <input
                type="radio"
                name="quote_tenant_search_service"
                id="quote_tenant_search_service_not_chosen"
                className="h-5 w-5 cursor-pointer checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK"
                value="NON CHOISI"
                onChange={handleChange}
                checked={mandate.quote_tenant_search_service === 'NON CHOISI'}
              />
              <label
                htmlFor="quote_tenant_search_service_not_chosen"
                className="cursor-pointer"
              >
                NON CHOISI
              </label>
            </div>
            <div className="flex flex-col items-center gap-3 border-r py-3 text-center text-sm">
              <input
                type="radio"
                name="quote_tenant_search_service"
                id="quote_tenant_search_service_standard"
                className="h-5 w-5 cursor-pointer checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK"
                value="STANDARD"
                onChange={handleChange}
                checked={mandate.quote_tenant_search_service === 'STANDARD'}
              />
              <label
                htmlFor="quote_tenant_search_service_standard"
                className="cursor-pointer"
              >
                STANDARD
              </label>
            </div>
            <div className="flex flex-col items-center gap-3 py-3 text-center text-sm">
              <input
                type="radio"
                name="quote_tenant_search_service"
                id="quote_tenant_search_service_premium"
                className="h-5 w-5 cursor-pointer checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK"
                value="PREMIUM"
                onChange={handleChange}
                checked={mandate.quote_tenant_search_service === 'PREMIUM'}
              />
              <label
                htmlFor="quote_tenant_search_service_premium"
                className="cursor-pointer"
              >
                PREMIUM
              </label>
            </div>
          </div>
          <div
            className={`${mandate.quote_tenant_search_service === 'NON CHOISI' && 'opacity-50'}`}
          >
            <div className="py-5 text-center">
              <div className="flex items-center justify-center">
                <div className="mb-5 w-16">
                  <Keys />
                </div>
              </div>
              <p className="text-2xl text-greenDK">Recherche de locataire</p>
              <p className="text-xl">
                {mandate?.quote_tenant_search_service === 'PREMIUM'
                  ? '100 % d’un mois de loyer'
                  : '75 % d’un mois de loyer'}
              </p>
              <p className="text-grayDK">charges comprises TTC</p>
              {mandate.quote_tenant_search_service === 'PREMIUM' ? (
                <p className="text-xl text-grayDK">
                  soit
                  <span className="text-greenDK">
                    {' '}
                    ~ {mandate.total_rent} € / loc.
                  </span>
                </p>
              ) : (
                <p className="text-xl text-grayDK">
                  soit
                  <span className="text-greenDK">
                    {' '}
                    ~ {Math.floor((mandate.total_rent * 75) / 100)} € / loc.
                  </span>
                </p>
              )}
            </div>
            {!shortVersion && (
              <div className="flex flex-col gap-5 px-5 text-[15px]">
                <div className="flex items-center gap-5">
                  <div className="w-fit">
                    <CheckIcon className="w-[30px] text-greenDK" />
                  </div>
                  <p>
                    Échangez avec des experts qui vous accompagneront dans votre
                    projet
                  </p>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-fit">
                    <CheckIcon className="w-[30px] text-greenDK" />
                  </div>
                  <p>
                    Bénéficiez d’un reportage professionnel avec visite
                    virtuelle
                  </p>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-fit">
                    <CheckIcon className="w-[30px] text-greenDK" />
                  </div>
                  <p>
                    Faites votre choix parmi des dossiers de qualité validés par
                    nos technologies et nos équipes
                  </p>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-fit">
                    <CheckIcon className="w-[30px] text-greenDK" />
                  </div>
                  <p>
                    Déléguez la rédaction des contrats et de l'état des lieux
                  </p>
                </div>
                {tenantSearchPremiumServices.map((service, index) => (
                  <div
                    className="flex items-center gap-5"
                    key={`tenant-search-premium-service-${index}`}
                  >
                    <div className="w-fit">
                      {mandate.quote_tenant_search_service === 'PREMIUM' ? (
                        <CheckIcon className="w-[30px] text-greenDK" />
                      ) : (
                        <XMarkIcon className="w-[30px] text-grayDK" />
                      )}
                    </div>
                    <p
                      className={`${mandate.quote_tenant_search_service === 'PREMIUM' ? '' : 'text-grayDK'}`}
                    >
                      <span
                        className={`${
                          mandate.quote_tenant_search_service === 'PREMIUM'
                            ? 'bg-greenDK/[0.2] text-greenDK'
                            : 'bg-grayDK/[0.5] text-black/[0.3]'
                        } px-2 py-1 text-xs`}
                      >
                        Premium
                      </span>{' '}
                      {service}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <div
          className={`${mandate.quote_tenant_search_service === 'NON CHOISI' && 'opacity-50'} p-5`}
        >
          <button
            className="w-full rounded-full bg-greenDK py-3 text-white"
            onClick={() => setOpenServiceModal(true)}
          >
            En savoir plus
          </button>
        </div>
      </div>
      <ModalTenantSearchService
        openServiceModal={openServiceModal}
        setOpenServiceModal={() => setOpenServiceModal(false)}
      />
    </>
  );
}

const completeRentalManagementPremiumServices = [
  'Laissez DreamKeys payer vos charges de copropriété',
  'Relocation offerte si votre locataire reste moins de 6 mois',
  'Laissez-nous gérer vos chantiers supérieurs à 2 000 € TTC',
  'En cas d’impayé : laissez-nous gérer intégralement votre contentieux',
  'Aide à la déclaration fiscale complète',
  'Profitez des offres et réductions du Club DreamKeys',
];

function CompleteRentalManagementService({
  handleChange,
  mandate,
  shortVersion = false,
}) {
  const [openServiceModal, setOpenServiceModal] = useState(false);

  return (
    <>
      <div
        className={`${
          mandate.quote_complete_rental_management_service === 'STANDARD'
            ? 'border'
            : mandate.quote_complete_rental_management_service === 'PREMIUM'
              ? 'border-2'
              : ''
        } flex flex-col justify-between rounded-[3px] border-greenDK shadow-shadowDK`}
      >
        <div>
          <div className="grid grid-cols-3 gap-1 border-b bg-grayDK/10">
            <div className="flex flex-col items-center justify-center gap-3 border-r py-3 text-center text-sm">
              <input
                type="radio"
                name="quote_complete_rental_management_service"
                id="quote_complete_rental_management_service_not_chosen"
                className="h-5 w-5 cursor-pointer checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK"
                value="NON CHOISI"
                onChange={handleChange}
                checked={
                  mandate.quote_complete_rental_management_service ===
                  'NON CHOISI'
                }
              />
              <label
                htmlFor="quote_complete_rental_management_service_not_chosen"
                className="cursor-pointer"
              >
                NON CHOISI
              </label>
            </div>
            <div className="flex flex-col items-center gap-3 border-r py-3 text-center text-sm">
              <input
                type="radio"
                name="quote_complete_rental_management_service"
                id="quote_complete_rental_management_service_standard"
                className="h-5 w-5 cursor-pointer checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK"
                value="STANDARD"
                onChange={handleChange}
                checked={
                  mandate.quote_complete_rental_management_service ===
                  'STANDARD'
                }
              />
              <label
                htmlFor="quote_complete_rental_management_service_standard"
                className="cursor-pointer"
              >
                STANDARD
              </label>
            </div>
            <div className="flex flex-col items-center gap-3 py-3 text-center text-sm">
              <input
                type="radio"
                name="quote_complete_rental_management_service"
                id="quote_complete_rental_management_service_premium"
                className="h-5 w-5 cursor-pointer checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK"
                value="PREMIUM"
                onChange={handleChange}
                checked={
                  mandate.quote_complete_rental_management_service === 'PREMIUM'
                }
              />
              <label
                htmlFor="quote_complete_rental_management_service_premium"
                className="cursor-pointer"
              >
                PREMIUM
              </label>
            </div>
          </div>
          <div
            className={`${mandate.quote_complete_rental_management_service === 'NON CHOISI' && 'opacity-50'}`}
          >
            <div className="py-5 text-center">
              <div className="mb-5 flex items-center justify-center">
                <div className="w-16">
                  <SVGCompleteRentalManagementService />
                </div>
              </div>
              <p className="text-2xl text-greenDK">Gestion locative complète</p>
              <p className="text-xl">
                {mandate.quote_complete_rental_management_service === 'PREMIUM'
                  ? '5,9 % du loyer'
                  : '3,9 % du loyer'}
              </p>
              <p className="text-grayDK">charges comprises TTC / mois</p>
              {mandate.quote_complete_rental_management_service ===
              'PREMIUM' ? (
                <p className="text-grayDK">
                  soit
                  <span className="text-xl text-greenDK">
                    {' '}
                    ~ {Math.floor((mandate.total_rent * 5.9) / 100)} € / loc.
                  </span>
                </p>
              ) : (
                <p className="text-grayDK">
                  soit
                  <span className="text-xl text-greenDK">
                    {' '}
                    ~ {Math.floor((mandate.total_rent * 3.9) / 100)} € / loc.
                  </span>
                </p>
              )}
            </div>
            {!shortVersion && (
              <div className="flex flex-col gap-5 px-5 text-[15px]">
                <div className="flex items-center gap-5">
                  <div className="w-fit">
                    <CheckIcon className="w-[30px] text-greenDK" />
                  </div>
                  <p>
                    Déléguez la relation avec votre locataire, votre syndic, vos
                    assureurs et les impôts
                  </p>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-fit">
                    <CheckIcon className="w-[30px] text-greenDK" />
                  </div>
                  <p>
                    Laissez-nous éditer vos avis d’échéances / quittances,
                    indexer vos loyers et réviser vos charges
                  </p>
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
                  <p>
                    Suivez votre gestion en temps réel (comptabilité, incidents)
                    sur votre espace
                  </p>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-fit">
                    <CheckIcon className="w-[30px] text-greenDK" />
                  </div>
                  <p>
                    Confiez-nous la gestion de vos travaux jusqu’à 2 000 € TTC
                  </p>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-fit">
                    <CheckIcon className="w-[30px] text-greenDK" />
                  </div>
                  <p>
                    En cas d’impayé : laissez-nous gérer les relances jusqu’au
                    contentieux
                  </p>
                </div>
                {completeRentalManagementPremiumServices.map(
                  (service, index) => (
                    <div
                      className="flex items-center gap-5"
                      key={`complete-rental-management-premium-service-${index}`}
                    >
                      <div className="w-fit">
                        {mandate.quote_complete_rental_management_service ===
                        'PREMIUM' ? (
                          <CheckIcon className="w-[30px] text-greenDK" />
                        ) : (
                          <XMarkIcon className="w-[30px] text-grayDK" />
                        )}
                      </div>
                      <p
                        className={`${mandate.quote_complete_rental_management_service === 'PREMIUM' ? '' : 'text-grayDK'}`}
                      >
                        <span
                          className={`${
                            mandate.quote_complete_rental_management_service ===
                            'PREMIUM'
                              ? 'bg-greenDK/[0.2] text-greenDK'
                              : 'bg-grayDK/[0.5] text-black/[0.3]'
                          } px-2 py-1 text-xs`}
                        >
                          Premium
                        </span>{' '}
                        {service}
                      </p>
                    </div>
                  ),
                )}
              </div>
            )}
          </div>
        </div>
        <div
          className={`${mandate.quote_complete_rental_management_service === 'NON CHOISI' && 'opacity-50'} p-5`}
        >
          <button
            className="w-full rounded-full bg-greenDK py-3 text-white"
            onClick={() => setOpenServiceModal(true)}
          >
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
function UnpaidRentInsurance({
  handleChange,
  mandate,
  setMandate,
  shortVersion = false,
}) {
  // const [setMandate] = useMandateStore((state) => [state.setMandate]);

  useEffect(() => {
    if (mandate.quote_complete_rental_management_service === 'STANDARD') {
      return;
    } else if (mandate.quote_complete_rental_management_service === 'PREMIUM') {
      return;
    } else if (
      mandate.quote_complete_rental_management_service === 'NON CHOISI'
    ) {
      // setMandate({ ...mandate, quote_unpaid_rent_insurance_service: "NON CHOISI" });
      setMandate;
    }
    // console.log("quote_complete_rental_management_service: ", mandate.quote_complete_rental_management_service);
    // console.log("quote_unpaid_rent_insurance_service: ", mandate.quote_unpaid_rent_insurance_service);
  }, [
    mandate.quote_complete_rental_management_service,
    mandate.quote_unpaid_rent_insurance_service,
  ]);

  return (
    <div
      className={`${
        mandate.quote_unpaid_rent_insurance_service === 'STANDARD'
          ? 'border'
          : ''
      } flex flex-col justify-between rounded-[3px] border-greenDK shadow-shadowDK`}
    >
      <div>
        <div className="grid grid-cols-2 gap-1 border-b bg-grayDK/10">
          <div className="flex flex-col items-center justify-center gap-3 border-r py-3 text-center text-sm">
            <input
              type="radio"
              name="quote_unpaid_rent_insurance_service"
              id="quote_unpaid_rent_insurance_service_not_chosen"
              className="h-5 w-5 cursor-pointer checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK"
              value="NON CHOISI"
              onChange={handleChange}
              checked={
                mandate.quote_unpaid_rent_insurance_service === 'NON CHOISI'
              }
            />
            <label
              htmlFor="quote_unpaid_rent_insurance_service_not_chosen"
              className="cursor-pointer"
            >
              NON CHOISI
            </label>
          </div>
          <div
            className={`${
              mandate.quote_complete_rental_management_service === 'NON CHOISI'
                ? 'opacity-50'
                : ''
            } flex flex-col items-center gap-3 border-r py-3 text-center text-sm`}
          >
            <input
              type="radio"
              name="quote_unpaid_rent_insurance_service"
              id="quote_unpaid_rent_insurance_service_standard"
              className={`${
                mandate.quote_complete_rental_management_service !==
                  'NON CHOISI' && 'cursor-pointer'
              } h-5 w-5 checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK`}
              value="STANDARD"
              disabled={
                mandate.quote_complete_rental_management_service ===
                'NON CHOISI'
              }
              onChange={handleChange}
              checked={
                mandate.quote_unpaid_rent_insurance_service === 'STANDARD'
              }
            />
            <label
              htmlFor="quote_unpaid_rent_insurance_service_standard"
              className={`${mandate.quote_complete_rental_management_service !== 'NON CHOISI' && 'cursor-pointer'}`}
            >
              STANDARD
            </label>
          </div>
        </div>
        <div
          className={`${mandate.quote_unpaid_rent_insurance_service === 'NON CHOISI' ? 'opacity-50' : ''}`}
        >
          <div className="py-5 text-center">
            <div className="flex items-center justify-center">
              <div className="mb-5 w-16">
                <SVGUnpaidRentInsurance />
              </div>
            </div>
            <p className="text-2xl text-greenDK">Assurance loyers impayés</p>
            <p className="text-xl">2.5 % du loyer</p>
            <p className="text-grayDK">charges comprises TTC / mois</p>
            <p className="text-grayDK">
              soit
              <span className="text-xl text-greenDK">
                {' '}
                ~ {Math.floor((mandate.total_rent * 2.5) / 100)} € / loc.
              </span>
            </p>
          </div>
          {!shortVersion && (
            <div className="flex flex-col gap-5 px-5 pb-5 text-[15px]">
              <div className="flex items-center gap-5">
                <div className="w-fit">
                  <CheckIcon className="w-[30px] text-greenDK" />
                </div>
                <p>
                  Couvrez les loyers impayés, les détériorations immobilières,
                  votre protection juridique et le taux d’effort locataire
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
                      <span className="text-greenDK">•</span> Loyers impayés :
                      aucune limite de montant ni de durée (sans franchise)
                    </li>
                    <li>
                      <span className="text-greenDK">•</span> Détériorations
                      immobilières : 10 000€ par sinistre et par lot (sans
                      franchise)
                    </li>
                    <li>
                      <span className="text-greenDK">•</span> Protection
                      juridique : 16 000€ TTC maximum (200€ de franchise)
                    </li>
                    <li>
                      <span className="text-greenDK">•</span> Taux d’effort
                      locataire : maximum 40
                    </li>
                  </ul>
                </div>
              </div>
              <div className="flex items-center gap-5">
                <div className="w-fit">
                  <CheckIcon className="w-[30px] text-greenDK" />
                </div>
                <p>
                  DreamKeys présente et fait valider les dossiers locatifs
                  auprès de votre assureur
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
