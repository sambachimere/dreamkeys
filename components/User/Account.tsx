import { useEffect, useState } from "react";

import { updateUserProfileByUserId } from "@/services/client/ProfileService";
import { useProfilesStore } from "@/stores/ProfilesStore";

export default function Account({ session }) {
  const [userProfile, setUserProfile, fetchUserProfile] = useProfilesStore((state) => [
    state.userProfile,
    state.setUserProfile,
    state.fetchUserProfile,
  ]);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  useEffect(() => {
    if (!session?.user?.id) {
      console.log("no session");
      return;
    }

    // console.log("session: ", session);

    initialLoad();
  }, [session]);

  useEffect(() => {
    console.log("account userProfile: ", userProfile);
  }, [userProfile]);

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
    try {
      // if (!session?.user) return;

      await updateUserProfileByUserId({
        userId: session?.user?.id,
        updateParams: {
          ...userProfile,
        },
      });

      alert("Profile updated!");
    } catch (error) {
      alert("Error updating the data!");
    }
  }

  return (
    <div className="my-5 space-y-10">
      <div>
        <form className="shadow-shadowDK rounded-[8px]">
          <div className="p-10 space-y-5">
            <p className="text-greenDK text-xl leading-none">Changer mes informations</p>
            <div className="flex flex-col sm:flex-row item-center gap-2 sm:gap-10">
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
            <div className="flex flex-col sm:flex-row item-center gap-2 sm:gap-10">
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
            <div className="flex flex-col sm:flex-row item-center gap-2 sm:gap-10">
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
              </div>
            </div>
          </div>
          <hr />
          <div className="p-10 space-y-5">
            <div className="flex flex-col sm:flex-row item-center gap-2">
              <p className="text-greenDK text-xl leading-none">Mot de passe actuel</p>
              <p>Obligatoire pour toute modification</p>
            </div>
            <div className="flex flex-col sm:flex-row item-center gap-2 sm:gap-10 sm:mr-10">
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
          </div>
        </form>
        <div className="flex justify-end">
          <button onClick={updateProfile} className="px-4 py-2 bg-greenDK text-white rounded-full mt-5">
            Enregistrer les préférences
          </button>
        </div>
      </div>
    </div>
  );
}
