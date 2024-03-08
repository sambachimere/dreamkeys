'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';

import {
  updateUserProfileByUserId,
  verifyUserPassword,
} from '@/services/client/profile-service';
import { useRouter } from 'next/navigation';
import { DeleteModal } from '@/components/ui/custom/modals/delete-modal';
import { toast } from '@/components/ui/use-toast';

type ErrorsType = {
  invalidCurrentPassword?: string;
  confirmationNewPassword?: string;
  emailUpdate?: string;
};

export const Account = ({ session, profile }) => {
  const router = useRouter();
  const supabase = createClient();
  // const [openDeleteAccordion, setOpenDeleteAccordion] = useState(false);

  const [loading, setLoading] = useState(false);
  const [userProfile, setUserProfile] = useState(profile);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [errors, setErrors] = useState<ErrorsType>({});
  const [updateEmailSent, setUpdateEmailSent] = useState(false);
  const [passwordUpdated, setPasswordUpdated] = useState(false);

  useEffect(() => {
    if (!session) {
      router.push('/');
    }

    const { email } = session?.user;
    // console.log("email coming from session: ", email);

    if (userProfile?.email !== email) {
      updateUserProfileByUserId({
        userId: session?.user?.id,
        updateParams: {
          email,
        },
      });

      setUserProfile({
        ...userProfile,
        email,
      });
    }
  }, [session]);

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
    setLoading(true);
    const isPasswordValid = await checkCurrentPassword();
    if (!isPasswordValid) {
      setLoading(false);
      return;
    }

    try {
      updateUserProfileByUserId({
        userId: session?.user?.id,
        updateParams: {
          first_name: userProfile?.first_name,
          last_name: userProfile?.last_name,
          phone_number: userProfile?.phone_number,
        },
      });

      if (userProfile?.email !== session?.user?.email) {
        const { data, error } = await supabase.auth.updateUser({
          email: userProfile?.email,
        });
        // console.log("TenantEditProfilePage update email data: ", data);
        if (data) {
          setUpdateEmailSent(true);
        } else if (error) {
          // console.error("error updating user email: ", error);
          setErrors({
            ...errors,
            emailUpdate: "Erreur lors de la mise à jour de l'email",
          });
          setLoading(false);
        }
      }

      if (newPassword && newPassword === confirmNewPassword) {
        // console.log("newPassword: ", newPassword);
        const { error } = await supabase.auth.updateUser({
          password: newPassword,
        });
        if (error) {
          // console.error("error updating password: ", error);
          setErrors({
            ...errors,
            confirmationNewPassword:
              'Erreur lors de la mise à jour du mot de passe',
          });
          setLoading(false);
        } else {
          setNewPassword('');
          setConfirmNewPassword('');
          setCurrentPassword('');
          setPasswordUpdated(true);
        }
      } else if (newPassword && newPassword !== confirmNewPassword) {
        setErrors({
          ...errors,
          confirmationNewPassword: 'Les mots de passe ne correspondent pas',
        });
        setLoading(false);
      }

      if (errors?.emailUpdate || errors?.confirmationNewPassword) {
        return;
      }

      toast({
        title: 'Profil mis à jour',
      });

      setErrors({});
    } catch (error) {
      toast({
        title:
          'Erreur lors de la mise à jour du profil. Veuillez réessayer ou nous contacter.',
        variant: 'orange',
      });
    } finally {
      setLoading(false);
    }
  }

  async function checkCurrentPassword() {
    try {
      const verifyPassword = await verifyUserPassword({
        password: currentPassword,
      });
      // console.log("verifyPassword: ", verifyPassword);
      if (!verifyPassword) {
        setErrors({
          ...errors,
          invalidCurrentPassword: 'Mot de passe incorrect',
        });
      }

      return verifyPassword;
    } catch (error) {
      console.log('error: ', error);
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

      alert('Profile deleted!');
      router.push('/');
    } catch (error) {
      alert('Error updating the profile!');
    }
  }

  return (
    <div className="space-y-10">
      <div>
        <div className="shadow-shadowDK rounded-[8px]">
          <div className="space-y-5 p-10">
            <p className="text-greenDK text-xl leading-none">
              Changer mes informations
            </p>
            <div className="item-center flex flex-col gap-5 sm:flex-row sm:gap-10">
              <div className="w-full space-y-2">
                <label className="font-semibold">Prénom</label>
                <input
                  type="text"
                  name="first_name"
                  value={userProfile?.first_name || ''}
                  onChange={handleChange}
                  className="border-grayDK w-full rounded-full border"
                />
              </div>
              <div className="w-full space-y-2">
                <label className="font-semibold">Nom</label>
                <input
                  type="text"
                  name="last_name"
                  value={userProfile?.last_name || ''}
                  onChange={handleChange}
                  className="border-grayDK w-full rounded-full border"
                />
              </div>
            </div>
            <div className="item-center flex flex-col gap-5 sm:flex-row sm:gap-10">
              <div className="w-full space-y-2">
                <label className="font-semibold">Adresse e-mail</label>
                <input
                  type="email"
                  name="email"
                  value={userProfile?.email || ''}
                  onChange={handleChange}
                  className="border-grayDK w-full rounded-full border"
                />
                {errors?.emailUpdate && (
                  <p className="text-red-500">{errors?.emailUpdate}</p>
                )}
                {updateEmailSent && (
                  <p className="text-greenDK">
                    Des emails de confirmations ont été envoyés à{' '}
                    <span className="underline">{userProfile?.email}</span>,
                    ainsi qu'à votre{' '}
                    <span className="underline">nouvelle adresse</span>. Merci
                    de la confirmer d'ici 24h.
                  </p>
                )}
              </div>
              <div className="w-full space-y-2">
                <label className="font-semibold">Numéro de téléphone</label>
                <input
                  type="tel"
                  name="phone_number"
                  value={userProfile?.phone_number || ''}
                  onChange={handleChange}
                  className="border-grayDK w-full rounded-full border"
                />
              </div>
            </div>
          </div>
          <hr />
          <div className="space-y-5 p-10">
            <p className="text-greenDK text-xl leading-none">
              Changer mon mot de passe
            </p>
            <div className="item-center flex flex-col gap-5 sm:flex-row sm:gap-10">
              <div className="w-full space-y-2">
                <label className="font-semibold">Nouveau mot de passe</label>
                <input
                  type="password"
                  name="newPassword"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="border-grayDK w-full rounded-full border"
                />
                {passwordUpdated && (
                  <p className="text-greenDK">Mot de passe mis à jour</p>
                )}
              </div>
              <div className="w-full space-y-2">
                <label className="font-semibold">
                  Confirmation du nouveau mot de passe
                </label>
                <input
                  type="password"
                  name="confirmNewPassword"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  className="border-grayDK w-full rounded-full border"
                />
                {errors?.confirmationNewPassword && (
                  <p className="text-red-500">
                    {errors?.confirmationNewPassword}
                  </p>
                )}
              </div>
            </div>
          </div>
          <hr />
          <div className="space-y-5 p-10">
            <div className="item-center flex flex-col gap-2 sm:flex-row ">
              <p className="text-greenDK text-xl leading-none">
                Mot de passe actuel
              </p>
              <p>Obligatoire pour toute modification</p>
            </div>
            <div className="item-center flex flex-col gap-5 sm:mr-10 sm:flex-row sm:gap-10">
              <div className="space-y-2 sm:w-1/2">
                <label className="font-semibold">Mot de passe</label>
                <input
                  type="password"
                  name="invalidCurrentPassword"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="border-grayDK w-full rounded-full border"
                />
              </div>
            </div>
            {errors?.invalidCurrentPassword && (
              <p className="text-red-500">{errors?.invalidCurrentPassword}</p>
            )}
          </div>
        </div>
        <div className="flex justify-end">
          <button
            onClick={updateProfile}
            className="bg-greenDK mt-5 rounded-full px-4 py-2 text-white"
          >
            {loading
              ? 'Enregistrement en cours...'
              : 'Enregistrer les modifications'}
          </button>
        </div>
      </div>

      {/* <DeleteAccount session={session} userProfile={userProfile} /> */}
    </div>
  );
};

