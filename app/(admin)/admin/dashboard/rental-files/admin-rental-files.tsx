"use client";

import Link from "next/link";

import { AdminRentalFileCard } from "@/app/(admin)/components/admin-rental-file-card";

export const AdminRentalFiles = ({ session, tenantFiles }) => {
  return (
    <div className="p-4">
      <header className="mb-8">
        <h2 className="text-4xl">Dossiers locatifs</h2>
      </header>
      {/* 
      <div className="mb-6">
        <Link className="flex items-center gap-2" href="/admin/dashboard/properties/create">
          <div className="w-fit p-1 bg-orange-500 rounded-full text-white">
            <PlusIcon className="w-6" />
          </div>
          <p className="text-left">Ajouter un dossier locatif</p>
        </Link>
      </div> */}

      <div className="grid grid-cols-3 gap-4 py-8">
        {tenantFiles.map((tenantFile) => (
          <Link
            href={`/admin/dashboard/rental-files/${tenantFile.tenant_file_id}/applicants`}
            key={`tenant-file-${tenantFile.tenant_file_id}`}
          >
            <AdminRentalFileCard tenantFile={tenantFile} />
          </Link>
        ))}
      </div>
    </div>
  );
};
