'use client';

import Link from 'next/link';

import { AdminRentalFileCard } from '@/components/views/rental-files/admin/admin-rental-file-card';
import { TenantFilesWithAllRelations } from '@/services/client/tenant-files-service';

export type AdminRentalFilesProps = {
  tenantFiles: TenantFilesWithAllRelations[];
};
export const AdminRentalFiles = ({ tenantFiles }: AdminRentalFilesProps) => {
  return (
    <div className="p-4">
      <header className="mb-8">
        <h2 className="text-4xl">Dossiers locatifs</h2>
      </header>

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
