'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  MinusCircleIcon,
  PlusCircleIcon,
  CheckIcon,
  XMarkIcon,
  PencilSquareIcon,
  TrashIcon,
} from '@heroicons/react/24/outline';

import {
  Signatories,
  createSignatories,
  deleteSignatory,
  updateSignatory,
} from '@/services/client/signatories-service';

import { useProfilesStore } from '@/stores/ProfilesStore';
import { Profile } from '@/lib/ProfileUtils';
import { useMandateStore } from '@/stores/MandatesStore';
import { useSignatoriesStore } from '@/stores/SignatoriesStore';
import { usePropertiesStore } from '@/stores/properties/properties-store';
import { SelectableCard } from '@/components/ui/custom/selectable-card-legacy';
import {
  propertyStatesData,
  tenantSearchData,
  housingOrRoomRentingData,
  housingsEntirelyOrPartiallyRentedData,
  homesManagersData,
  housingAvailabilityData,
} from '@/lib/onboarding/owner/owner-onboarding-const';
import { TenantSearch } from '@/types/database/owner-onboarding/TenantSearch';
import { HousingOrRoomRenting } from '@/types/database/owner-onboarding/housing-or-room-renting';
import { Toggler } from '@/components/ui/custom/toggler';
import { PropertyStates } from '@/types/database/owner-onboarding/property-states';
import { updateUserProfileByUserId } from '@/services/client/profile-service';
import { SpecialNeeds } from '@/types/database/owner-onboarding/special-needs';
import { HearAboutDreamkeys } from '@/types/database/owner-onboarding/hear-about-dreamkeys';
import {
  Keys,
  SVGCompleteRentalManagementService,
  SVGUnpaidRentInsurance,
} from '@/components/ui/custom/svgs/svg-icons';

import { ModalTenantSearchService } from '@/components/ui/custom/modals/modal-tenant-search-service';
import { ModalCompleteRentalManagementService } from '@/components/ui/custom/modals/modal-complete-rental-management-service';
import {
  Properties,
  createProperties,
  deleteProperties,
  updateProperties,
} from '@/services/client/properties-service';
import toast from 'react-hot-toast';
import { updateMandate } from '@/services/client/mandates-legacy-service';
import { INITIAL_CREATE_PROPERTY_FORM_VALUE } from '@/components/views/properties/create-property-form';
import { ContactModal } from '@/components/ui/custom/modals/contact-modal';

