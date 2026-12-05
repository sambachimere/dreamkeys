"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";

import { updateUserProfileByUserId, verifyUserPassword } from "@/services/client/profile-service";
import { useRouter } from "next/navigation";
import { DeleteModal } from "@/components/ui/custom/modals/delete-modal";
import { toast } from "@/components/ui/use-toast";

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
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [errors, setErrors] = useState<ErrorsType>({});
  const [updateEmailSent, setUpdateEmailSent] = useState(false);
  const [passwordUpdated, setPasswordUpdated] = useState(false);

  useEffect(() => {
    if (!session) {
      router.push("/");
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
            confirmationNewPassword: "Erreur lors de la mise à jour du mot de passe",
          });
          setLoading(false);
        } else {
          setNewPassword("");
          setConfirmNewPassword("");
          setCurrentPassword("");
          setPasswordUpdated(true);
        }
      } else if (newPassword && newPassword !== confirmNewPassword) {
        setErrors({
          ...errors,
          confirmationNewPassword: "Les mots de passe ne correspondent pas",
        });
        setLoading(false);
      }

      if (errors?.emailUpdate || errors?.confirmationNewPassword) {
        return;
      }

      toast({
        title: "Profil mis à jour",
      });

      setErrors({});
    } catch (error) {
      toast({
        title: "Erreur lors de la mise à jour du profil. Veuillez réessayer ou nous contacter.",
        variant: "orange",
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
          invalidCurrentPassword: "Mot de passe incorrect",
        });
      }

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

      toast({ title: "Demande de suppression enregistrée." });
      router.push("/");
    } catch (error) {
      toast({ title: "Impossible de mettre à jour votre profil.", variant: "destructive" });
    }
  }

  return (
    <div className="space-y-6">
      <div className="divide-y divide-slate-200/80 rounded-xl border border-slate-200/80 bg-white shadow-surface">
        <div className="space-y-4 p-6">
          <h2 className="text-base font-semibold text-darkBlueDK">Coordonnées personnelles</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="owner-first-name" className="text-xs font-medium text-slate-600">
                Prénom
              </label>
              <input
                id="owner-first-name"
                type="text"
                name="first_name"
                value={userProfile?.first_name || ""}
                onChange={handleChange}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-base text-darkBlueDK focus:border-darkBlueDK focus:outline-none focus:ring-1 focus:ring-darkBlueDK md:text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="owner-last-name" className="text-xs font-medium text-slate-600">
                Nom
              </label>
              <input
                id="owner-last-name"
                type="text"
                name="last_name"
                value={userProfile?.last_name || ""}
                onChange={handleChange}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-base text-darkBlueDK focus:border-darkBlueDK focus:outline-none focus:ring-1 focus:ring-darkBlueDK md:text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="owner-email" className="text-xs font-medium text-slate-600">
                Adresse e-mail
              </label>
              <input
                id="owner-email"
                type="email"
                name="email"
                value={userProfile?.email || ""}
                onChange={handleChange}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-base text-darkBlueDK focus:border-darkBlueDK focus:outline-none focus:ring-1 focus:ring-darkBlueDK md:text-sm"
              />
              {errors?.emailUpdate ? <p className="text-xs text-red-600">{errors.emailUpdate}</p> : null}
              {updateEmailSent ? (
                <p className="text-xs text-emerald-700">
                  Des e-mails de confirmation ont été envoyés à <span className="underline">{userProfile?.email}</span>{" "}
                  ainsi qu&apos;à votre nouvelle adresse (valables 24&nbsp;h).
                </p>
              ) : null}
            </div>
            <div className="space-y-1.5">
              <label htmlFor="owner-phone" className="text-xs font-medium text-slate-600">
                Numéro de téléphone
              </label>
              <input
                id="owner-phone"
                type="tel"
                name="phone_number"
                value={userProfile?.phone_number || ""}
                onChange={handleChange}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-base text-darkBlueDK focus:border-darkBlueDK focus:outline-none focus:ring-1 focus:ring-darkBlueDK md:text-sm"
              />
            </div>
          </div>
        </div>

        <div className="space-y-4 p-6">
          <h2 className="text-base font-semibold text-darkBlueDK">Sécurité &amp; mot de passe</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label htmlFor="owner-current-password" className="text-xs font-medium text-slate-600">
                Mot de passe actuel
              </label>
              <input
                id="owner-current-password"
                type="password"
                name="invalidCurrentPassword"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Requis pour enregistrer"
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-base text-darkBlueDK focus:border-darkBlueDK focus:outline-none focus:ring-1 focus:ring-darkBlueDK md:text-sm"
              />
              {errors?.invalidCurrentPassword ? (
                <p className="text-xs text-red-600">{errors.invalidCurrentPassword}</p>
              ) : null}
            </div>
            <div className="space-y-1.5">
              <label htmlFor="owner-new-password" className="text-xs font-medium text-slate-600">
                Nouveau mot de passe
              </label>
              <input
                id="owner-new-password"
                type="password"
                name="newPassword"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-base text-darkBlueDK focus:border-darkBlueDK focus:outline-none focus:ring-1 focus:ring-darkBlueDK md:text-sm"
              />
              {passwordUpdated ? <p className="text-xs text-emerald-700">Mot de passe mis à jour.</p> : null}
            </div>
            <div className="space-y-1.5">
              <label htmlFor="owner-confirm-password" className="text-xs font-medium text-slate-600">
                Confirmation
              </label>
              <input
                id="owner-confirm-password"
                type="password"
                name="confirmNewPassword"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-base text-darkBlueDK focus:border-darkBlueDK focus:outline-none focus:ring-1 focus:ring-darkBlueDK md:text-sm"
              />
              {errors?.confirmationNewPassword ? (
                <p className="text-xs text-red-600">{errors.confirmationNewPassword}</p>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={updateProfile}
          disabled={loading}
          className="h-9 rounded-lg bg-darkBlueDK px-5 text-sm font-medium text-white transition-colors hover:bg-darkBlueDK/90 disabled:opacity-60"
        >
          {loading ? "Enregistrement…" : "Enregistrer les modifications"}
        </button>
      </div>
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
        title: "Votre compte a bien été supprimé. Vous allez être redirigé vers la page d'accueil.",
      });

      // router.push("/");
      router.refresh();
    } catch (error) {
      toast({
        title: "Une erreur est survenue lors de la suppression de votre compte. Veuillez réessayer ou nous contacter.",
        variant: "orange",
      });
    }
  }
  return (
    <div
      className="cursor-pointer rounded-md border-l-8 border-orange-600 shadow-shadowDK"
      onClick={() => setOpenDeleteAccordion(!openDeleteAccordion)}
    >
      <div className="flex items-center justify-between border-b p-4">
        <h2 className="text-lg font-medium text-orangeDK">Supprimer mon compte</h2>
        <div className="rounded-full border border-orangeDK p-2">
          {openDeleteAccordion ? (
            <ChevronUpIcon className="h-6 w-6 text-orangeDK" aria-hidden="true" />
          ) : (
            <ChevronDownIcon className="h-6 w-6 text-orangeDK" aria-hidden="true" />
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
            Vous n'êtes pas satisfait des services de DreamKeys ? Vous pouvez à tout moment supprimer votre compte.
            Attention, cette action est irréversible.
          </p>

          <button
            onClick={() => setOpenDeleteModal(!openDeleteModal)}
            className="mt-5 rounded-full bg-orangeDK px-4 py-2 text-white"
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
