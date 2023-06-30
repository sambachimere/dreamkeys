import React from "react";
import Image from "next/image";

import { NewsletterForm } from "./NewsletterForm";

import Logo from "../public/logo.png";

type Props = {};

export default function LandingPage({}: Props) {
  return (
    <div className="w-full flex flex-col items-center justify-between text-center h-screen py-20 bg-white ">
      <h1 className="text-2xl md:text-3xl text-[#1C2E41]">Bientôt disponible</h1>
      {/* <h1 className="text-6xl md:text-9xl text-[#FF4705] font-semibold">DreamKeys</h1> */}
      <Image src={Logo} alt="Logo DreamKeys" className="w-[800px] px-4" />
      <div className="space-y-4">
        <h1 className="text-2xl md:text-3xl text-[#1C2E41]">Nous vous contacterons au lancement !</h1>
        <NewsletterForm />
      </div>
    </div>
  );
}
