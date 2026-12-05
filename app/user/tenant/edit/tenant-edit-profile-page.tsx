"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { updateUserProfileByUserId, verifyUserPassword } from "@/services/client/profile-service";
import { toast } from "@/components/ui/use-toast";
import { DeleteAccount } from "./delete-account";

type ErrorsType = {
  invalidCurrentPassword?: string;
  confirmationNewPassword?: string;
  emailUpdate?: string;
};

export const TenantEditProfilePage = ({ session, profile }) => {
  const router = useRouter();
  const supabase = createClient();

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
      return;
    }

    const { email } = session?.user || {};
    if (email && userProfile?.email !== email) {
      updateUserProfileByUserId({
        userId: session?.user?.id,
        updateParams: { email },
      });

      setUserProfile((prev) => ({
        ...prev,
        email,
      }));
    }
  }, [session]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    if (userProfile) {
      setUserProfile({
        ...userProfile,
        [name]: value,
      });
    }
  }

  async function checkCurrentPassword() {
    try {
      const verifyPassword = await verifyUserPassword({
        password: currentPassword,
      });
      if (!verifyPassword) {
        setErrors((prev) => ({
          ...prev,
          invalidCurrentPassword: "Mot de passe actuel incorrect.",
        }));
      }
      return verifyPassword;
    } catch (error) {
      console.error("Error verifying password:", error);
      return false;
    }
  }

  async function updateProfile() {
    setLoading(true);
    setErrors({});
    const isPasswordValid = await checkCurrentPassword();
    if (!isPasswordValid) {
      setLoading(false);
      return;
    }

    try {
      let hasError = false;

      await updateUserProfileByUserId({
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
        if (error) {
          hasError = true;
          setErrors((prev) => ({
            ...prev,
            emailUpdate: "Erreur lors de la mise à jour de l'adresse e-mail.",
          }));
        } else if (data) {
          setUpdateEmailSent(true);
        }
      }

      if (newPassword && newPassword === confirmNewPassword) {
        const { error } = await supabase.auth.updateUser({
          password: newPassword,
        });
        if (error) {
          hasError = true;
          setErrors((prev) => ({
            ...prev,
            confirmationNewPassword: "Erreur lors de la mise à jour du mot de passe.",
          }));
        } else {
          setNewPassword("");
          setConfirmNewPassword("");
          setCurrentPassword("");
          setPasswordUpdated(true);
        }
      } else if (newPassword && newPassword !== confirmNewPassword) {
        hasError = true;
        setErrors((prev) => ({
          ...prev,
          confirmationNewPassword: "Les mots de passe ne correspondent pas.",
        }));
      }

      if (hasError) {
        return;
      }

      toast({
        title: "Profil mis à jour",
      });
    } catch (error) {
      toast({
        title: "Erreur lors de la mise à jour du profil",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 text-darkBlueDK sm:px-6 lg:px-8 lg:py-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">Mon compte</h1>
        <p className="mt-1 text-sm text-slate-500">
          Gérez vos coordonnées personnelles et la sécurité de votre espace locataire.
        </p>
      </div>

      <div className="divide-y divide-slate-200/80 rounded-xl border border-slate-200/80 bg-white shadow-surface">
        <div className="space-y-4 p-6">
          <h2 className="text-base font-semibold text-darkBlueDK">Coordonnées personnelles</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="tenant-first-name" className="text-xs font-medium text-slate-600">
                Prénom
              </label>
              <input
                id="tenant-first-name"
                type="text"
                name="first_name"
                value={userProfile?.first_name || ""}
                onChange={handleChange}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-base text-darkBlueDK focus:border-darkBlueDK focus:outline-none focus:ring-1 focus:ring-darkBlueDK md:text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="tenant-last-name" className="text-xs font-medium text-slate-600">
                Nom
              </label>
              <input
                id="tenant-last-name"
                type="text"
                name="last_name"
                value={userProfile?.last_name || ""}
                onChange={handleChange}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-base text-darkBlueDK focus:border-darkBlueDK focus:outline-none focus:ring-1 focus:ring-darkBlueDK md:text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="tenant-email" className="text-xs font-medium text-slate-600">
                Adresse e-mail
              </label>
              <input
                id="tenant-email"
                type="email"
                name="email"
                value={userProfile?.email || ""}
                onChange={handleChange}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-base text-darkBlueDK focus:border-darkBlueDK focus:outline-none focus:ring-1 focus:ring-darkBlueDK md:text-sm"
              />
              {errors?.emailUpdate ? (
                <p role="alert" className="text-xs text-red-600">
                  {errors.emailUpdate}
                </p>
              ) : null}
              {updateEmailSent ? (
                <p className="text-xs text-emerald-700">
                  Des e-mails de confirmation ont été envoyés à <span className="underline">{userProfile?.email}</span>{" "}
                  ainsi qu&apos;à votre nouvelle adresse (valables 24&nbsp;h).
                </p>
              ) : null}
            </div>
            <div className="space-y-1.5">
              <label htmlFor="tenant-phone" className="text-xs font-medium text-slate-600">
                Numéro de téléphone
              </label>
              <input
                id="tenant-phone"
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
              <label htmlFor="tenant-current-password" className="text-xs font-medium text-slate-600">
                Mot de passe actuel
              </label>
              <input
                id="tenant-current-password"
                type="password"
                name="invalidCurrentPassword"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Requis pour enregistrer"
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-base text-darkBlueDK focus:border-darkBlueDK focus:outline-none focus:ring-1 focus:ring-darkBlueDK md:text-sm"
              />
              {errors?.invalidCurrentPassword ? (
                <p role="alert" className="text-xs text-red-600">
                  {errors.invalidCurrentPassword}
                </p>
              ) : null}
            </div>
            <div className="space-y-1.5">
              <label htmlFor="tenant-new-password" className="text-xs font-medium text-slate-600">
                Nouveau mot de passe
              </label>
              <input
                id="tenant-new-password"
                type="password"
                name="newPassword"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-base text-darkBlueDK focus:border-darkBlueDK focus:outline-none focus:ring-1 focus:ring-darkBlueDK md:text-sm"
              />
              {passwordUpdated ? <p className="text-xs text-emerald-700">Mot de passe mis à jour.</p> : null}
            </div>
            <div className="space-y-1.5">
              <label htmlFor="tenant-confirm-password" className="text-xs font-medium text-slate-600">
                Confirmation
              </label>
              <input
                id="tenant-confirm-password"
                type="password"
                name="confirmNewPassword"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-base text-darkBlueDK focus:border-darkBlueDK focus:outline-none focus:ring-1 focus:ring-darkBlueDK md:text-sm"
              />
              {errors?.confirmationNewPassword ? (
                <p role="alert" className="text-xs text-red-600">
                  {errors.confirmationNewPassword}
                </p>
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

      <DeleteAccount session={session} userProfile={userProfile} />
    </div>
  );
};

