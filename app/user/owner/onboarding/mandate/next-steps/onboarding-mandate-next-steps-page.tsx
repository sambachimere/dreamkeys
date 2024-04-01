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
import { OnboardingRoutes } from '../../onboarding-layout';
import Link from 'next/link';
import { TenantSearch } from '@/types/database/owner-onboarding/TenantSearch';
import { PropertyStates } from '@/types/database/owner-onboarding/property-states';
import { SpecialNeeds } from '@/types/database/owner-onboarding/special-needs';
import { HearAboutDreamkeys } from '@/types/database/owner-onboarding/hear-about-dreamkeys';
import {
  Keys,
  SVGCompleteRentalManagementService,
  SVGUnpaidRentInsurance,
} from '@/components/ui/custom/svgs/svg-icons';
import { ModalTenantSearchService } from '@/components/ui/custom/modals/modal-tenant-search-service';
import { ModalCompleteRentalManagementService } from '../../../fiscalite/modal-complete-rental-management-service';

export function OnboardingMandateNextStepsPage({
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
          last_onboarding_page: OnboardingRoutes.MANDATE_NEXT_STEPS,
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

  async function handleSubmit() {
    if (!session?.user || !mandate) return;

    try {
      updateUserProfile();
      updateUserMandate();
      updateUserProperties();
      // toast.success("Vos informations ont bien été mises à jour");

      router.push(OnboardingRoutes.MANDATE_SIGNATURE);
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
          <div className="flex flex-col gap-3 text-center md:text-left">
            <p className="text-2xl text-greenDK 2xl:text-4xl">
              Découvrez les prochaines étapes avec DreamKeys
            </p>
            <p className="text-xl">
              Voici la suite du process, si vous décidez de signer votre mandat
              avec DreamKeys.
            </p>
          </div>

          <div className="flex flex-col gap-5 text-center md:flex-row">
            <div className="flex flex-col items-center gap-2">
              <div className="rounded-full bg-greenDK px-[14px] py-[5px] text-lg text-white 2xl:text-xl">
                1
              </div>
              <p className="text-lg text-greenDK 2xl:text-xl">
                Signature du mandat
              </p>
              <div className="w-52 text-sm">
                <p>
                  Vous ne payez rien avant l’emménagement de votre locataire.
                </p>
                <p className="font-medium">
                  Si besoin, un conseiller vous appelle pour répondre à vos
                  questions.
                </p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="rounded-full bg-greenDK px-[14px] py-[5px] text-lg text-white 2xl:text-xl">
                2
              </div>
              <p className="text-lg text-greenDK 2xl:text-xl">
                Bilan sur le projet avec un expert
              </p>
              <div className="w-52 text-sm">
                <p>
                  Un conseiller fait le point avec vous sur votre projet et les
                  modalités pratiques (remise des clés, etc.)
                </p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="rounded-full bg-greenDK px-[14px] py-[5px] text-lg text-white 2xl:text-xl">
                3
              </div>
              <p className="text-lg text-greenDK 2xl:text-xl">
                Envoi des documents
              </p>
              <div className="w-52 text-sm">
                <p>Constitution de votre dossier sur votre espace</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="rounded-full bg-greenDK px-[14px] py-[5px] text-lg text-white 2xl:text-xl">
                4
              </div>
              <p className="text-lg text-greenDK 2xl:text-xl">
                Rendez-vous photo
              </p>
              <div className="w-52 text-sm">
                <p>Un photographe professionnel se rend à votre logement</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="rounded-full bg-greenDK px-[14px] py-[5px] text-lg text-white 2xl:text-xl">
                5
              </div>
              <p className="text-lg text-greenDK 2xl:text-xl">
                Sélection du locataire
              </p>
              <div className="w-52 text-sm">
                <p>
                  DreamKeys pré-sélectionne pour vous les meilleurs profils, et
                  vous faites le choix final !
                </p>
              </div>
            </div>
          </div>

          <div className="fixed bottom-0 left-0 z-40 flex h-20 w-full items-center gap-5 border-t  bg-white pl-5 lg:left-60 2xl:left-[473px]">
            <Link
              href={OnboardingRoutes.QUOTE}
              className="rounded-full border border-grayDK px-4 py-2 text-grayDK"
            >
              Retour
            </Link>
            <button
              onClick={handleSubmit}
              className="rounded-full bg-greenDK px-4 py-2 text-white"
            >
              J'ai compris les prochaines étapes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
