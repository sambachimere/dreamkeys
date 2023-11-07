import Link from "next/link";
import Image from "next/image";

import Messages from "./messages";

import Logo from "@/public/logo.png";

export default function Page() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center">
      <div className="flex-1 flex flex-col w-full px-8 sm:max-w-xl justify-center gap-5">
        <Link
          href="/"
          className="absolute left-8 top-8 py-2 px-4 rounded-md no-underline text-white bg-orangeDK hover:bg-btn-background-hover flex items-center group text-sm"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>{" "}
          Retour
        </Link>

        <Image src={Logo} alt="Logo DreamKeys" className="" />

        <h3 className="text-center text-3xl">Connexion Administrateur</h3>

        <div>
          <form
            className="flex-1 flex flex-col w-full justify-center gap-2 text-foreground shadow-shadowDK p-10"
            action="/auth/admin-sign-in"
            method="post"
          >
            <label className="text-md" htmlFor="email">
              Email
            </label>
            <input
              className="rounded-md px-4 py-2 bg-inherit border mb-6"
              name="email"
              placeholder="prenom.nom@dreamkeys.com"
              required
            />
            <label className="text-md" htmlFor="password">
              Mot de passe
            </label>
            <input
              className="rounded-md px-4 py-2 bg-inherit border mb-6"
              type="password"
              name="password"
              placeholder="••••••••"
              required
            />
            <button className="bg-greenDK rounded px-4 py-2 text-white mb-2">Connexion</button>
            <Messages />
          </form>
        </div>
      </div>
    </div>
  );
}