export function OnboardingPage({ session, profile }) {
  const router = useRouter();

  const [userProfile, setUserProfile] = useState<Profile | null>(profile);
  // const [userProfile, setUserProfile, fetchUserProfile] = useProfilesStore((state) => [
  //   state.userProfile,
  //   state.setUserProfile,
  //   state.fetchUserProfile,
  // ]);
  const [mandate, setMandate, fetchLastProfileMandate] = useMandateStore(
    (state) => [state.mandate, state.setMandate, state.fetchLastProfileMandate],
  );
  const [
    userPropertiesByMandateId,
    fetchUserPropertiesByMandateId,
    isUserPropertiesLoading,
  ] = usePropertiesStore((state) => [
    state.userPropertiesByMandateId,
    state.fetchUserPropertiesByMandateId,
    state.isUserPropertiesLoading,
  ]);
  const [signatoriesByMandateId, fetchSignatoriesByMandateId] =
    useSignatoriesStore((state) => [
      state.signatoriesByMandateId,
      state.fetchSignatoriesByMandateId,
    ]);

  const [updatePropertiesByMandateId, setUpdatePropertiesByMandateId] =
    useState<Properties['Row'][]>([]);
  const [createPropertyForm, setCreatePropertyForm] = useState<
    Properties['Insert']
  >({
    ...INITIAL_CREATE_PROPERTY_FORM_VALUE,
  });

  const [updateSignatoriesByMandateId, setUpdateSignatoriesByMandateId] =
    useState<Signatories['Row'][]>([]);
  const [createSignatoryForm, setCreateSignatoryForm] = useState<
    Signatories['Insert']
  >({});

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

  // Other states
  const [onboardingStep, setOnboardingStep] = useState({
    step: 1,
    maxSteps: 5,
  });
  const [displayPropertiesForms, setDisplayPropertiesForms] = useState<{}>({});
  const [displayCompanyForm, setDisplayCompanyForm] = useState(false);
  const [displayMainSignatoryForm, setDisplayMainSignatoryForm] =
    useState(false);
  const [displaySignatoriesForms, setDisplaySignatoriesForms] = useState<{}>(
    {},
  );
  const [openContactModal, setOpenContactModal] = useState(false);

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }

    initialLoad();
  }, [session]);

  // useEffect(() => {
  //   console.log("displayPropertiesForms", displayPropertiesForms);
  // }, [displayPropertiesForms]);

  // useEffect(() => {
  //   console.log("userProfile", userProfile);
  // }, [userProfile]);

  useEffect(() => {
    // console.log("mandate", mandate);

    if (!mandate) {
      return;
    }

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
    // console.log("userPropertiesByMandateId", userPropertiesByMandateId);
    setUpdatePropertiesByMandateId([...userPropertiesByMandateId]);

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

    setHousingAvailability((prevState) =>
      prevState.map((housingAvailability) => ({
        ...housingAvailability,
        selected:
          housingAvailability.name ===
          userPropertiesByMandateId[0]?.availability,
      })),
    );

    let _displayPropertiesForms = {};
    for (let i = 0; i < userPropertiesByMandateId.length; i++) {
      _displayPropertiesForms = {
        ..._displayPropertiesForms,
        [userPropertiesByMandateId[i].property_id]: false,
      };
    }
    setDisplayPropertiesForms(_displayPropertiesForms);
  }, [userPropertiesByMandateId]);

  useEffect(() => {
    setUpdateSignatoriesByMandateId([...signatoriesByMandateId]);

    let _displaySignatoriesForms = {};
    for (let i = 0; i < signatoriesByMandateId.length; i++) {
      _displaySignatoriesForms = {
        ..._displaySignatoriesForms,
        [signatoriesByMandateId[i].id]: false,
      };
    }
    setDisplaySignatoriesForms(_displaySignatoriesForms);
  }, [signatoriesByMandateId]);

  // useEffect(() => {
  //   console.log("updateSignatoriesByMandateId: ", updateSignatoriesByMandateId);
  // }, [updateSignatoriesByMandateId]);

  async function initialLoad() {
    // await fetchUserProfile({ userId: session?.user?.id });
    await fetchLastProfileMandate({ profileId: session?.user?.id });
    await fetchUserPropertiesByMandateId({ userId: session?.user?.id });
    await fetchSignatoriesByMandateId({ userId: session?.user?.id });
  }

  function handleOnSelectableCardClick(cardType, cardId) {
    switch (cardType) {
      case (cardType = 'propertyStates'):
        setPropertyStates((prevState) => {
          const newState = prevState.map((propertyState) => {
            if (propertyState.id === cardId) {
              const _updatePropertiesByMandateId =
                updatePropertiesByMandateId.map((property) => {
                  if (
                    property.property_id ===
                    updatePropertiesByMandateId[0].property_id
                  ) {
                    return { ...property, furnished: propertyState.name };
                  } else {
                    return property;
                  }
                });
              setUpdatePropertiesByMandateId(_updatePropertiesByMandateId);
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
                updatePropertiesByMandateId.map((property) => {
                  if (
                    property.property_id ===
                    updatePropertiesByMandateId[0].property_id
                  ) {
                    return {
                      ...property,
                      housing_or_room_renting: housingOrRoomRenting.name,
                    };
                  } else {
                    return property;
                  }
                });
              setUpdatePropertiesByMandateId(_updatePropertiesByMandateId);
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
                updatePropertiesByMandateId.map((property) => {
                  if (
                    property.property_id ===
                    updatePropertiesByMandateId[0].property_id
                  ) {
                    return { ...property, tenant_search: tenantSearch.name };
                  } else {
                    return property;
                  }
                });
              setUpdatePropertiesByMandateId(_updatePropertiesByMandateId);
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
                updatePropertiesByMandateId.map((property) => {
                  if (
                    property.property_id ===
                    updatePropertiesByMandateId[0].property_id
                  ) {
                    return {
                      ...property,
                      availability: housingAvailability.name,
                    };
                  } else {
                    return property;
                  }
                });
              setUpdatePropertiesByMandateId(_updatePropertiesByMandateId);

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

  function handleChange(e) {
    if (userProfile) {
      setUserProfile({
        ...userProfile,
        [e.target.name]: e.target.value,
      });
    }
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

  function handleChangePropertiesByMandateId(e, propertyId) {
    const _updatePropertiesByMandateId = updatePropertiesByMandateId.map(
      (property) => {
        if (property.property_id === propertyId) {
          return { ...property, [e.target.name]: e.target.value };
        } else {
          return property;
        }
      },
    );

    console.log('_updatePropertiesByMandateId: ', _updatePropertiesByMandateId);

    setUpdatePropertiesByMandateId(_updatePropertiesByMandateId);
  }

  function handleChangeSignatoriesByMandateId(e, signatoryId) {
    const _updateSignatoriesByMandateId = updateSignatoriesByMandateId.map(
      (signatory) => {
        if (signatory.id === signatoryId) {
          return { ...signatory, [e.target.name]: e.target.value };
        } else {
          return signatory;
        }
      },
    );

    console.log(
      '_updateSignatoriesByMandateId: ',
      _updateSignatoriesByMandateId,
    );

    setUpdateSignatoriesByMandateId(_updateSignatoriesByMandateId);
  }

  function handleChangePropertyNumberOfRooms(propertyId, value) {
    const _updatePropertiesByMandateId = updatePropertiesByMandateId.map(
      (property) => {
        if (property.property_id === propertyId) {
          console.log('property: ', property);
          return { ...property, number_of_rooms: value };
        } else {
          return property;
        }
      },
    );

    setUpdatePropertiesByMandateId(_updatePropertiesByMandateId);
  }

  async function updateUserProfile() {
    try {
      if (!session?.user) return;

      await updateUserProfileByUserId({
        userId: session?.user?.id,
        updateParams: {
          ...userProfile,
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
          total_rent: updatePropertiesByMandateId.reduce(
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
        await fetchUserPropertiesByMandateId({ userId: session?.user?.id });
      } catch (error) {
        console.error(error);
      }
    }
  }

  async function updateUserProperties() {
    if (!session?.user) return;

    for (const property of updatePropertiesByMandateId) {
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

  async function createMandateSignatories() {
    if (!session?.user || !mandate) return;

    try {
      await createSignatories({
        mandateId: mandate.id,
        signatory: { ...createSignatoryForm },
      });
      await fetchSignatoriesByMandateId({ userId: session?.user?.id });
    } catch (error) {
      console.error(error);
    }
  }

  async function updateMandateSignatories() {
    if (!session?.user || !mandate) return;

    for (const signatory of updateSignatoriesByMandateId) {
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
    alert('Êtes-vous sûr de vouloir supprimer ce signataire ?');

    try {
      await deleteSignatory({ signatoryId: signatoryId });
      toast.success('Le signataire a bien été supprimé');
      await fetchSignatoriesByMandateId({ userId: session?.user?.id });
    } catch (error) {
      console.error(error);
      toast.error(
        'Une erreur est survenue lors de la suppression du signataire',
      );
    }
  }

  async function handleSubmit() {
    if (!session?.user || !mandate) return;

    setOnboardingStep((prevState) => ({
      ...prevState,
      step: prevState.step + 1,
    }));

    const numOfHousingsToCreate =
      mandate?.num_of_housings - updatePropertiesByMandateId.length;

    // console.log("onboardingStep.step: ", onboardingStep.step);

    if (onboardingStep.step === 2) {
      console.log('mandate.num_of_housings: ', mandate?.num_of_housings);
      createUserProperties(numOfHousingsToCreate);
    }

    try {
      updateUserProfile();
      updateUserMandate();
      updateUserProperties();
      updateMandateSignatories();
      toast.success('Vos informations ont bien été mises à jour');
    } catch (error) {
      console.error(error);
      toast.error(
        `Une erreur est survenue lors de la mise à jour de vos informations. Veuillez réessayer ou contacter nos équipes: +33 1 84 60 06 06.`,
      );
    }
  }

  async function handleOnStepClick(step) {
    setOnboardingStep({ ...onboardingStep, step: step });

    try {
      updateUserProfile();
      updateUserMandate();
      updateUserProperties();
      updateMandateSignatories();
      toast.success('Vos informations ont bien été mises à jour');
    } catch (error) {
      console.error(error);
      toast.error(
        `Une erreur est survenue lors de la mise à jour de vos informations. Veuillez réessayer ou contacter nos équipes: +33 1 84 60 06 06.`,
      );
    }
  }

  async function handleDeleteProperty(propertyId) {
    alert('Êtes-vous sûr de vouloir supprimer ce bien ?');

    try {
      await deleteProperties({ propertyId: propertyId });
      toast.success('Le bien a bien été supprimé');
      await fetchUserPropertiesByMandateId({ userId: session?.user?.id });
    } catch (error) {
      console.error(error);
      toast.error('Une erreur est survenue lors de la suppression du bien');
    }
  }

  function handleDeleteCompany() {
    if (!mandate) {
      return;
    }

    alert('Êtes-vous sûr de vouloir supprimer cette société ?');

    setMandate({
      ...mandate,
      company_name: '',
      siren_number: '',
      company_postal_address: '',
      owner_status: 'Mono-propriétaire',
    });
  }

  function calculateTotalRent() {
    let totalRent = 0;

    if (mandate?.multiple_housings) {
      updatePropertiesByMandateId.forEach((property) => {
        totalRent += property.rent;
      });
    } else {
      totalRent = updatePropertiesByMandateId[0]?.rent;
    }

    if (mandate) {
      setMandate({ ...mandate, total_rent: totalRent });
    }

    return totalRent;
  }

  // Display elements
  // Display elements -> Step 1
  const hideTenantSearch = housingOrRoomRenting.find(
    (item) => item.name === HousingOrRoomRenting.ROOM && item.selected,
  );
  const displayPinelProperty = propertyStates.find(
    (item) => item.name === PropertyStates.NOT_FURNISHED && item.selected,
  );
  const displayFlatSurfaceInput = tenantSearch.find(
    (item) => item.name === TenantSearch.RESEARCHED && item.selected,
  );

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

  function displayCompanyCardDetails(mandate) {
    if (mandate.company_postal_address.trim() === '') {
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
    if (
      userProfile?.postal_address?.trim() === '' ||
      userProfile?.postal_address === null
    ) {
      return <p className="font-semibold text-orangeDK">À compléter</p>;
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
    if (
      signatory?.postal_address?.trim() === '' ||
      signatory?.postal_address === null
    ) {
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

  function displaySubmitButtonText() {
    if (onboardingStep.step === 4 || onboardingStep.step === 6) {
      return 'Consulter le mandat';
    } else if (onboardingStep.step === 5) {
      return "J'ai compris les prochaines étapes";
    } else {
      return 'Valider les informations';
    }
  }

  return (
    <div className="flex flex-col md:px-5">
      <div className="fixed flex w-full overflow-x-scroll border-b bg-white px-5 py-3 2xl:h-screen 2xl:w-fit 2xl:flex-col 2xl:px-0 2xl:pt-10">
        <div className="flex items-center justify-center gap-5 2xl:flex-col 2xl:items-start 2xl:gap-7">
          <div
            className="flex cursor-pointer items-center gap-4"
            // onClick={() => setOnboardingStep((prevState) => ({ ...prevState, step: 1 }))}
            onClick={() => handleOnStepClick(1)}
          >
            <div
              className={`px-[14px] py-[5px] ${
                onboardingStep.step === 1 ? 'bg-greenDK' : 'bg-grayDK'
              } rounded-full text-lg text-white 2xl:text-xl`}
            >
              1
            </div>
            <p
              className={`text-lg 2xl:text-xl ${onboardingStep.step === 1 ? 'text-greenDK' : 'text-grayDK'}`}
            >
              Logement
            </p>
          </div>
          <div
            className="flex cursor-pointer items-center gap-4"
            // onClick={() => setOnboardingStep((prevState) => ({ ...prevState, step: 2 }))}
            onClick={() => handleOnStepClick(2)}
          >
            <div
              className={`px-[14px] py-[5px] ${
                onboardingStep.step === 2 || onboardingStep.step === 2
                  ? 'bg-greenDK'
                  : 'bg-grayDK'
              } rounded-full text-lg text-white 2xl:text-xl`}
            >
              2
            </div>
            <p
              className={`text-lg 2xl:text-xl ${
                onboardingStep.step === 2 || onboardingStep.step === 2
                  ? 'text-greenDK'
                  : 'text-grayDK'
              }`}
            >
              Contact
            </p>
          </div>
          <div
            className="flex cursor-pointer items-center gap-4"
            // onClick={() => setOnboardingStep((prevState) => ({ ...prevState, step: 3 }))}
            onClick={() => handleOnStepClick(3)}
          >
            <div
              className={`px-[14px] py-[5px] ${
                onboardingStep.step === 3 || onboardingStep.step === 3
                  ? 'bg-greenDK'
                  : 'bg-grayDK'
              } rounded-full text-lg text-white 2xl:text-xl`}
            >
              3
            </div>
            <p
              className={`text-lg 2xl:text-xl ${
                onboardingStep.step === 3 || onboardingStep.step === 3
                  ? 'text-greenDK'
                  : 'text-grayDK'
              }`}
            >
              Projet
            </p>
          </div>
          <div
            className="flex cursor-pointer items-center gap-4"
            // onClick={() => setOnboardingStep((prevState) => ({ ...prevState, step: 4 }))}
            onClick={() => handleOnStepClick(4)}
          >
            <div
              className={`px-[14px] py-[5px] ${
                onboardingStep.step === 4 || onboardingStep.step === 4
                  ? 'bg-greenDK'
                  : 'bg-grayDK'
              } rounded-full text-lg text-white 2xl:text-xl`}
            >
              4
            </div>
            <p
              className={`text-lg 2xl:text-xl ${
                onboardingStep.step === 4 || onboardingStep.step === 4
                  ? 'text-greenDK'
                  : 'text-grayDK'
              }`}
            >
              Devis
            </p>
          </div>
          <div>
            <div
              className="flex cursor-pointer items-center gap-4"
              // onClick={() => setOnboardingStep((prevState) => ({ ...prevState, step: 6 }))}
              onClick={() => handleOnStepClick(5)}
            >
              <div
                className={`px-[14px] py-[5px] ${
                  onboardingStep.step === 5 || onboardingStep.step === 6
                    ? 'bg-greenDK'
                    : 'bg-grayDK'
                } rounded-full text-lg text-white 2xl:text-xl`}
              >
                5
              </div>
              <div>
                <p
                  className={`text-lg 2xl:text-xl ${
                    onboardingStep.step === 5 || onboardingStep.step === 6
                      ? 'text-greenDK'
                      : 'text-grayDK'
                  }`}
                >
                  Mandat
                </p>
              </div>
            </div>
            {(onboardingStep.step === 5 || onboardingStep.step === 6) && (
              <div className="ml-14 hidden flex-col items-start gap-1 text-sm 2xl:flex">
                <button
                  onClick={() => handleOnStepClick(5)}
                  className={`${onboardingStep.step === 5 && 'text-greenDK'}`}
                >
                  Prochaines étapes
                </button>
                <button
                  onClick={() => handleOnStepClick(6)}
                  className={`${onboardingStep.step === 6 && 'text-greenDK'}`}
                >
                  Signature du mandat
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-16 pb-20 2xl:ml-[200px] 2xl:mt-0 2xl:border-l">
        <div className="flex flex-col gap-5 p-5 md:gap-10 2xl:min-h-screen 2xl:p-0 2xl:pb-10 2xl:pl-7 2xl:pt-5">
          {onboardingStep.step === 1 && (
            <>
              <p className="text-2xl text-greenDK 2xl:text-4xl">
                Votre logement
              </p>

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
                          className="h-10 w-10 cursor-pointer text-greenDK"
                          aria-hidden="true"
                        />
                        <div className="relative flex w-[150px] items-center">
                          <input
                            className="w-full rounded-full border-grayDK px-5 font-bold"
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
                          className="h-10 w-10 cursor-pointer text-greenDK"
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
                      <input
                        type="text"
                        name="address"
                        placeholder="Adresse du logement"
                        onChange={(e) =>
                          handleChangePropertiesByMandateId(
                            e,
                            updatePropertiesByMandateId[0].property_id,
                          )
                        }
                        // onChange={(e) => setUpdatePropertyForm({ ...updatePropertyForm, address: e.target.value })}
                        value={
                          updatePropertiesByMandateId[0]
                            ? updatePropertiesByMandateId[0].address
                            : ''
                        }
                        className="w-full rounded-full border border-grayDK px-4 py-2"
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
                          onClick={() =>
                            handleChangePropertyNumberOfRooms(
                              updatePropertiesByMandateId[0].property_id,
                              index + 1,
                            )
                          }
                          className={`flex items-center rounded-full border border-dashed border-grayDK px-4 py-2 transition duration-300 ease-in-out hover:border-greenDK hover:bg-[#f0faf8] hover:text-greenDK ${
                            updatePropertiesByMandateId[0]
                              ? Number(
                                  updatePropertiesByMandateId[0]
                                    .number_of_rooms,
                                ) ===
                                index + 1
                                ? 'border-greenDK bg-[#f0faf8] text-greenDK'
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
                  {updatePropertiesByMandateId[0]
                    ? Number(updatePropertiesByMandateId[0].number_of_rooms) >
                        2 && (
                        <div className="space-y-5">
                          <p className="font-semibold sm:leading-none">
                            Souhaitez-vous louer les chambres indi­vi­duellement
                            ?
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
                        enabled={updatePropertiesByMandateId[0]?.pinel}
                        setEnabled={() => {
                          const _updatePropertiesByMandateId =
                            updatePropertiesByMandateId.map((property) => {
                              if (
                                property.property_id ===
                                updatePropertiesByMandateId[0].property_id
                              ) {
                                return { ...property, pinel: !property.pinel };
                              } else {
                                return property;
                              }
                            });
                          setUpdatePropertiesByMandateId(
                            _updatePropertiesByMandateId,
                          );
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
                              updatePropertiesByMandateId[0]
                                ? updatePropertiesByMandateId[0].surface
                                : 0
                            }
                            onChange={(e) => {
                              const _updatePropertiesByMandateId =
                                updatePropertiesByMandateId.map((property) => {
                                  if (
                                    property.property_id ===
                                    updatePropertiesByMandateId[0].property_id
                                  ) {
                                    return {
                                      ...property,
                                      surface: Number(e.target.value),
                                    };
                                  } else {
                                    return property;
                                  }
                                });
                              setUpdatePropertiesByMandateId(
                                _updatePropertiesByMandateId,
                              );
                            }}
                            className={`w-52 rounded-l-full border-l border-greenDK text-2xl`}
                          />

                          <p className="flex items-center rounded-r-full border border-l-0 border-greenDK pl-3 pr-4 text-2xl">
                            m²
                          </p>
                        </div>
                      </div>
                      <div className="space-y-5">
                        <p className="font-semibold sm:leading-none">
                          Quel loyer charges comprises souhaitez-vous appliquer
                          ?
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
                              updatePropertiesByMandateId[0]
                                ? updatePropertiesByMandateId[0].rent
                                : 0
                            }
                            onChange={(e) => {
                              const _updatePropertiesByMandateId =
                                updatePropertiesByMandateId.map((property) => {
                                  if (
                                    property.property_id ===
                                    updatePropertiesByMandateId[0].property_id
                                  ) {
                                    return {
                                      ...property,
                                      rent: Number(e.target.value),
                                    };
                                  } else {
                                    return property;
                                  }
                                });
                              setUpdatePropertiesByMandateId(
                                _updatePropertiesByMandateId,
                              );
                            }}
                            className="w-52 rounded-l-full border-l border-greenDK text-2xl"
                          />

                          <p className="flex items-center rounded-r-full border border-l-0 border-greenDK pl-3 pr-4 text-2xl">
                            {' '}
                            €{' '}
                          </p>
                        </div>
                        <p className="text-lg text-greenDK">
                          Un conseiller dédié vous accompagnera dans la fixation
                          de votre loyer à partir de notre connaissance du
                          marché.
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
                            updatePropertiesByMandateId[0]
                              ? updatePropertiesByMandateId[0].rent
                              : 0
                          }
                          onChange={(e) => {
                            const _updatePropertiesByMandateId =
                              updatePropertiesByMandateId.map((property) => {
                                if (
                                  property.property_id ===
                                  updatePropertiesByMandateId[0].property_id
                                ) {
                                  return {
                                    ...property,
                                    rent: Number(e.target.value),
                                  };
                                } else {
                                  return property;
                                }
                              });
                            setUpdatePropertiesByMandateId(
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
              )}
            </>
          )}
          {onboardingStep.step === 2 && (
            <>
              <p className="text-2xl text-greenDK 2xl:text-4xl">
                Confirmation de vos informations
              </p>
              <div className="flex flex-col gap-5 md:gap-10">
                <div className="space-y-3">
                  <p className="font-semibold sm:leading-none">Prénom</p>
                  <input
                    className="w-full rounded-full border border-grayDK px-4 py-2"
                    name="first_name"
                    onChange={handleChangeUserProfile}
                    value={userProfile?.first_name || ''}
                  />
                </div>
                <div className="space-y-3">
                  <p className="font-semibold sm:leading-none">Nom</p>
                  <input
                    className="w-full rounded-full border border-grayDK px-4 py-2"
                    name="last_name"
                    onChange={handleChangeUserProfile}
                    value={userProfile?.last_name || ''}
                  />
                </div>
                <div className="space-y-3">
                  <p className="font-semibold sm:leading-none">
                    Numéro de téléphone
                  </p>
                  <input
                    type="tel"
                    name="phone_number"
                    onChange={handleChangeUserProfile}
                    value={userProfile?.phone_number || ''}
                    className="w-full rounded-full border border-grayDK px-4 py-2"
                  />
                </div>
                <div className="space-y-3">
                  <p className="font-semibold sm:leading-none">Adresse email</p>
                  <input
                    className="w-full rounded-full border border-grayDK px-4 py-2"
                    name="email"
                    onChange={handleChangeUserProfile}
                    value={userProfile?.email || ''}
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
                        setUserProfile({
                          ...userProfile,
                          receive_newsletter: !userProfile.receive_newsletter,
                        });
                      }
                    }}
                    className="cursor-pointer border-2 border-greenDK p-3 text-greenDK outline-none"
                  />
                  <label
                    htmlFor="receive_newsletter"
                    className="cursor-pointer"
                  >
                    Je souhaite recevoir des mails d'informations liées à
                    l’actualité immobilière de la part de DreamKeys.
                  </label>
                </div>
              </div>
            </>
          )}
          {onboardingStep.step === 3 && (
            <>
              {/* {userProfile.multiple_housings && ( */}
              {mandate?.multiple_housings && (
                <>
                  <div className="flex flex-col gap-3">
                    <p className="text-2xl text-greenDK 2xl:text-4xl">
                      Décrivez-nous les logements
                    </p>
                    <p className="text-xl">
                      Veuillez compléter les informations essentielles sur les
                      différents logements.
                    </p>
                  </div>

                  <div className="space-y-5">
                    {updatePropertiesByMandateId.map((property, index) => (
                      <div className="rounded-[8px] p-5 shadow-shadowDK">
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
                                className="h-8 w-8 cursor-pointer text-grayDK"
                                onClick={() =>
                                  setDisplayPropertiesForms({
                                    ...displayPropertiesForms,
                                    [property.property_id]:
                                      !displayPropertiesForms[
                                        property.property_id
                                      ],
                                  })
                                }
                              />
                            )}
                            <TrashIcon
                              className="h-8 w-8 cursor-pointer text-grayDK"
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
                                    className="w-full rounded-full border border-grayDK px-4 py-2"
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
                                      className={`flex items-center rounded-full border border-dashed border-grayDK px-4 py-2 transition duration-300 ease-in-out hover:border-greenDK hover:bg-[#f0faf8] hover:text-greenDK ${
                                        Number(property.number_of_rooms) ===
                                        index + 1
                                          ? 'border-greenDK bg-[#f0faf8] text-greenDK'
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
                                      const _updatePropertiesByMandateId =
                                        updatePropertiesByMandateId.map(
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
                                      setUpdatePropertiesByMandateId(
                                        _updatePropertiesByMandateId,
                                      );
                                    }}
                                    className={`text-md w-52 rounded-l-full border-l border-greenDK`}
                                  />

                                  <p className="text-md flex items-center rounded-r-full border border-l-0 border-greenDK pl-3 pr-4">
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
                                      const _updatePropertiesByMandateId =
                                        updatePropertiesByMandateId.map(
                                          (updateProperty) => {
                                            if (
                                              updateProperty.property_id ===
                                              property.property_id
                                            ) {
                                              return {
                                                ...updateProperty,
                                                furnished:
                                                  PropertyStates.FURNISHED,
                                              };
                                            } else {
                                              return updateProperty;
                                            }
                                          },
                                        );
                                      setUpdatePropertiesByMandateId(
                                        _updatePropertiesByMandateId,
                                      );
                                    }}
                                    className={`flex items-center rounded-full border border-dashed border-grayDK px-4 py-2 transition duration-300 ease-in-out hover:border-greenDK hover:bg-[#f0faf8] hover:text-greenDK ${
                                      property.furnished ===
                                      PropertyStates.FURNISHED
                                        ? 'border-greenDK bg-[#f0faf8] text-greenDK'
                                        : ''
                                    }`}
                                  >
                                    Oui
                                  </button>
                                  <button
                                    onClick={() => {
                                      const _updatePropertiesByMandateId =
                                        updatePropertiesByMandateId.map(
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
                                      setUpdatePropertiesByMandateId(
                                        _updatePropertiesByMandateId,
                                      );
                                    }}
                                    className={`flex items-center rounded-full border border-dashed border-grayDK px-4 py-2 transition duration-300 ease-in-out hover:border-greenDK hover:bg-[#f0faf8] hover:text-greenDK ${
                                      property.furnished ===
                                      PropertyStates.NOT_FURNISHED
                                        ? 'border-greenDK bg-[#f0faf8] text-greenDK'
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
                                      const _updatePropertiesByMandateId =
                                        updatePropertiesByMandateId.map(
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
                                      setUpdatePropertiesByMandateId(
                                        _updatePropertiesByMandateId,
                                      );

                                      calculateTotalRent();
                                    }}
                                    className={`text-md w-52 rounded-l-full border-l border-greenDK`}
                                  />

                                  <p className="text-md flex items-center rounded-r-full border border-l-0 border-greenDK pl-3 pr-4">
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
                                      const _updatePropertiesByMandateId =
                                        updatePropertiesByMandateId.map(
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
                                      setUpdatePropertiesByMandateId(
                                        _updatePropertiesByMandateId,
                                      );
                                    }}
                                    className={`flex items-center rounded-full border border-dashed border-grayDK px-4 py-2 transition duration-300 ease-in-out hover:border-greenDK hover:bg-[#f0faf8] hover:text-greenDK ${
                                      property.tenant_search ===
                                      TenantSearch.RESEARCHED
                                        ? 'border-greenDK bg-[#f0faf8] text-greenDK'
                                        : ''
                                    }`}
                                  >
                                    Oui
                                  </button>
                                  <button
                                    onClick={() => {
                                      const _updatePropertiesByMandateId =
                                        updatePropertiesByMandateId.map(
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
                                      setUpdatePropertiesByMandateId(
                                        _updatePropertiesByMandateId,
                                      );
                                    }}
                                    className={`flex items-center rounded-full border border-dashed border-grayDK px-4 py-2 transition duration-300 ease-in-out hover:border-greenDK hover:bg-[#f0faf8] hover:text-greenDK ${
                                      property.tenant_search ===
                                      TenantSearch.NOT_RESEARCHED
                                        ? 'border-greenDK bg-[#f0faf8] text-greenDK'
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
                                    !displayPropertiesForms[
                                      property.property_id
                                    ],
                                });
                              }}
                              className="rounded-full border border-greenDK px-4 py-2 text-greenDK hover:bg-greenDK hover:text-white"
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
                      className="h-10 w-10 text-greenDK"
                      aria-hidden="true"
                    />
                    <p className="">Ajouter un logement</p>
                  </button>
                </>
              )}
              <div className="flex flex-col gap-3">
                <p className="text-2xl text-greenDK 2xl:text-4xl">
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
                        handleOnSelectableCardClick(
                          'housingAvailability',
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
                  className="w-full cursor-pointer rounded-full border border-grayDK"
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
                  Pour votre location / gestion, quel facteur est déterminant
                  pour vous ?
                </p>
                <div className="">
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="most_important_factor"
                      id="save_time"
                      className="cursor-pointer checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK"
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
                      className="cursor-pointer checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK"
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
                      className="cursor-pointer checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK"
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
                      className="cursor-pointer checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK"
                      value="Le conseil / l'expertise (loyer, encadrement, Pinel, échanges avec un conseiller)"
                      onChange={handleChangeMandate}
                      checked={
                        mandate?.most_important_factor ===
                        "Le conseil / l'expertise (loyer, encadrement, Pinel, échanges avec un conseiller)"
                      }
                    />
                    <label htmlFor="advice" className="cursor-pointer">
                      Le conseil / l'expertise (loyer, encadrement, Pinel,
                      échanges avec un conseiller)
                    </label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="most_important_factor"
                      id="tranquility"
                      className="cursor-pointer checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK"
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
                      className="cursor-pointer checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK"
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
                  Souhaitez-vous donner des informations supplémentaires sur
                  votre projet ?
                </p>
                <textarea
                  className="w-full rounded-[8px] border border-grayDK px-4 py-2"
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
                  className="w-full cursor-pointer rounded-full border border-grayDK"
                  onChange={handleChange}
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
                {userProfile?.hear_about_dreamkeys ===
                  HearAboutDreamkeys.OTHER && (
                  <textarea
                    className="w-full rounded-[8px] border border-grayDK px-4 py-2"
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
                      className="rounded-full border border-grayDK px-4 py-2"
                    />
                  )}
                </div>
                {/* {userProfile?.promotionnal_code && <p>La réduction sera visible sur vos prochaines factures.</p>} */}
              </div>
            </>
          )}
          {onboardingStep.step === 4 && (
            <>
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
                    L'estimation des montants est basée sur les loyers
                    renseignés à{' '}
                    <span
                      onClick={() => handleOnStepClick(3)}
                      className="cursor-pointer text-greenDK"
                    >
                      l'étape 3
                    </span>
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
                    updatePropertiesByMandateId.map((property, index) => (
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
                                updatePropertiesByMandateId.map(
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
                              setUpdatePropertiesByMandateId(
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
                        {updatePropertiesByMandateId[0].address}
                      </p>
                      <div className="flex">
                        <input
                          id="rent"
                          name="rent"
                          type="number"
                          placeholder="820"
                          step="50"
                          min="100"
                          value={updatePropertiesByMandateId[0].rent}
                          onChange={(e) => {
                            const _updatePropertiesByMandateId =
                              updatePropertiesByMandateId.map(
                                (updateProperty) => {
                                  if (
                                    updateProperty.property_id ===
                                    updatePropertiesByMandateId[0].property_id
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
                            setUpdatePropertiesByMandateId(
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
                />
              </div>
              <div className="bg-greenDK/[0.2] p-5 text-center text-xl text-greenDK">
                <p>Tous nos frais sont déductibles des impôts.</p>
              </div>
            </>
          )}
          {onboardingStep.step === 5 && (
            <>
              <div className="flex flex-col gap-3 text-center md:text-left">
                <p className="text-2xl text-greenDK 2xl:text-4xl">
                  Découvrez les prochaines étapes avec DreamKeys
                </p>
                <p className="text-xl">
                  Voici la suite du process, si vous décidez de signer votre
                  mandat avec DreamKeys.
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
                      Vous ne payez rien avant l’emménagement de votre
                      locataire.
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
                      Un conseiller fait le point avec vous sur votre projet et
                      les modalités pratiques (remise des clés, etc.)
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
                      DreamKeys pré-sélectionne pour vous les meilleurs profils,
                      et vous faites le choix final !
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
          {onboardingStep.step === 6 && (
            <>
              <div className="flex flex-col gap-3">
                <p className="text-2xl text-greenDK 2xl:text-4xl">
                  Complétez les informations de votre mandat DreamKeys
                </p>
                <p className="text-xl">
                  Nous générons un mandat que vous pourrez consulter et signer
                  en ligne.
                </p>
              </div>

              <div className="space-y-5">
                <h2 className="text-xl 2xl:text-3xl">Propriétaire(s)</h2>
                <p className="font-semibold sm:leading-none">
                  Quel est votre statut ?
                </p>
                <div className="flex items-center gap-3 sm:gap-5">
                  <div className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="owner_status"
                      id="mono_propriétaire"
                      className="cursor-pointer checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK"
                      value="Mono-propriétaire"
                      onChange={handleChangeMandate}
                      checked={mandate?.owner_status === 'Mono-propriétaire'}
                    />
                    <label
                      htmlFor="mono_propriétaire"
                      className="cursor-pointer"
                    >
                      Mono-propriétaire
                    </label>
                  </div>
                  <div className="flex items-center gap-2 opacity-50">
                    <input
                      type="radio"
                      name="owner_status"
                      id="indivision"
                      className="checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK"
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
                      className="cursor-pointer checked:bg-greenDK hover:text-greenDK focus:text-greenDK focus:ring-greenDK"
                      value="Société"
                      onChange={handleChangeMandate}
                      checked={mandate?.owner_status === 'Société'}
                    />
                    <label htmlFor="company" className="cursor-pointer">
                      Société
                    </label>
                  </div>
                </div>
                {mandate?.owner_status === 'Société' && (
                  <div className="rounded-[8px] p-5 shadow-shadowDK">
                    <div className="flex items-center justify-between text-lg">
                      <p className="text-greenDK">Société</p>

                      {!displayCompanyForm &&
                        displayCompanyCardDetails(mandate)}

                      <div className="flex items-center gap-2">
                        {!displayCompanyForm && (
                          <PencilSquareIcon
                            className="h-8 w-8 cursor-pointer text-grayDK"
                            onClick={() =>
                              setDisplayCompanyForm(!displayCompanyForm)
                            }
                          />
                        )}
                        <TrashIcon
                          className="h-8 w-8 cursor-pointer text-grayDK"
                          onClick={handleDeleteCompany}
                        />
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
                                className="w-full rounded-full border border-grayDK px-4 py-2"
                              />
                            </div>
                          </div>
                          <div className="space-y-3">
                            <p className="font-semibold sm:leading-none">
                              SIREN
                            </p>
                            <div className="space-y-2">
                              <input
                                type="text"
                                name="siren_number"
                                placeholder="362 521 879"
                                onChange={handleChangeMandate}
                                value={mandate?.siren_number}
                                className="w-full rounded-full border border-grayDK px-4 py-2"
                              />
                            </div>
                          </div>
                          <div className="space-y-3">
                            <p className="font-semibold sm:leading-none">
                              Adresse postale
                            </p>
                            <div className="space-y-2">
                              <input
                                type="text"
                                name="company_postal_address"
                                onChange={handleChangeMandate}
                                value={mandate?.company_postal_address}
                                className="w-full rounded-full border border-grayDK px-4 py-2"
                              />
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => {
                            updateUserMandate();
                            setDisplayCompanyForm(!displayCompanyForm);
                          }}
                          className="rounded-full border border-greenDK px-4 py-2 text-greenDK hover:bg-greenDK hover:text-white"
                        >
                          Enregistrer la société
                        </button>
                      </>
                    )}
                  </div>
                )}
                <div className="rounded-[8px] p-5 shadow-shadowDK">
                  <div className="flex flex-col items-center justify-between text-lg sm:flex-row">
                    <p className="text-greenDK">N°1</p>

                    {!displayMainSignatoryForm &&
                      displayMainSignatoryCardDetails()}

                    <div className="flex items-center gap-2">
                      {!displayCompanyForm && (
                        <PencilSquareIcon
                          className="h-8 w-8 cursor-pointer text-grayDK"
                          onClick={() =>
                            setDisplayMainSignatoryForm(
                              !displayMainSignatoryForm,
                            )
                          }
                        />
                      )}
                    </div>
                  </div>
                  {displayMainSignatoryForm && (
                    <>
                      <div className="flex flex-col gap-5 py-5">
                        <div className="space-y-3">
                          <p className="font-semibold sm:leading-none">
                            Prénom
                          </p>
                          <div className="space-y-2">
                            <input
                              type="text"
                              name="first_name"
                              placeholder="Charles"
                              onChange={handleChangeUserProfile}
                              value={userProfile?.first_name || ''}
                              className="w-full rounded-full border border-grayDK px-4 py-2"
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
                              value={userProfile?.last_name || ''}
                              className="w-full rounded-full border border-grayDK px-4 py-2"
                            />
                          </div>
                        </div>
                        <div className="space-y-3">
                          <p className="font-semibold sm:leading-none">
                            Adresse email
                          </p>
                          <div className="space-y-2">
                            <input
                              name="email"
                              onChange={handleChangeUserProfile}
                              value={userProfile?.email || ''}
                              disabled={true}
                              className="w-full rounded-full border border-grayDK bg-grayDK/[0.3] px-4 py-2"
                            />
                            <p className="text-sm">
                              L'adresse e-mail du premier signataire doit être
                              la même que celle renseignée par le propriétaire à{' '}
                              <span
                                onClick={() => handleOnStepClick(2)}
                                className="cursor-pointer text-greenDK"
                              >
                                l'étape 2 : contact.
                              </span>
                            </p>
                          </div>
                        </div>
                        <div className="space-y-3">
                          <p className="font-semibold sm:leading-none">
                            Adresse postale
                          </p>
                          <div className="space-y-2">
                            <input
                              type="text"
                              name="postal_address"
                              onChange={handleChangeUserProfile}
                              value={userProfile?.postal_address || ''}
                              className={`${
                                userProfile?.postal_address?.trim()?.length ===
                                  0 || userProfile?.postal_address === null
                                  ? 'border border-red-500'
                                  : 'border border-grayDK'
                              } w-full rounded-full px-4 py-2`}
                            />
                            {(userProfile?.postal_address?.trim()?.length ===
                              0 ||
                              userProfile?.postal_address === null) && (
                              <p className="text-sm text-red-500">
                                Merci d'indiquer une adresse valide.
                              </p>
                            )}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          updateUserProfile();
                          setDisplayMainSignatoryForm(
                            !displayMainSignatoryForm,
                          );
                        }}
                        className="rounded-full border border-greenDK px-4 py-2 text-greenDK hover:bg-greenDK hover:text-white"
                      >
                        Enregistrer le signataire
                      </button>
                    </>
                  )}
                </div>

                <div className="space-y-5">
                  {updateSignatoriesByMandateId.map((signatory, index) => (
                    <div
                      className="rounded-[8px] p-5 shadow-shadowDK"
                      key={`mandate-${signatory.mandate_id}-signatory-${signatory.id}`}
                    >
                      <div className="flex flex-col items-center justify-between text-lg sm:flex-row">
                        <p className="text-greenDK">
                          N°{index === 0 ? '1' : index + 1}
                        </p>

                        {!displaySignatoriesForms[signatory.id] &&
                          displaySignatoryCardDetails(signatory)}

                        <div className="flex items-center gap-2">
                          {!displaySignatoriesForms[signatory.id] && (
                            <PencilSquareIcon
                              className="h-8 w-8 cursor-pointer text-grayDK"
                              onClick={() =>
                                setDisplaySignatoriesForms({
                                  ...displaySignatoriesForms,
                                  [signatory.id]:
                                    !displaySignatoriesForms[signatory.id],
                                })
                              }
                            />
                          )}
                          <TrashIcon
                            className="h-8 w-8 cursor-pointer text-grayDK"
                            onClick={() => handleDeleteSignatory(signatory.id)}
                          />
                        </div>
                      </div>
                      {displaySignatoriesForms[signatory.id] && (
                        <>
                          <div className="flex flex-col gap-5 py-5">
                            <div className="space-y-3">
                              <p className="font-semibold sm:leading-none">
                                Prénom
                              </p>

                              <div className="space-y-2">
                                <input
                                  type="text"
                                  name="first_name"
                                  placeholder="Charles"
                                  onChange={(e) =>
                                    handleChangeSignatoriesByMandateId(
                                      e,
                                      signatory.id,
                                    )
                                  }
                                  value={signatory.first_name}
                                  className="w-full rounded-full border border-grayDK px-4 py-2"
                                />
                              </div>
                            </div>
                            <div className="space-y-3">
                              <p className="font-semibold sm:leading-none">
                                Nom
                              </p>
                              <div className="space-y-2">
                                <input
                                  type="text"
                                  name="last_name"
                                  placeholder="Dupont"
                                  onChange={(e) =>
                                    handleChangeSignatoriesByMandateId(
                                      e,
                                      signatory.id,
                                    )
                                  }
                                  value={signatory.last_name}
                                  className="w-full rounded-full border border-grayDK px-4 py-2"
                                />
                              </div>
                            </div>
                            <div className="space-y-3">
                              <p className="font-semibold sm:leading-none">
                                Adresse email
                              </p>
                              <div className="space-y-2">
                                <input
                                  name="email"
                                  onChange={(e) =>
                                    handleChangeSignatoriesByMandateId(
                                      e,
                                      signatory.id,
                                    )
                                  }
                                  value={signatory.email}
                                  className="w-full rounded-full border border-grayDK px-4 py-2"
                                />
                              </div>
                            </div>
                            <div className="space-y-3">
                              <p className="font-semibold sm:leading-none">
                                Adresse postale
                              </p>
                              <div className="space-y-2">
                                <input
                                  type="text"
                                  name="postal_address"
                                  onChange={(e) =>
                                    handleChangeSignatoriesByMandateId(
                                      e,
                                      signatory.id,
                                    )
                                  }
                                  value={signatory.postal_address}
                                  className="w-full rounded-full border border-grayDK px-4 py-2"
                                />
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => {
                              updateMandateSignatories();
                              setDisplaySignatoriesForms({
                                ...displaySignatoriesForms,
                                [signatory.id]:
                                  !displaySignatoriesForms[signatory.id],
                              });
                            }}
                            className="rounded-full border border-greenDK px-4 py-2 text-greenDK hover:bg-greenDK hover:text-white"
                          >
                            Enregistrer le signataire
                          </button>
                        </>
                      )}
                    </div>
                  ))}
                </div>

                <button
                  className="flex items-center space-x-1"
                  onClick={createMandateSignatories}
                >
                  <PlusCircleIcon
                    className="h-10 w-10 text-greenDK"
                    aria-hidden="true"
                  />
                  <p className="">Ajouter un signataire</p>
                </button>
              </div>
              <hr />

              <div className="space-y-5">
                <h2 className="text-xl 2xl:text-3xl">Désignation des biens</h2>

                <div className="space-y-5">
                  {updatePropertiesByMandateId.map((property, index) => (
                    <div className="rounded-[8px] p-5 shadow-shadowDK">
                      <div
                        className="flex flex-col items-center justify-between gap-3 text-lg sm:flex-row"
                        key={`housing-${property.property_id}`}
                      >
                        <p className="text-greenDK">N°{index + 1}</p>
                        {/* {!displayPropertiesForms[property.property_id] && <p className="text-lg">À compléter</p>} */}

                        {!displayPropertiesForms[property.property_id] &&
                          displayPropertyCardDetails(property)}

                        <div className="flex items-center gap-2">
                          {!displayPropertiesForms[property.property_id] && (
                            <PencilSquareIcon
                              className="h-8 w-8 cursor-pointer text-grayDK"
                              onClick={() =>
                                setDisplayPropertiesForms({
                                  ...displayPropertiesForms,
                                  [property.property_id]:
                                    !displayPropertiesForms[
                                      property.property_id
                                    ],
                                })
                              }
                            />
                          )}
                          <TrashIcon
                            className="h-8 w-8 cursor-pointer text-grayDK"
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
                                  className="w-full rounded-full border border-grayDK px-4 py-2"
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
                                    className={`flex items-center rounded-full border border-dashed border-grayDK px-4 py-2 transition duration-300 ease-in-out hover:border-greenDK hover:bg-[#f0faf8] hover:text-greenDK ${
                                      Number(property.number_of_rooms) ===
                                      index + 1
                                        ? 'border-greenDK bg-[#f0faf8] text-greenDK'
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
                                    const _updatePropertiesByMandateId =
                                      updatePropertiesByMandateId.map(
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
                                    setUpdatePropertiesByMandateId(
                                      _updatePropertiesByMandateId,
                                    );
                                  }}
                                  className={`text-md w-52 rounded-l-full border-l border-greenDK`}
                                />

                                <p className="text-md flex items-center rounded-r-full border border-l-0 border-greenDK pl-3 pr-4">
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
                                    const _updatePropertiesByMandateId =
                                      updatePropertiesByMandateId.map(
                                        (updateProperty) => {
                                          if (
                                            updateProperty.property_id ===
                                            property.property_id
                                          ) {
                                            return {
                                              ...updateProperty,
                                              furnished:
                                                PropertyStates.FURNISHED,
                                            };
                                          } else {
                                            return updateProperty;
                                          }
                                        },
                                      );
                                    setUpdatePropertiesByMandateId(
                                      _updatePropertiesByMandateId,
                                    );
                                  }}
                                  className={`flex items-center rounded-full border border-dashed border-grayDK px-4 py-2 transition duration-300 ease-in-out hover:border-greenDK hover:bg-[#f0faf8] hover:text-greenDK ${
                                    property.furnished ===
                                    PropertyStates.FURNISHED
                                      ? 'border-greenDK bg-[#f0faf8] text-greenDK'
                                      : ''
                                  }`}
                                >
                                  Oui
                                </button>
                                <button
                                  onClick={() => {
                                    const _updatePropertiesByMandateId =
                                      updatePropertiesByMandateId.map(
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
                                    setUpdatePropertiesByMandateId(
                                      _updatePropertiesByMandateId,
                                    );
                                  }}
                                  className={`flex items-center rounded-full border border-dashed border-grayDK px-4 py-2 transition duration-300 ease-in-out hover:border-greenDK hover:bg-[#f0faf8] hover:text-greenDK ${
                                    property.furnished ===
                                    PropertyStates.NOT_FURNISHED
                                      ? 'border-greenDK bg-[#f0faf8] text-greenDK'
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
                                    const _updatePropertiesByMandateId =
                                      updatePropertiesByMandateId.map(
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
                                    setUpdatePropertiesByMandateId(
                                      _updatePropertiesByMandateId,
                                    );

                                    calculateTotalRent();
                                  }}
                                  className={`text-md w-52 rounded-l-full border-l border-greenDK`}
                                />

                                <p className="text-md flex items-center rounded-r-full border border-l-0 border-greenDK pl-3 pr-4">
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
                                    const _updatePropertiesByMandateId =
                                      updatePropertiesByMandateId.map(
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
                                    setUpdatePropertiesByMandateId(
                                      _updatePropertiesByMandateId,
                                    );
                                  }}
                                  className={`flex items-center rounded-full border border-dashed border-grayDK px-4 py-2 transition duration-300 ease-in-out hover:border-greenDK hover:bg-[#f0faf8] hover:text-greenDK ${
                                    property.tenant_search ===
                                    TenantSearch.RESEARCHED
                                      ? 'border-greenDK bg-[#f0faf8] text-greenDK'
                                      : ''
                                  }`}
                                >
                                  Oui
                                </button>
                                <button
                                  onClick={() => {
                                    const _updatePropertiesByMandateId =
                                      updatePropertiesByMandateId.map(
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
                                    setUpdatePropertiesByMandateId(
                                      _updatePropertiesByMandateId,
                                    );
                                  }}
                                  className={`flex items-center rounded-full border border-dashed border-grayDK px-4 py-2 transition duration-300 ease-in-out hover:border-greenDK hover:bg-[#f0faf8] hover:text-greenDK ${
                                    property.tenant_search ===
                                    TenantSearch.NOT_RESEARCHED
                                      ? 'border-greenDK bg-[#f0faf8] text-greenDK'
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
                            className="rounded-full border border-greenDK px-4 py-2 text-greenDK hover:bg-greenDK hover:text-white"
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
                    className="h-10 w-10 text-greenDK"
                    aria-hidden="true"
                  />
                  <p className="">Ajouter un logement</p>
                </button>
              </div>

              <hr />

              <div className="space-y-5">
                <h2 className="text-xl 2xl:text-3xl">Offre choisie</h2>

                <div className="grid gap-5 sm:grid-cols-3">
                  <TenantSearchService
                    handleChange={handleChangeMandate}
                    mandate={mandate}
                    shortVersion
                  />
                  <CompleteRentalManagementService
                    handleChange={handleChangeMandate}
                    mandate={mandate}
                    shortVersion
                  />
                  <UnpaidRentInsurance
                    handleChange={handleChangeMandate}
                    mandate={mandate}
                    shortVersion
                  />
                </div>
                <div className="bg-greenDK/[0.2] p-5 text-center text-xl text-greenDK">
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
                        onChange={() =>
                          setMandate({
                            ...mandate,
                            execute_contract: !mandate.execute_contract,
                          })
                        }
                        className="cursor-pointer border-2 border-greenDK p-2 text-greenDK outline-none"
                      />
                      <label
                        htmlFor="execute_contract"
                        className="cursor-pointer"
                      >
                        Faire exécuter le contrat sans attendre l'issue du
                        délais de rétraction de 14 jours
                      </label>
                    </div>
                    <p className="ml-7 text-xs italic sm:text-sm">
                      Si vous souhaitez bénéficier de ce délai de rétractation,
                      les prestations du contrat ne commenceront qu'après 14
                      jours. Les services de reportage photo et la mise en ligne
                      de l'annonce ne pourront pas être effectués pendant ce
                      temps. Aussi, si vous souhaitez renoncer à ce délai de
                      rétractation, vous pourrez prévenir votre agent DreamKeys
                      par mail.
                    </p>
                  </div>
                )}
              </div>
            </>
          )}
          {onboardingStep.step === 7 && (
            <>
              <p className="text-2xl text-greenDK 2xl:text-4xl">
                Votre demande de devis a bien été envoyée
              </p>
              <p className="text-lg 2xl:text-xl">
                Vous allez être recontacté pour faire le point sur votre projet.
              </p>
              <button
                onClick={() => router.push('/user/owner')}
                className="w-fit rounded-full  bg-greenDK px-6 py-4 text-lg text-white"
              >
                Revenir à l'accueil
              </button>
            </>
          )}
          <div className="fixed bottom-0 left-0 z-40 flex h-20 w-full items-center gap-5 border-t  bg-white pl-5 lg:left-60 2xl:left-[473px]">
            {onboardingStep.step > 1 && (
              <button
                onClick={() =>
                  setOnboardingStep((prevState) => ({
                    ...prevState,
                    step: prevState.step - 1,
                  }))
                }
                className="rounded-full border border-grayDK px-4 py-2 text-grayDK"
              >
                Retour
              </button>
            )}

            {onboardingStep.step === 6 && (
              <>
                <button
                  onClick={() => setOpenContactModal(true)}
                  className="hidden rounded-full border border-greenDK px-4 py-2 text-greenDK sm:block"
                >
                  Contacter un conseiller DreamKeys
                </button>
              </>
            )}

            {onboardingStep.step < 7 && (
              <button
                onClick={handleSubmit}
                className="rounded-full bg-greenDK px-4 py-2 text-white"
              >
                {displaySubmitButtonText()}
              </button>
            )}
          </div>
        </div>
      </div>
      <ContactModal
        openContactModal={openContactModal}
        setOpenContactModal={() => setOpenContactModal(!openContactModal)}
      />
    </div>
  );
}

// Secial needs solutions
function ExpatriateSolution() {
  return (
    <div>
      <p className="font-semibold">DreamKeys s'adapte à vos besoins:</p>
      <div className="flex items-center gap-2">
        <CheckIcon className="h-5 w-5 text-greenDK" />
        <p>Communication facilitée par mail et WhatsApp</p>
      </div>
      <div className="flex items-center gap-2">
        <CheckIcon className="h-5 w-5 text-greenDK" />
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
        <CheckIcon className="h-5 w-5 text-greenDK" />
        <p>Évitez d’être dérangé.e pendant votre déménagement</p>
      </div>
      <div className="flex items-center gap-2">
        <CheckIcon className="h-5 w-5 text-greenDK" />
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
        <CheckIcon className="h-5 w-5 text-greenDK" />
        <p>Évitez la vacance locative grâce aux visites 360°</p>
      </div>
      <div className="flex items-center gap-2">
        <CheckIcon className="h-5 w-5 text-greenDK" />
        <p>Des offres adaptées pour préserver votre rentabilité</p>
      </div>
      <div className="flex items-center gap-2">
        <CheckIcon className="h-5 w-5 text-greenDK" />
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
        <CheckIcon className="h-5 w-5 text-greenDK" />
        <p>Recherche de locataires dès la pré-livraison</p>
      </div>
      <div className="flex items-center gap-2">
        <CheckIcon className="h-5 w-5 text-greenDK" />
        <p>
          Des experts formés aux plafonds de loyer et aux plafonds de ressources
          des locataires
        </p>
      </div>
    </div>
  );
}

// Quote services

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
function UnpaidRentInsurance({ handleChange, mandate, shortVersion = false }) {
  const [setMandate] = useMandateStore((state) => [state.setMandate]);

  useEffect(() => {
    if (mandate.quote_complete_rental_management_service === 'STANDARD') {
      return;
    } else if (mandate.quote_complete_rental_management_service === 'PREMIUM') {
      return;
    } else if (
      mandate.quote_complete_rental_management_service === 'NON CHOISI'
    ) {
      setMandate({
        ...mandate,
        quote_unpaid_rent_insurance_service: 'NON CHOISI',
      });
    }
    console.log(
      'quote_complete_rental_management_service: ',
      mandate.quote_complete_rental_management_service,
    );
    console.log(
      'quote_unpaid_rent_insurance_service: ',
      mandate.quote_unpaid_rent_insurance_service,
    );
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
