import { AuthGuard } from "@/layouts/AuthGuard";
import { useSession } from "@supabase/auth-helpers-react";
import type { NextPage } from "next";
import Link from "next/link";

const OwnerPage: NextPage = () => {
  const session = useSession();

  return (
    <AuthGuard>
      <div className="w-full h-full flex flex-col items-center">
        <header className="flex flex-col justify-center m-4 text-center">
          <h2>Owner home</h2>
          <div className="w-full flex justify-center space-x-4 mt-2">
            <Link href="owner/properties">Properties</Link>
            <Link href="owner/interventions">Intervention</Link>
            <Link href="owner/tenant-search">Recherche de locataires</Link>
          </div>
        </header>
      </div>
    </AuthGuard>
  );
};

export default OwnerPage;
