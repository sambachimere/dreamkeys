"use client";

import { useEffect, useState } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";

import { useProfilesStore } from "@/stores/ProfilesStore";
import { updateUserProfileByUserId, verifyUserPassword } from "@/services/ProfileService";
import { useRouter } from "next/navigation";

type ErrorsType = {
  currentPassword?: string;
  confirmationNewPassword?: string;
};

export const UserEditProfilePage = ({ session }) => {
  const router = useRouter();
  const supabase = createClientComponentClient();
  const [openDeleteAccordion, setOpenDeleteAccordion] = useState(false);
  const [userProfile, setUserProfile, fetchUserProfile] = useProfilesStore((state) => [
    state.userProfile,
    state.setUserProfile,
    state.fetchUserProfile,
  ]);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [errors, setErrors] = useState<ErrorsType>({});

  useEffect(() => {
    if (!session?.user?.id) {
      console.log("no session");
      return;
    }

    initialLoad();
  }, [session]);

  async function initialLoad() {
    await fetchUserProfile({ userId: session?.user?.id });
  }

  function handleChange(e) {
    const { name, value } = e.target;
    if (userProfile) {
      setUserProfile({
        ...userProfile,
        [name]: value,
      });
    }
  }

  async function updateProfile() {
    const isPasswordValid = await checkPassword();
    if (!isPasswordValid) {
      setErrors({ ...errors, currentPassword: "Mot de passe incorrect" });
      return;
    }

    try {
      await updateUserProfileByUserId({
        userId: session?.user?.id,
        updateParams: {
          ...userProfile,
        },
      });

      if (newPassword && newPassword === confirmNewPassword) {
        console.log("newPassword: ", newPassword);
        await supabase.auth.updateUser({ password: newPassword });
      } else if (newPassword && newPassword !== confirmNewPassword) {
        setErrors({ ...errors, confirmationNewPassword: "Les mots de passe ne correspondent pas" });
      }

      alert("Profile updated!");
    } catch (error) {
      alert("Error updating the profile!");
    }
  }

  async function checkPassword() {
    try {
      const verifyPassword = await verifyUserPassword({ password: currentPassword });
      console.log("verifyPassword: ", verifyPassword);
      return verifyPassword;
    } catch (error) {
      console.log("error: ", error);
    }
  }

  async function handleDeleteAccount() {
    try {
      await updateUserProfileByUserId({
        userId: session?.user?.id,
        updateParams: {
          ...userProfile,
          to_be_deleted: true,
        },
      });

      alert("Profile deleted!");
      router.push("/");
    } catch (error) {
      alert("Error updating the profile!");
    }
  }

  return (
    <>
      <div className="m-5 space-y-10">
        <h1 className="text-3xl sm:text-5xl font-semibold">Mon compte</h1>

        <div>
          <div className="shadow-shadowDK rounded-[8px]">
            <div className="p-10 space-y-5">
              <p className="text-greenDK text-xl leading-none">Changer mes informations</p>
              <div className="flex flex-col sm:flex-row item-center gap-5 sm:gap-10">
                <div className="w-full space-y-2">
                  <label className="font-semibold">Prénom</label>
                  <input
                    type="text"
                    name="first_name"
                    value={userProfile?.first_name || ""}
                    onChange={handleChange}
                    className="rounded-full w-full border border-grayDK"
                  />
                </div>
                <div className="w-full space-y-2">
                  <label className="font-semibold">Nom</label>
                  <input
                    type="text"
                    name="last_name"
                    value={userProfile?.last_name || ""}
                    onChange={handleChange}
                    className="rounded-full w-full border border-grayDK"
                  />
                </div>
              </div>
              <div className="flex flex-col sm:flex-row item-center gap-5 sm:gap-10">
                <div className="w-full space-y-2">
                  <label className="font-semibold">Adresse e-mail</label>
                  <input
                    type="email"
                    name="email"
                    value={userProfile?.email || ""}
                    onChange={handleChange}
                    className="rounded-full w-full border border-grayDK"
                  />
                </div>
                <div className="w-full space-y-2">
                  <label className="font-semibold">Numéro de téléphone</label>
                  <input
                    type="tel"
                    name="phone_number"
                    value={userProfile?.phone_number || ""}
                    onChange={handleChange}
                    className="rounded-full w-full border border-grayDK"
                  />
                </div>
              </div>
            </div>
            <hr />
            <div className="p-10 space-y-5">
              <p className="text-greenDK text-xl leading-none">Changer mon mot de passe</p>
              <div className="flex flex-col sm:flex-row item-center gap-5 sm:gap-10">
                <div className="w-full space-y-2">
                  <label className="font-semibold">Nouveau mot de passe</label>
                  <input
                    type="password"
                    name="newPassword"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="rounded-full w-full border border-grayDK"
                  />
                </div>
                <div className="w-full space-y-2">
                  <label className="font-semibold">Confirmation du nouveau mot de passe</label>
                  <input
                    type="password"
                    name="confirmNewPassword"
                    value={confirmNewPassword}
                    onChange={(e) => setConfirmNewPassword(e.target.value)}
                    className="rounded-full w-full border border-grayDK"
                  />
                  {errors?.confirmationNewPassword && <p className="text-red-500">{errors?.confirmationNewPassword}</p>}
                </div>
              </div>
            </div>
            <hr />
            <div className="p-10 space-y-5">
              <div className="flex flex-col sm:flex-row item-center gap-2 ">
                <p className="text-greenDK text-xl leading-none">Mot de passe actuel</p>
                <p>Obligatoire pour toute modification</p>
              </div>
              <div className="flex flex-col sm:flex-row item-center gap-5 sm:gap-10 sm:mr-10">
                <div className="sm:w-1/2 space-y-2">
                  <label className="font-semibold">Mot de passe</label>
                  <input
                    type="password"
                    name="currentPassword"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="rounded-full w-full border border-grayDK"
                  />
                </div>
              </div>
              {errors?.currentPassword && <p className="text-red-500">{errors?.currentPassword}</p>}
            </div>
          </div>
          <div className="flex justify-end">
            <button onClick={updateProfile} className="px-4 py-2 bg-greenDK text-white rounded-full mt-5">
              Enregistrer les modifications
            </button>
          </div>
        </div>

        <div
          className="border-l-8 border-orange-600 rounded-md shadow-shadowDK cursor-pointer"
          onClick={() => setOpenDeleteAccordion(!openDeleteAccordion)}
        >
          <div className="flex items-center justify-between border-b p-4">
            <h2 className="text-lg font-medium text-orangeDK">Supprimer mon compte</h2>
            <div className="border border-orangeDK p-2 rounded-full">
              {openDeleteAccordion ? (
                <ChevronUpIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
              ) : (
                <ChevronDownIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
              )}
            </div>
          </div>

          {openDeleteAccordion ? (
            <div
              className="p-5"
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              <p>
                Vous n'êtes pas satisfait des services de DreamKeys ? Vous pouvez à tout moment supprimer votre compte. Attention,
                cette action est irréversible.
              </p>

              <button onClick={handleDeleteAccount} className="px-4 py-2 bg-orangeDK text-white rounded-full mt-5">
                Supprimer mon compte
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
};
