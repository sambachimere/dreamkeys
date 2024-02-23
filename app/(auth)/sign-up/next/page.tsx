import { Metadata } from "next";

import { SignUpSecondStep } from "./sign-up-second-step";

export const metadata: Metadata = {
  title: "DreamKeys | Connexion",
  description: "Page de création de compte.",
};

export default function Page() {
  return <SignUpSecondStep />;
}
