// import Link from "next/link";
// import Image from "next/image";
// import { Suspense } from "react";

// import Messages from "@/app/(admin)/admin/messages";

// import Logo from "@/public/logos/logo.png";
import { redirect } from "next/navigation";

export default function Page() {
  return redirect("/admin/dashboard");
  // return (
  //   <div className="flex min-h-screen flex-col items-center bg-background">
  //     <div className="flex w-full flex-1 flex-col justify-center gap-5 px-8 sm:max-w-xl">
  //       <Link
  //         href="/"
  //         className="hover:bg-btn-background-hover group absolute left-8 top-8 flex items-center rounded-md bg-orangeDK px-4 py-2 text-sm text-white no-underline"
  //       >
  //         <svg
  //           xmlns="http://www.w3.org/2000/svg"
  //           width="24"
  //           height="24"
  //           viewBox="0 0 24 24"
  //           fill="none"
  //           stroke="currentColor"
  //           strokeWidth="2"
  //           strokeLinecap="round"
  //           strokeLinejoin="round"
  //           className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1"
  //         >
  //           <polyline points="15 18 9 12 15 6" />
  //         </svg>{" "}
  //         Retour
  //       </Link>

  //       <Image src={Logo} alt="Logo DreamKeys" className="" />

  //       <h3 className="text-center text-3xl">Connexion Administrateur</h3>

  //       <div>
  //         <form
  //           className="flex w-full flex-1 flex-col justify-center gap-2 p-10 text-foreground shadow-shadowDK"
  //           action="/auth/admin-sign-in"
  //           method="post"
  //         >
  //           <label className="text-md" htmlFor="email">
  //             Email
  //           </label>
  //           <input
  //             className="mb-6 rounded-md border bg-inherit px-4 py-2"
  //             name="email"
  //             placeholder="prenom.nom@dreamkeys.com"
  //             required
  //           />
  //           <label className="text-md" htmlFor="password">
  //             Mot de passe
  //           </label>
  //           <input
  //             className="mb-6 rounded-md border bg-inherit px-4 py-2"
  //             type="password"
  //             name="password"
  //             placeholder="••••••••"
  //             required
  //           />
  //           <button className="mb-2 rounded bg-greenDK px-4 py-2 text-white">Connexion</button>

  //           <Suspense>
  //             <Messages />
  //           </Suspense>
  //         </form>
  //       </div>
  //     </div>
  //   </div>
  // );
}
