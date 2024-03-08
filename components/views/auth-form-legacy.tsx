import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import Link from 'next/link';

import { useProfilesStore } from '@/stores/ProfilesStore';

type ErrorsType = {
  password?: string;
  signUp?: string;
};

export default function AuthForm({
  noRedirection,
  closeModal,
}: {
  noRedirection?: boolean;
  closeModal?: () => void;
}) {
  const router = useRouter();
  const supabase = createClient();
  const [userProfile, fetchUserProfile] = useProfilesStore((state) => [
    state.userProfile,
    state.fetchUserProfile,
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [formType, setFormType] = useState('signIn');
  const [userForm, setUserForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    password: '',
    password_confirmation: '',
    type: '',
  });
  const [isOwner, setIsOwner] = useState(false);
  const [errors, setErrors] = useState<ErrorsType>({});
  const [signUpSuccessMessage, setSignUpSuccessMessage] =
    useState<boolean>(false);

  function handleChange(e) {
    if (e.target.name === 'is_owner') {
      setIsOwner(!isOwner);
    } else {
      setUserForm((prevState) => ({
        ...prevState,
        [e.target.name]: e.target.value,
      }));
    }
  }

  const handleSignUp = async () => {
    const email = userForm.email;
    const password = userForm.password;
    const first_name = userForm.first_name;
    const last_name = userForm.last_name;
    const phone_number = userForm.phone_number;
    const type = isOwner ? 'owner' : 'tenant';

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${location.origin}/auth/callback`,
          data: {
            email: email,
            first_name: first_name,
            last_name: last_name,
            phone_number: phone_number,
            type: type,
          },
        },
      });

      console.log('AuthForm data: ', data);
      console.log('AuthForm error: ', error);

      if (error) {
        setErrors({
          signUp:
            'Une erreure est survenue lors de la création de votre compte. Veuillez réessayer, ou nous contacter si celle-ci persiste.',
        });
        return;
      }

      setSignUpSuccessMessage(true);
      // router.push("/user/premiere-connexion");
    } catch (error) {
      console.warn(error);
      setErrors({
        signUp:
          'Une erreure est survenue lors de la création de votre compte. Veuillez réessayer, ou nous contacter si celle-ci persiste.',
      });
      return;
    }

    // Redirect to onboarding if owner or to tenant page
    // if (userForm.type === "owner") {
    //   router.push("/user/owner/onboarding");
    // } else {
    //   router.push("/user/tenant");
    // }
  };

  const handleSignIn = async () => {
    setIsLoading(true);
    const email = userForm.email;
    const password = userForm.password;

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      console.log('AuthForm signin data: ', data);

      if (error) {
        setErrors({ password: 'Email ou mot de passe incorrect' });
        return;
      }

      closeModal?.();

      router.refresh();

      setIsLoading(false);
    } catch (error) {
      console.log('error: ', error);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-5 sm:p-5">
      {signUpSuccessMessage ? (
        <>
          {errors.signUp ? (
            <>
              <p className="text-orangeDK text-lg font-semibold  sm:text-4xl">
                Une erreur est survenue!
              </p>
              <p className="text-lg md:text-xl 2xl:px-32">{errors.signUp}</p>
            </>
          ) : (
            <>
              <p className="text-greenDK text-lg font-semibold  sm:text-4xl">
                Bienvenue!
              </p>
              <p className="text-lg md:text-xl 2xl:px-32">
                Un email de confirmation vous a été envoyé. Veuillez cliquer sur
                le lien pour confirmer votre inscription.
              </p>
            </>
          )}
        </>
      ) : (
        <>
          <p className="text-greenDK text-lg font-semibold  sm:text-2xl">
            {formType === 'signIn' ? 'Connexion' : 'Inscription'}
          </p>
          {formType === 'signUp' && (
            <>
              <input
                type="text"
                name="first_name"
                onChange={handleChange}
                value={userForm.first_name}
                className="border-grayDK w-full rounded-[8px] border p-4 text-xs sm:text-sm"
                placeholder="Prénom"
              />
              <input
                type="text"
                name="last_name"
                onChange={handleChange}
                value={userForm.last_name}
                className="border-grayDK w-full rounded-[8px] border p-4 text-xs sm:text-sm"
                placeholder="Nom"
              />
            </>
          )}
          <input
            type="email"
            name="email"
            onChange={handleChange}
            value={userForm.email}
            className="border-grayDK w-full rounded-[8px] border p-4 text-xs sm:text-sm"
            placeholder="Adresse email*"
            required
          />
          {formType === 'signUp' && (
            <input
              type="tel"
              name="phone_number"
              onChange={handleChange}
              value={userForm.phone_number}
              className="border-grayDK w-full rounded-[8px] border p-4 text-xs sm:text-sm"
              placeholder="06 01 02 03 04"
            />
          )}
          <div>
            <input
              type="password"
              name="password"
              onChange={handleChange}
              value={userForm.password}
              className="border-grayDK w-full rounded-[8px] border p-4 text-xs sm:text-sm"
              placeholder="Mot de passe*"
              required
            />
            {errors?.password && (
              <p className="mt-2 text-start text-red-500">{errors?.password}</p>
            )}
          </div>
          {formType === 'signUp' && (
            <div>
              <input
                type="password"
                name="password_confirmation"
                onChange={handleChange}
                value={userForm.password_confirmation}
                className="border-grayDK w-full rounded-[8px] border p-4 text-xs sm:text-sm"
                placeholder="Confirmation du mot de passe*"
                required
              />
              {userForm.password !== userForm.password_confirmation && (
                <div className="text-start">
                  <span className="text-sm text-red-500">
                    Les mots de passe ne correspondent pas
                  </span>
                </div>
              )}
            </div>
          )}
          {formType === 'signUp' && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  name="is_owner"
                  checked={isOwner}
                  onChange={handleChange}
                  style={{ appearance: 'none' }}
                  className="border-greenDK text-greenDK cursor-pointer border-2 p-2 outline-none"
                />
                <label htmlFor="is_owner" className="text-xs sm:text-sm">
                  Je suis propriétaire d'un bien à louer
                </label>
              </div>
            </div>
          )}
          {formType === 'signIn' ? (
            <>
              <button
                onClick={handleSignIn}
                className="bg-greenDK rounded-[8px] p-4 text-white sm:text-lg"
              >
                {isLoading ? 'Connexion...' : 'Accéder à mon compte'}
              </button>
              <button
                onClick={() => setFormType('signUp')}
                className="text-greenDK text-xs underline sm:text-sm"
              >
                Mot de passe oublié
              </button>
              <div className="flex items-center justify-center gap-2 text-xs sm:text-sm">
                <p className="text-grayDK">
                  Vous n'avez pas encore de compte ?
                </p>
                <button
                  onClick={() => setFormType('signUp')}
                  className="text-greenDK underline"
                >
                  Inscrivez-vous
                </button>
              </div>
            </>
          ) : (
            <>
              <button
                onClick={handleSignUp}
                className="bg-greenDK rounded-[8px] p-4 text-white sm:text-lg"
              >
                Créer mon compte
              </button>
              <p className="text-xs sm:text-sm">
                En m'inscrivant je confirme que j'accepte les{' '}
                <Link
                  href="/conditions-generales-utilisations"
                  className="text-greenDK underline"
                >
                  conditions d'utilisation.
                </Link>
              </p>
              <div className="flex items-center justify-center gap-2 text-xs sm:text-sm">
                <p className="text-grayDK">Déja inscrit ?</p>
                <button
                  onClick={() => setFormType('signIn')}
                  className="text-greenDK underline"
                >
                  Connectez-vous
                </button>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
