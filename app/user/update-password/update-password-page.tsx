"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

import { createClient } from "@/lib/supabase/client";
import { toast } from "@/components/UI/use-toast";
import Logo from "@/public/logo.png";
import { UserTypes } from "@/types/database/UserTypes";

type ErrorsType = {
  confirmationNewPassword?: string;
};

export const UpdatePasswordPage = ({ session, profile }) => {
  const router = useRouter();
  const supabase = createClient();

  const [loading, setLoading] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [errors, setErrors] = useState<ErrorsType>({});
  const [passwordUpdated, setPasswordUpdated] = useState(false);

  useEffect(() => {
    if (!session) {
      router.push("/");
    }
  }, [session]);

  async function updatePassword() {
    setLoading(true);
    try {
      if (newPassword === confirmNewPassword) {
        const { error } = await supabase.auth.updateUser({ password: newPassword });
        if (error) {
          console.error("error updating password: ", error);
          setErrors({
            ...errors,
            confirmationNewPassword:
              "Erreur lors de la mise à jour du mot de passe. Votre nouveau mot de passe doit être différent de l'ancien.",
          });
          setLoading(false);
          return;
        } else {
          setNewPassword("");
          setConfirmNewPassword("");
          setPasswordUpdated(true);
        }
      } else if (newPassword !== confirmNewPassword) {
        setErrors({ ...errors, confirmationNewPassword: "Les mots de passe ne correspondent pas" });
        setLoading(false);
        return;
      }

      toast({
        title: "Mot de passe mis à jour",
      });

      setErrors({});

      if (profile.type === UserTypes.TENANT) {
        router.push("/user/tenant");
      } else if (profile.type === UserTypes.OWNER) {
        router.push("/user/owner");
      }
    } catch (error) {
      toast({
        title: "Erreur lors de la mise à jour du mot de passe. Veuillez réessayer et nous contacter si le problème persiste.",
        variant: "orange",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center">
      <div className="flex-1 flex flex-col w-full px-8 sm:max-w-xl justify-center gap-5">
        <Image src={Logo} alt="Logo DreamKeys" className="w-72 mx-auto" />

        <h1 className="text-center text-3xl font-semibold">Mon nouveau mot de passe</h1>

        <div>
          <div className="shadow-shadowDK rounded-[8px]">
            <div className="p-10 space-y-5">
              <div className="flex flex-col item-center gap-5 ">
                <div className="w-full space-y-2">
                  <label className="font-semibold" htmlFor="newPassword">
                    Nouveau mot de passe
                  </label>
                  <input
                    type="password"
                    name="newPassword"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="rounded-full w-full border border-grayDK"
                  />
                  {passwordUpdated && <p className="text-greenDK">Mot de passe mis à jour</p>}
                </div>
                <div className="w-full space-y-2">
                  <label className="font-semibold" htmlFor="confirmNewPassword">
                    Confirmation du nouveau mot de passe
                  </label>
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
          </div>
          <div className="w-full">
            <button onClick={updatePassword} className="px-4 py-3 bg-greenDK text-white rounded-full mt-5 w-full">
              {loading ? "Changement en cours..." : "Changer mon mot de passe"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
