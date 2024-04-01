"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";

import { Profile } from "@/lib/ProfileUtils";

import { updateUserProfileByUserId } from "@/services/client/profile-service";
import { Properties, createProperties, updateProperties } from "@/services/client/properties-service";
import { updateMandate } from "@/services/client/mandates-legacy-service";
import { INITIAL_CREATE_PROPERTY_FORM_VALUE } from "@/components/views/properties/create-property-form";
import { OnboardingRoutes } from "../onboarding-layout";

export function OnboardingContactPage({ session, profile, lastProfileMandate, properties }) {
  const router = useRouter();

  const [userProfile, setUserProfile] = useState<Profile | null>(profile);
  const [mandate, setMandate] = useState(lastProfileMandate);
  const [userPropertiesByMandateId, setUserPropertiesByMandateId] = useState<Properties["Row"][]>(properties);
  const [createPropertyForm, setCreatePropertyForm] = useState<Properties["Insert"]>({
    ...INITIAL_CREATE_PROPERTY_FORM_VALUE,
  });

  useEffect(() => {
    console.log("Profile user profile: ", userProfile);
  }, [userProfile]);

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
        `Une erreur est survenue lors de la mise à jour de vos informations. Veuillez réessayer ou contacter nos équipes: +33 1 84 60 06 06.`,
      );
    }
  }

  return (
    <div className="flex flex-col">
      <div className="mt-16 pb-20 2xl:ml-[200px] 2xl:mt-0 2xl:border-l">
        <div className="flex flex-col gap-5 p-5 md:gap-10 2xl:min-h-screen 2xl:p-0 2xl:pb-10 2xl:pl-7 2xl:pt-5">
          <p className="text-2xl text-greenDK 2xl:text-4xl">Confirmation de vos informations</p>

          <div className="flex flex-col gap-5 md:gap-10">
            <div className="space-y-3">
              <p className="font-semibold sm:leading-none">Prénom</p>
              <input
                className="w-full rounded-full border border-grayDK px-4 py-2"
                name="first_name"
                onChange={handleChangeUserProfile}
                value={userProfile?.first_name || ""}
              />
            </div>
            <div className="space-y-3">
              <p className="font-semibold sm:leading-none">Nom</p>
              <input
                className="w-full rounded-full border border-grayDK px-4 py-2"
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
                className="w-full rounded-full border border-grayDK px-4 py-2"
              />
            </div>
            <div className="space-y-3">
              <p className="font-semibold sm:leading-none">Adresse email</p>
              <input
                className="w-full rounded-full border border-grayDK px-4 py-2"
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
                className="cursor-pointer border-2 border-greenDK p-3 text-greenDK outline-none"
              />
              <label htmlFor="receive_newsletter" className="cursor-pointer">
                Je souhaite recevoir des mails d'informations liées à l’actualité immobilière de la part de DreamKeys.
              </label>
            </div>
          </div>

          <div className="fixed bottom-0 left-0 z-40 flex h-20 w-full items-center gap-5 border-t  bg-white pl-5 lg:left-60 2xl:left-[473px]">
            <Link href={OnboardingRoutes.YOUR_PROPERTY} className="rounded-full border border-grayDK px-4 py-2 text-grayDK">
              Retour
            </Link>
            <button onClick={handleSubmit} className="rounded-full bg-greenDK px-4 py-2 text-white">
              Valider les informations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