export function DeleteAccount({ session, userProfile }) {
  const supabase = createClient();
  const router = useRouter();
  const [openDeleteAccordion, setOpenDeleteAccordion] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);

  async function handleDeleteAccount() {
    try {
      await supabase.auth.signOut();

      await updateUserProfileByUserId({
        userId: session?.user?.id,
        updateParams: {
          ...userProfile,
          to_be_deleted: true,
        },
      });

      toast({
        title:
          "Votre compte a bien été supprimé. Vous allez être redirigé vers la page d'accueil.",
      });

      // router.push("/");
      router.refresh();
    } catch (error) {
      toast({
        title:
          'Une erreur est survenue lors de la suppression de votre compte. Veuillez réessayer ou nous contacter.',
        variant: 'orange',
      });
    }
  }
  return (
    <div
      className="shadow-shadowDK cursor-pointer rounded-md border-l-8 border-orange-600"
      onClick={() => setOpenDeleteAccordion(!openDeleteAccordion)}
    >
      <div className="flex items-center justify-between border-b p-4">
        <h2 className="text-orangeDK text-lg font-medium">
          Supprimer mon compte
        </h2>
        <div className="border-orangeDK rounded-full border p-2">
          {openDeleteAccordion ? (
            <ChevronUpIcon
              className="text-orangeDK h-6 w-6"
              aria-hidden="true"
            />
          ) : (
            <ChevronDownIcon
              className="text-orangeDK h-6 w-6"
              aria-hidden="true"
            />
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
            Vous n'êtes pas satisfait des services de DreamKeys ? Vous pouvez à
            tout moment supprimer votre compte. Attention, cette action est
            irréversible.
          </p>

          <button
            onClick={() => setOpenDeleteModal(!openDeleteModal)}
            className="bg-orangeDK mt-5 rounded-full px-4 py-2 text-white"
          >
            Supprimer mon compte
          </button>
        </div>
      ) : null}
      <DeleteModal
        openModal={openDeleteModal}
        setOpenModal={() => setOpenDeleteModal(!openDeleteModal)}
        text="votre compte"
        handleDelete={handleDeleteAccount}
      />
    </div>
  );
}
