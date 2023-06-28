import Link from "next/link";
import { useSession } from "@supabase/auth-helpers-react";
import { useState } from "react";
import Image from "next/image";

import { NewsletterForm } from "@/components/UI/NewsletterForm";
import Logo from "@/public/logo.png";
import { CodeAccesModal } from "@/components/UI/Modal/CodeAccesModal";
import { SignInModal } from "@/components/UI/Modal/SignInModal";

export default function Home() {
  const session = useSession();

  console.log("current session", session);
  return <LandingPage />;
}

function LandingPage({}) {
  const [code, setCode] = useState("");
  const [showModalCodeAcces, setShowModalCodeAcces] = useState(false);
  const [showModalSignInAccess, setShowModalSignInAcces] = useState(false);

  function handleSubmitCode() {
    if (code === "DreamKeys2023") {
      setShowModalSignInAcces(true);
    }
    setShowModalCodeAcces(false);
  }

  return (
    <div className="w-full flex flex-col items-center justify-between text-center h-screen py-20 bg-white ">
      <h1 className="text-2xl md:text-3xl text-[#1C2E41]">Bientôt disponible</h1>
      <Image src={Logo} alt="Logo DreamKeys" className="w-[800px] px-4" />
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-4">
          <h1 className="text-2xl md:text-3xl text-[#1C2E41]">Nous vous contacterons au lancement !</h1>
          <NewsletterForm />
        </div>
        <div className="px-5">
          <hr />
        </div>
        <div className="px-5">
          <button
            onClick={() => setShowModalCodeAcces(true)}
            className="border rounded-[8px] bg-greenDK text-white text-2xl px-5 py-4"
          >
            J'ai un code d'accès à la version test
          </button>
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
      {showModalSignInAccess && (
        <SignInModal
          openModal={showModalSignInAccess}
          setOpenModal={setShowModalSignInAcces}
          onXMarkIconClick={(e) => {
            setShowModalSignInAcces(false);
          }}
          handleEnterCode={(e) => setCode(e.target.value)}
          handleSubmitCode={handleSubmitCode}
        />
      )}
    </div>
  );
}
