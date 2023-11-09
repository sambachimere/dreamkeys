import { useEffect, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { createClient } from "@/lib/supabase/client";
import { signIn, signUp } from "@/app/actions";
import { AuthenticationErrors } from "@/types/auth-types";
import { ExclamationCircleIcon } from "@heroicons/react/24/outline";

type ErrorsType = {
  password?: string;
  signUp?: string;
};

export default function AuthForm({ noRedirection, closeModal }: { noRedirection?: boolean; closeModal?: () => void }) {
  const router = useRouter();
  const supabase = createClient();
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [formType, setFormType] = useState("signIn");
  const [userForm, setUserForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone_number: "",
    password: "",
    password_confirmation: "",
    type: "",
  });
  const [isOwner, setIsOwner] = useState(false);
  const [errors, setErrors] = useState<ErrorsType>({});
  const [signUpSuccessMessage, setSignUpSuccessMessage] = useState<boolean>(false);

  function handleChange(e) {
    if (e.target.name === "is_owner") {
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
    const type = isOwner ? "owner" : "tenant";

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

      console.log("AuthForm data: ", data);
      console.log("AuthForm error: ", error);

      if (error) {
        setErrors({
          signUp:
            "Une erreure est survenue lors de la création de votre compte. Veuillez réessayer, ou nous contacter si celle-ci persiste.",
        });
        return;
      }

      setSignUpSuccessMessage(true);
      // router.push("/user/premiere-connexion");
    } catch (error) {
      console.log(error);
      setErrors({
        signUp:
          "Une erreure est survenue lors de la création de votre compte. Veuillez réessayer, ou nous contacter si celle-ci persiste.",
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

      // console.log("AuthForm signin data: ", data);

      if (error) {
        setErrors({ password: "Email ou mot de passe incorrect" });
        return;
      }

      closeModal?.();

      router.refresh();

      setIsLoading(false);
    } catch (error) {
      console.log("error: ", error);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-5 sm:p-5">
      {formType === "signIn" ? (
        <SignInForm showForgetPassword={undefined} showSignUp={() => setFormType("signUp")} />
      ) : (
        <SignUpForm showSignIn={() => setFormType("signIn")} />
      )}
    </div>
  );
}

function SignInForm({ showForgetPassword, showSignUp }) {
  const [code, action] = useFormState(signIn, undefined);
  const { pending } = useFormStatus();

  function displayError() {
    if (code === AuthenticationErrors.SIGN_IN_ERROR) {
      return (
        <div className="flex h-8 items-end space-x-1">
          <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
          <p aria-live="polite" className="text-sm text-red-500">
            Email ou mot de passe incorrect
          </p>
        </div>
      );
    } else if (code === AuthenticationErrors.TO_BE_DELETED) {
      return (
        <div className="flex h-8 items-end space-x-1">
          <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
          <p aria-live="polite" className="text-sm text-red-500">
            Votre compte a été supprimé. Veuillez nous contacter pour plus d'informations.
          </p>
        </div>
      );
    } else {
      return null;
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <p className="font-semibold text-lg sm:text-2xl  text-greenDK">Connexion</p>

      <form action={action} className="flex flex-col gap-5">
        <input
          type="email"
          name="email"
          placeholder="Adresse email"
          required
          className="rounded-[8px] w-full border border-grayDK p-4 text-xs sm:text-sm"
        />

        <div>
          <input
            type="password"
            name="password"
            placeholder="Mot de passe"
            required
            minLength={6}
            className="rounded-[8px] w-full border border-grayDK p-4 text-xs sm:text-sm"
          />
        </div>

        <button aria-disabled={pending} className="p-4 bg-greenDK text-white rounded-[8px] sm:text-lg disabled:opacity-90">
          {pending ? "Connexion..." : "Accéder à mon compte"}
        </button>
        {/* {code === AuthenticationErrors.SIGN_IN_ERROR && (
          <div className="flex h-8 items-end space-x-1">
            <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
            <p aria-live="polite" className="text-sm text-red-500">
              Email ou mot de passe incorrect
            </p>
          </div>
        )} */}
        {displayError()}
      </form>
      <button onClick={showForgetPassword} className="text-greenDK underline text-xs sm:text-sm">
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

  return code === AuthenticationErrors.SUCCESSFUL_SIGN_UP ? (
    <div className="flex flex-col gap-5">
      <p className="font-semibold text-lg sm:text-4xl  text-greenDK">Bienvenue!</p>
      <p className="text-lg md:text-xl 2xl:px-32">
        Un email de confirmation vous a été envoyé. Veuillez cliquer sur le lien pour confirmer votre inscription.
      </p>
    </div>
  ) : (
    <div className="flex flex-col gap-5">
      <p className="font-semibold text-lg sm:text-2xl  text-greenDK">Inscription</p>

      <form action={action} className="flex flex-col gap-5">
        <input
          type="text"
          name="first_name"
          placeholder="Prénom"
          required
          className="rounded-[8px] w-full border border-grayDK p-4 text-xs sm:text-sm"
        />
        <input
          type="text"
          name="last_name"
          placeholder="Nom"
          required
          className="rounded-[8px] w-full border border-grayDK p-4 text-xs sm:text-sm"
        />
        <input
          type="email"
          name="email"
          placeholder="Adresse email"
          required
          className="rounded-[8px] w-full border border-grayDK p-4 text-xs sm:text-sm"
        />
        <input
          type="tel"
          name="phone_number"
          placeholder="06 01 02 03 04"
          required
          className="rounded-[8px] w-full border border-grayDK p-4 text-xs sm:text-sm"
        />
        <input
          type="password"
          name="password"
          placeholder="Mot de passe"
          required
          minLength={6}
          className="rounded-[8px] w-full border border-grayDK p-4 text-xs sm:text-sm"
        />
        <input
          type="password"
          name="password_confirmation"
          placeholder="Confirmation du mot de passe*"
          required
          minLength={6}
          className="rounded-[8px] w-full border border-grayDK p-4 text-xs sm:text-sm"
        />
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            name="is_owner"
            style={{ appearance: "none" }}
            className="p-2 text-greenDK border-2 border-greenDK outline-none cursor-pointer"
          />
          <label htmlFor="is_owner" className="text-xs sm:text-sm">
            Je suis propriétaire d'un bien à louer
          </label>
        </div>
        <button aria-disabled={pending} className="p-4 bg-greenDK text-white rounded-[8px] sm:text-lg disabled:opacity-90">
          {pending ? "Inscription..." : "Créer mon compte"}
        </button>
        {code === AuthenticationErrors.PASSWORDS_DO_NOT_MATCH && (
          <div className="flex h-8 items-end space-x-1">
            <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
            <p aria-live="polite" className="text-sm text-red-500">
              Les mots de passe ne correspondent pas
            </p>
          </div>
        )}
        {code === AuthenticationErrors.SIGN_UP_ERROR && (
          <div className="flex h-8 items-end space-x-1">
            <ExclamationCircleIcon className="h-5 w-5 text-red-500" />
            <p aria-live="polite" className="text-sm text-red-500">
              Une erreure est survenue lors de la création de votre compte. Veuillez réessayer, ou nous contacter si celle-ci
              persiste.
            </p>
          </div>
        )}
      </form>
      <p className="text-xs sm:text-sm">
        En m'inscrivant je confirme que j'accepte les{" "}
        <Link href="/conditions-generales-utilisations" className="underline text-greenDK">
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
