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
import { OnboardingRoutes } from '../onboarding-layout';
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
import { ModalCompleteRentalManagementService } from '../../fiscalite/modal-complete-rental-management-service';
import { ContactModal } from '@/components/ui/custom/modals/contact-modal';

export function OnboardingEndPage({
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
  const [openContactModal, setOpenContactModal] = useState(false);

  useEffect(() => {
    console.log('Profile user profile: ', userProfile);
  }, [userProfile]);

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
          <p className="text-2xl text-greenDK 2xl:text-4xl">
            Votre inscription a bien été envoyée
          </p>
          <p className="text-lg 2xl:text-xl">
            Vous allez être recontacté pour faire le point sur votre projet.
          </p>
          <p className="text-lg 2xl:text-xl">
            Puis nous vous donnerons accès à votre dashboard
          </p>
          <Link
            href="/"
            className="w-fit rounded-full  bg-greenDK px-6 py-4 text-lg text-white"
          >
            Revenir à l'accueil
          </Link>

          <div className="fixed bottom-0 left-0 z-40 flex h-20 w-full items-center gap-5 border-t  bg-white pl-5 lg:left-60 2xl:left-[473px]">
            {/* <Link href={OnboardingRoutes.MANDATE_NEXT_STEPS} className="px-4 py-2 border border-grayDK text-grayDK rounded-full">
              Retour
            </Link> */}
            <button
              onClick={() => setOpenContactModal(true)}
              className="hidden rounded-full border border-greenDK px-4 py-2 text-greenDK sm:block"
            >
              Contacter un conseiller DreamKeys
            </button>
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
