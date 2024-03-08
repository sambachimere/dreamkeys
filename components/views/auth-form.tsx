import { useEffect, useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

import { createClient } from '@/lib/supabase/client';
import { signIn, signUp, forgotPassword } from '@/app/actions';
import { AuthenticationStatuses } from '@/types/auth-types';
import { ExclamationCircleIcon } from '@heroicons/react/24/outline';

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
  const [formType, setFormType] = useState('signIn');

  function displayForm() {
    if (formType === 'signIn') {
      return (
        <SignInForm
          showForgetPassword={() => setFormType('forgotPassword')}
          showSignUp={() => setFormType('signUp')}
        />
      );
    } else if (formType === 'signUp') {
      return <SignUpForm showSignIn={() => setFormType('signIn')} />;
    } else if (formType === 'forgotPassword') {
      return <ForgotPasswordForm showSignIn={() => setFormType('signIn')} />;
    }
  }

  return <div className="flex flex-col gap-5 sm:p-5">{displayForm()}</div>;
}

function SignInForm({ showForgetPassword, showSignUp }) {
  const [code, action] = useFormState(signIn, undefined);
  const { pending } = useFormStatus();

  function displayError() {
    if (code === AuthenticationStatuses.SIGN_IN_ERROR) {
      return (
        <div className="flex h-8 items-end space-x-1">
          <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
          <p aria-live="polite" className="text-sm text-red-500">
            Email ou mot de passe incorrect
          </p>
        </div>
      );
    } else if (code === AuthenticationStatuses.TO_BE_DELETED) {
      return (
        <div className="flex h-8 items-end space-x-1">
          <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
          <p aria-live="polite" className="text-sm text-red-500">
            Votre compte a été supprimé. Veuillez nous contacter pour plus
            d'informations.
          </p>
        </div>
      );
    } else {
      return null;
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <p className="text-greenDK text-center text-lg font-semibold sm:text-2xl">
        Connexion
      </p>

      <form action={action} className="flex flex-col gap-5">
        <input
          type="email"
          name="email"
          placeholder="Adresse email"
          required
          className="border-grayDK w-full rounded-[8px] border p-4 text-xs sm:text-sm"
        />

        <div>
          <input
            type="password"
            name="password"
            placeholder="Mot de passe"
            required
            minLength={6}
            className="border-grayDK w-full rounded-[8px] border p-4 text-xs sm:text-sm"
          />
        </div>

        <button
          aria-disabled={pending}
          className="bg-greenDK rounded-[8px] p-4 text-white disabled:opacity-90 sm:text-lg"
        >
          {pending ? 'Connexion...' : 'Accéder à mon compte'}
        </button>
        {/* {code === AuthenticationStatuses.SIGN_IN_ERROR && (
          <div className="flex h-8 items-end space-x-1">
            <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
            <p aria-live="polite" className="text-sm text-red-500">
              Email ou mot de passe incorrect
            </p>
          </div>
        )} */}
        {displayError()}
      </form>
      <button
        onClick={showForgetPassword}
        className="text-greenDK text-xs underline sm:text-sm"
      >
        Mot de passe oublié
      </button>
      <div className="flex items-center justify-center gap-2 text-xs sm:text-sm">
        <p className="text-grayDK">Vous n'avez pas encore de compte ?</p>
        <button onClick={showSignUp} className="text-greenDK underline">
          Inscrivez-vous
        </button>
      </div>
    </div>
  );
}

function SignUpForm({ showSignIn }) {
  const [code, action] = useFormState(signUp, undefined);
  const { pending } = useFormStatus();

  return code === AuthenticationStatuses.SUCCESSFUL_SIGN_UP ? (
    <div className="flex flex-col gap-5">
      <p className="text-greenDK text-lg font-semibold  sm:text-3xl">
        Bienvenue!
      </p>
      <p className="text-lg md:text-xl 2xl:px-32">
        Un email de confirmation vous a été envoyé. Veuillez cliquer sur le lien
        pour confirmer votre inscription.
      </p>
    </div>
  ) : (
    <div className="flex flex-col gap-5">
      <p className="text-greenDK text-lg font-semibold  sm:text-2xl">
        Inscription
      </p>

      <form action={action} className="flex flex-col gap-5">
        <input
          type="text"
          name="first_name"
          placeholder="Prénom"
          required
          className="border-grayDK w-full rounded-[8px] border p-4 text-xs sm:text-sm"
        />
        <input
          type="text"
          name="last_name"
          placeholder="Nom"
          required
          className="border-grayDK w-full rounded-[8px] border p-4 text-xs sm:text-sm"
        />
        <input
          type="email"
          name="email"
          placeholder="Adresse email"
          required
          className="border-grayDK w-full rounded-[8px] border p-4 text-xs sm:text-sm"
        />
        <input
          type="tel"
          name="phone_number"
          placeholder="06 01 02 03 04"
          required
          className="border-grayDK w-full rounded-[8px] border p-4 text-xs sm:text-sm"
        />
        <input
          type="password"
          name="password"
          placeholder="Mot de passe"
          required
          minLength={6}
          className="border-grayDK w-full rounded-[8px] border p-4 text-xs sm:text-sm"
        />
        <input
          type="password"
          name="password_confirmation"
          placeholder="Confirmation du mot de passe*"
          required
          minLength={6}
          className="border-grayDK w-full rounded-[8px] border p-4 text-xs sm:text-sm"
        />
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            name="is_owner"
            style={{ appearance: 'none' }}
            className="border-greenDK text-greenDK cursor-pointer border-2 p-2 outline-none"
          />
          <label htmlFor="is_owner" className="text-xs sm:text-sm">
            Je suis propriétaire d'un bien à louer
          </label>
        </div>
        <button
          aria-disabled={pending}
          className="bg-greenDK rounded-[8px] p-4 text-white disabled:opacity-90 sm:text-lg"
        >
          {pending ? 'Inscription...' : 'Créer mon compte'}
        </button>
        {code === AuthenticationStatuses.PASSWORDS_DO_NOT_MATCH && (
          <div className="flex h-8 items-end space-x-1">
            <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
            <p aria-live="polite" className="text-sm text-red-500">
              Les mots de passe ne correspondent pas
            </p>
          </div>
        )}
        {code === AuthenticationStatuses.SIGN_UP_ERROR && (
          <div className="flex h-8 items-end space-x-1">
            <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
            <p aria-live="polite" className="text-sm text-red-500">
              Une erreure est survenue lors de la création de votre compte.
              Veuillez réessayer, ou nous contacter si celle-ci persiste.
            </p>
          </div>
        )}
      </form>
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
        <button onClick={showSignIn} className="text-greenDK underline">
          Connectez-vous
        </button>
      </div>
    </div>
  );
}

function ForgotPasswordForm({ showSignIn }) {
  const [code, action] = useFormState(forgotPassword, undefined);
  const { pending } = useFormStatus();

  function displayError() {
    if (code === AuthenticationStatuses.FORGOT_PASSWORD_ERROR) {
      return (
        <div className="flex h-8 items-end space-x-1">
          <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
          <p aria-live="polite" className="text-sm text-red-500">
            Aucun compte n'est associé à cette adresse email
          </p>
        </div>
      );
    } else if (code === AuthenticationStatuses.TO_BE_DELETED) {
      return (
        <div className="flex h-8 items-end space-x-1">
          <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
          <p aria-live="polite" className="text-sm text-red-500">
            Votre compte a été supprimé. Veuillez nous contacter pour plus
            d'informations.
          </p>
        </div>
      );
    } else {
      return null;
    }
  }

  return code === AuthenticationStatuses.SUCCESSFUL_RESET_PASSWORD ? (
    <div className="flex flex-col gap-5">
      <p className="text-greenDK text-lg font-semibold  sm:text-3xl">
        Votre mot de passe a été réinitialisé
      </p>
      <p className="text-lg md:text-xl 2xl:px-32">
        Un email vous a été envoyé. Veuillez cliquer sur le lien pour créer un
        nouveau mot de passe.
      </p>
    </div>
  ) : (
    <div className="flex flex-col gap-5">
      <p className="text-greenDK text-lg font-semibold  sm:text-2xl">
        Mot de passe oublié
      </p>

      <form action={action} className="flex flex-col gap-5">
        <input
          type="email"
          name="email"
          placeholder="Adresse email"
          required
          className="border-grayDK w-full rounded-[8px] border p-4 text-xs sm:text-sm"
        />

        <button
          aria-disabled={pending}
          className="bg-greenDK rounded-[8px] p-4 text-white disabled:opacity-90 sm:text-lg"
        >
          {pending ? 'Réinitialisation...' : 'Réinitialiser mon mot de passe'}
        </button>
        {displayError()}
      </form>
      <div className="flex items-center justify-center gap-2 text-xs sm:text-sm">
        <p className="text-grayDK">Déja inscrit ?</p>
        <button onClick={showSignIn} className="text-greenDK underline">
          Connectez-vous
        </button>
      </div>
    </div>
  );
}
