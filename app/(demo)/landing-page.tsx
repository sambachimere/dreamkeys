"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import { NewsletterForm } from "@/components/UI/NewsletterForm";
import Logo from "@/public/logo.png";
import { CodeAccesModal } from "@/components/UI/Modal/code-acces-modal";
import { AuthModal } from "@/components/UI/Modal/auth-modal";
import { Session } from "@supabase/supabase-js";
import { redirectSignedInUser } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { getCurrentProfile } from "@/services/client/profile-service";
import { createClient } from "@/lib/supabase/client";

export default function LandingPage({ session }: { session: Session | null }) {
  const supabase = createClient();
  const router = useRouter();

  const [userSession, setUserSession] = useState<Session | null>(session);
  const [code, setCode] = useState("");
  const [showModalCodeAcces, setShowModalCodeAcces] = useState(false);
  const [showModalSignInAccess, setShowModalSignInAcces] = useState(false);

  useEffect(() => {
    // console.log("LandingPage -> session: ", session);
    // initialLoad();

    (async () => {
      const userProfile = await getCurrentProfile({ userId: session?.user?.id });
      if (!userProfile) {
        const { error } = await supabase.auth.signOut();
      }
    })();
  }, [session]);

  async function initialLoad() {
    console.log("LandingPage -> session: ", session);
    const userProfile = await getCurrentProfile({ userId: session?.user?.id });

    // console.log("LandingPage -> initialLoad -> userProfile: ", userProfile);

    if (!userProfile) return;

    redirectSignedInUser(userProfile, router);
  }

  function handleSubmitCode() {
    if (code === "DreamKeys2023") {
      // setShowModalSignInAcces(true);
      // router.push("/appartements");
      router.push("/home");
    }
    setShowModalCodeAcces(false);
  }

  async function handleDashboardAccess() {
    const userProfile = await getCurrentProfile({ userId: session?.user?.id });
    // console.log("handleDashboardAccess -> userProfile", userProfile);
    redirectSignedInUser(userProfile, router);
  }

  return (
    <div className="w-full flex flex-col items-center justify-between text-center h-screen py-20 bg-white ">
      <h1 className="text-2xl md:text-3xl text-[#1C2E41]">Bientôt disponible</h1>
      <Image src={Logo} alt="Logo DreamKeys" className="w-[800px] px-4" />
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-4">
          <h1 className="text-2xl md:text-3xl text-[#1C2E41] px-5">Nous vous contacterons au lancement !</h1>
          <NewsletterForm />
        </div>
        <div className="px-5">
          <hr />
        </div>
        <div className="px-5">
          {session?.user?.id ? (
            <button
              onClick={handleDashboardAccess}
              className="border rounded-[8px] bg-greenDK text-white text-lg sm:text-2xl px-5 py-4 w-full"
            >
              Accéder à mon compte
            </button>
          ) : (
            <button
              onClick={() => setShowModalCodeAcces(true)}
              className="border rounded-[8px] bg-greenDK text-white text-lg sm:text-2xl px-5 py-4 w-full"
            >
              J'ai un code d'accès à la version test
            </button>
          )}
        </div>
      </div>
      {showModalCodeAcces && (
        <CodeAccesModal
          openModal={showModalCodeAcces}
          setOpenModal={setShowModalCodeAcces}
          onXMarkIconClick={(e) => {
            setShowModalCodeAcces(false);
          }}
          handleEnterCode={(e) => setCode(e.target.value)}
          code={code}
          handleSubmitCode={handleSubmitCode}
        />
      )}
      {showModalSignInAccess && <AuthModal openModal={showModalSignInAccess} setOpenModal={setShowModalSignInAcces} />}
    </div>
  );
}
