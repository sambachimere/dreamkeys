import { TenantFileCard } from "@/components/TenantFiles/TenantFileCard";
import { AuthGuard } from "@/layouts/AuthGuard";
import {
  createUserTenantFile,
  deleteTenantFilesById,
  getTenantFilesByUserId,
  TenantFiles,
} from "@/services/TenantFilesService";
import { useSession } from "@supabase/auth-helpers-react";
import type { NextPage } from "next";
import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";

const TenantPage: NextPage = () => {
  const session = useSession();
  const [tenantFiles, setTenantFiles] = useState<TenantFiles["Row"][]>([]);
  const [tenantFilesForm, setTenantFilesForm] = useState<TenantFiles["Insert"]>({
    user_id: "",
    rental_start_date: "",
    rental_end_date: "",
  });

  useEffect(() => {
    if (!session?.user?.id) {
      console.log("No active session");
      return;
    }

    getTenantFiles();
  }, [session]);

  async function getTenantFiles() {
    const tenantFiles = await getTenantFilesByUserId({
      userId: session?.user.id,
    });

    console.log("tenantFiles", tenantFiles);
    setTenantFiles(tenantFiles ?? []);
  }

  async function createTenantFile(e: FormEvent) {
    e.preventDefault();
    if (!session) {
      console.log("No active session");
      return;
    }

    if (!tenantFilesForm.rental_start_date) {
      console.log('missing "rental_start_date"');
      alert('missing "rental_start_date"');
      return;
    }

    await createUserTenantFile({
      createParams: {
        user_id: session?.user.id,
        rental_start_date: tenantFilesForm.rental_start_date,
        rental_end_date: tenantFilesForm.rental_end_date,
      },
    });

    getTenantFiles();
  }

  async function deleteTenantFile(tenantFileId: TenantFiles["Row"]["tenant_file_id"]) {
    await deleteTenantFilesById({
      tenantFileId,
    });

    getTenantFiles();
  }

  return (
    <AuthGuard>
      <div className="w-full h-full flex flex-col items-center p-4">
        <header className="flex flex-col justify-center m-4">
          <h2>Owner home</h2>
        </header>

        <div className="w-full">
          <hr />

          <div className="m-4">
            <h2>Create a tenant files</h2>
            <form className="flex flex-col space-y-2" onSubmit={(e) => createTenantFile(e)}>
              <div>
                <label htmlFor="rental_start_date">rental_start_date :</label>
                <input
                  type="date"
                  id="rental_start_date"
                  name="rental_start_date"
                  value={tenantFilesForm.rental_start_date}
                  onChange={(e) =>
                    setTenantFilesForm({ ...tenantFilesForm, rental_start_date: e.target.value })
                  }
                />
              </div>

              <div>
                <label htmlFor="rental_end_date">rental_end_date :</label>
                <input
                  type="date"
                  id="rental_end_date"
                  name="rental_end_date"
                  value={tenantFilesForm.rental_end_date}
                  onChange={(e) =>
                    setTenantFilesForm({ ...tenantFilesForm, rental_end_date: e.target.value })
                  }
                />
              </div>

              <button type="submit">
                Create a tenant file for user : {session?.user.email ?? ""} ({session?.user.id ?? ""})
              </button>
            </form>
          </div>

          <hr />

          <div className="m-4">
            <h2>List of tenant files</h2>
            <div className="flex flex-col p-4 space-y-4">
              {tenantFiles.map((tenantFile) => (
                <TenantFileCard
                  key={`tenant-file-${tenantFile.tenant_file_id}`}
                  tenantFile={tenantFile}
                  refreshCallback={getTenantFiles}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
};
export default TenantPage;