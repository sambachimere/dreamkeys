import { Metadata } from "next";

import { SignUpSecondStep } from "./sign-up-second-step";
import { SPONSORSHIP_PARAMS } from "@/services/client/sponsorship-service";

export const metadata: Metadata = {
  title: "DreamKeys | Connexion",
  description: "Page de création de compte.",
};

export default function Page({searchParams}) {
  return <SignUpSecondStep  referralCode={searchParams[SPONSORSHIP_PARAMS.REFERRAL_CODE]}/>;
}
