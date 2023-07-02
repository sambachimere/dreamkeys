// "use client";

import { supabase } from "@/utils/supabase";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { set } from "date-fns";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AuthForm() {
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
  const router = useRouter();
  // const supabase = createClientComponentClient();

  function handleChange(e) {
    if (e.target.name === "is_owner") {
      setIsOwner(!isOwner);
    }

    setUserForm((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
      type: isOwner ? "owner" : "tenant",
    }));
  }

  const handleSignUp = async () => {
    const email = userForm.email;
    const password = userForm.password;
    await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${location.origin}/auth/callback`,
      },
    });
    if (userForm.type === "owner") {
      router.push("/user/owner");
    } else {
      router.push("/user/tenant");
    }
  };

  const handleSignIn = async () => {
    const email = userForm.email;
    const password = userForm.password;
    await supabase.auth.signInWithPassword({
      email,
      password,
    });
    // router.refresh();a
    router.push("/user/owner");
  };

  return (
    <div className="flex flex-col gap-5 sm:p-5">
      <p className="font-semibold text-lg sm:text-2xl  text-greenDK">{formType === "signIn" ? "Connexion" : "Inscription"}</p>
      {formType === "signUp" && (
        <>
          <input
            type="text"
            name="first_name"
            onChange={handleChange}
            value={userForm.first_name}
            className="rounded-[8px] w-full border border-grayDK p-4 text-xs sm:text-sm"
            placeholder="Prénom"
          />
          <input
            type="text"
            name="last_name"
            onChange={handleChange}
            value={userForm.last_name}
            className="rounded-[8px] w-full border border-grayDK p-4 text-xs sm:text-sm"
            placeholder="Nom"
          />
        </>
      )}
      <input
        type="email"
        name="email"
        onChange={handleChange}
        value={userForm.email}
        className="rounded-[8px] w-full border border-grayDK p-4 text-xs sm:text-sm"
        placeholder="Adresse email"
        required
      />
      {formType === "signUp" && (
        <input
          type="tel"
          name="phone_number"
          onChange={handleChange}
          value={userForm.phone_number}
          className="rounded-[8px] w-full border border-grayDK p-4 text-xs sm:text-sm"
          placeholder="06 01 02 03 04"
        />
      )}
      <input
        type="password"
        name="password"
        onChange={handleChange}
        value={userForm.password}
        className="rounded-[8px] w-full border border-grayDK p-4 text-xs sm:text-sm"
        placeholder="Mot de passe"
        required
      />
      {formType === "signUp" && (
        <input
          type="password"
          name="password_confirmation"
          onChange={handleChange}
          value={userForm.password_confirmation}
          className="rounded-[8px] w-full border border-grayDK p-4 text-xs sm:text-sm"
          placeholder="Confirmation du mot de passe"
          required
        />
      )}
      {formType === "signUp" && (
        <div className="flex flex-col gap-2">
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              name="is_owner"
              checked={isOwner}
              onChange={handleChange}
              style={{ appearance: "none" }}
              className="p-2 text-greenDK border-2 border-greenDK outline-none cursor-pointer"
              required
            />
            <label htmlFor="is_owner" className="text-xs sm:text-sm">
              Je suis propriétaire d'un bien à louer
            </label>
          </div>
        </div>
      )}
      {formType === "signIn" ? (
        <>
          <button onClick={handleSignIn} className="p-4 bg-greenDK text-white rounded-[8px] sm:text-lg">
            Accéder à mon compte
          </button>
          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm">
            <p className="text-grayDK">Vous n'avez pas encore de compte ?</p>
            <button onClick={() => setFormType("signUp")} className="text-greenDK underline">
              Inscrivez-vous
            </button>
          </div>
        </>
      ) : (
        <>
          <button onClick={handleSignUp} className="p-4 bg-greenDK text-white rounded-[8px] sm:text-lg">
            Créer mon compte
          </button>
          <p className="text-xs sm:text-sm">
            En m'inscrivant je confirme que j'accepte les{" "}
            <Link href="/conditions-generales-utilisations" className="underline text-greenDK">
              conditions d'utilisation.
            </Link>
          </p>
          <div className="flex items-center justify-center gap-2 text-xs sm:text-sm">
            <p className="text-grayDK">Déja inscrit ?</p>
            <button onClick={() => setFormType("signIn")} className="text-greenDK underline">
              Connectez-vous
            </button>
          </div>
        </>
      )}
    </div>
  );
}
