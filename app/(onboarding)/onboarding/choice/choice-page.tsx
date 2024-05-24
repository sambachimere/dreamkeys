"use client";

import { OnboardingOwner, OnboardingTenant } from "@/components/ui/custom/svgs/svg-icons";
import { Navbar } from "@/components/views/website/navbar";
import { Profiles, updateUserProfileByUserId } from "@/services/client/profile-service";
import { UserTypes } from "@/types/database/user-types";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export type ChoicePageProps = {
  profile: Profiles["Row"];
};
export function ChoicePage({ profile }: ChoicePageProps) {
  const router = useRouter();

  async function handleOnCardClick(userType: UserTypes) {
    try {
      const updatedProfile = await updateUserProfileByUserId({
        userId: profile.profile_id,
        updateParams: { type: userType },
      });

      if (!updatedProfile) {
        console.error("Error updating user profile: No updated profile");
        toast.error("Erreur lors de la mise à jour de votre profil");
        return;
      }

      switch (updatedProfile.type) {
        case UserTypes.OWNER:
          return router.push("/onboarding/owner");

        case UserTypes.TENANT:
          return router.push("/onboarding/tenant");

        default:
          console.error("Error updating user profile: Invalid user type");
          toast.error("Erreur lors de la mise à jour de votre profil");
          return;
      }
    } catch (error) {
      console.error("Error updating user profile", error);
      toast.error("Erreur lors de la mise à jour de votre profil");
    }
  }

  return (
    <div className="page h-screen w-screen pt-16">
      <Navbar userProfile={profile} />

      <div className="flex h-full w-full flex-col items-center justify-start gap-8 pt-8 md:pt-16">
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <div className="flex flex-col items-center gap-1 text-4xl">
            <p className="text-pinkDK">Bienvenue chez</p>
            <img src="/logos/logo.png" width={250} height={250} alt="Logo DreamKeys" />
          </div>

          <p className="text-center text-xl">Nous vous accompagnons dans votre projet locatif.</p>
        </div>

        <div className="grid gap-5 px-8 sm:grid-cols-2 sm:gap-10">
          <button
            onClick={() => handleOnCardClick(UserTypes.OWNER)}
            className="group grid grid-rows-[2fr_1fr] items-center justify-items-center gap-4 rounded-xl border p-8 hover:border-pinkDK hover:text-pinkDK"
          >
            <div className="flex w-14 group-hover:hidden">
              <OnboardingOwner color="#636373" />
            </div>
            <div className="hidden w-14 group-hover:flex">
              <OnboardingOwner color="#FF385D" />
            </div>

            <div className="text-sm md:text-base">
              <p className="font-semibold">Je suis propriétaire :</p>
              <p>je souhaite confier un bien en gestion locative à DreamKeys</p>
            </div>
          </button>

          <button
            onClick={() => handleOnCardClick(UserTypes.TENANT)}
            className="group grid grid-rows-[2fr_1fr] items-center justify-items-center gap-4 rounded-xl border p-8 hover:border-pinkDK hover:text-pinkDK"
          >
            <div className="flex w-14 group-hover:hidden">
              <OnboardingTenant color="#636373" />
            </div>
            <div className="hidden w-14 group-hover:flex">
              <OnboardingTenant color="#FF385D" />
            </div>
            <div className="text-sm md:text-base">
              <p className="font-semibold">Je suis locataire :</p>
              <p>je cherche à louer un logement chez DreamKeys</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
