// "use client";

import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const supabase = createClientComponentClient();

  const handleSignUp = async () => {
    await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${location.origin}/auth/callback`,
      },
    });
    router.refresh();
  };

  const handleSignIn = async () => {
    await supabase.auth.signInWithPassword({
      email,
      password,
    });
    // router.refresh();a
    router.push("/user/owner");
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.refresh();
  };

  return (
    <div className="flex flex-col gap-5 px-5 pb-5">
      <input
        name="email"
        onChange={(e) => setEmail(e.target.value)}
        value={email}
        className="rounded-[8px] w-full border border-grayDK p-5 text-lg"
        placeholder="Votre adresse email"
      />
      <input
        type="password"
        name="password"
        onChange={(e) => setPassword(e.target.value)}
        value={password}
        className="rounded-[8px] w-full border border-grayDK p-5 text-lg"
        placeholder="Votre mot de passe"
      />
      <button onClick={handleSignIn} className="p-5 bg-greenDK text-white rounded-[8px] text-lg">
        Accéder à mon compte
      </button>
      <p className="text-grayDK text-lg">Vous n'avez pas encore de compte ?</p>
      <button onClick={() => {}} className="text-greenDK underline text-lg">
        Inscrivez-vous
      </button>
    </div>
  );
}
