'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

import { createClient } from '@/lib/supabase/client';
import { toast } from '@/components/ui/use-toast';
import Logo from '@/public/logos/logo.png';
import { UserTypes } from '@/types/database/user-types';

type ErrorsType = {
  confirmationNewPassword?: string;
};

export const UpdatePasswordPage = ({ session, profile }) => {
  const router = useRouter();
  const supabase = createClient();

  const [loading, setLoading] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [errors, setErrors] = useState<ErrorsType>({});
  const [passwordUpdated, setPasswordUpdated] = useState(false);

  useEffect(() => {
    if (!session) {
      router.push('/');
    }
  }, [session]);

  async function updatePassword() {
    setLoading(true);
    try {
      if (newPassword === confirmNewPassword) {
        const { error } = await supabase.auth.updateUser({
          password: newPassword,
        });
        if (error) {
          console.error('error updating password: ', error);
          setErrors({
            ...errors,
            confirmationNewPassword:
              "Erreur lors de la mise à jour du mot de passe. Votre nouveau mot de passe doit être différent de l'ancien.",
          });
          setLoading(false);
          return;
        } else {
          setNewPassword('');
          setConfirmNewPassword('');
          setPasswordUpdated(true);
        }
      } else if (newPassword !== confirmNewPassword) {
        setErrors({
          ...errors,
          confirmationNewPassword: 'Les mots de passe ne correspondent pas',
        });
        setLoading(false);
        return;
      }

      toast({
        title: 'Mot de passe mis à jour',
      });

      setErrors({});

      if (profile.type === UserTypes.TENANT) {
        router.push('/user/tenant');
      } else if (profile.type === UserTypes.OWNER) {
        router.push('/user/owner');
      }
    } catch (error) {
      toast({
        title:
          'Erreur lors de la mise à jour du mot de passe. Veuillez réessayer et nous contacter si le problème persiste.',
        variant: 'orange',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-background flex min-h-screen flex-col items-center">
      <div className="flex w-full flex-1 flex-col justify-center gap-5 px-8 sm:max-w-xl">
        <Image src={Logo} alt="Logo DreamKeys" className="mx-auto w-72" />

        <h1 className="text-center text-3xl font-semibold">
          Mon nouveau mot de passe
        </h1>

        <div>
          <div className="shadow-shadowDK rounded-[8px]">
            <div className="space-y-5 p-10">
              <div className="item-center flex flex-col gap-5 ">
                <div className="w-full space-y-2">
                  <label className="font-semibold" htmlFor="newPassword">
                    Nouveau mot de passe
                  </label>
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
                  <label className="font-semibold" htmlFor="confirmNewPassword">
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
          </div>
          <div className="w-full">
            <button
              onClick={updatePassword}
              className="bg-greenDK mt-5 w-full rounded-full px-4 py-3 text-white"
            >
              {loading ? 'Changement en cours...' : 'Changer mon mot de passe'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
