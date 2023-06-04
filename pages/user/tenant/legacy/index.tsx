import type { NextPage } from "next";
import Link from "next/link";

const TenantPage: NextPage = () => {
  return (
    <div className="flex flex-col p-4">
      <header className="flex justify-center space-x-2">
        <Link href="/user/tenant/tenant-files">Dossiers locataires</Link>
        <Link href="/user/tenant/properties-search">Recherches de logements</Link>
      </header>

      <p>TenantPage</p>
    </div>
  );
};

export default TenantPage;
