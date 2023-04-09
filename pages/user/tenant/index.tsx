import { AuthGuard } from "@/layouts/AuthGuard";
import {
  createUserTenantFile,
  deleteTenantFilesById,
  getTenantFilesByUserId,
  TenantFiles,
} from "@/services/TenantFilesService";
import { useSession } from "@supabase/auth-helpers-react";
import type { NextPage } from "next";
import { FormEvent, useEffect, useState } from "react";

const TenantPage: NextPage = () => {
  const session = useSession();
  const [tenantFiles, setTenantFiles] = useState<TenantFiles["Row"][]>([]);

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

    await createUserTenantFile({
      createParams: {
        tenant_id: session?.user.id,
      },
    }).then(() => getTenantFiles());
  }

  async function deleteTenantFile(tenantFileId: TenantFiles["Row"]["tenant_file_id"]) {
    await deleteTenantFilesById({
      tenantFileId,
    }).then(() => getTenantFiles());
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
            <form onSubmit={(e) => createTenantFile(e)}>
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
                <div className="" key={`tenant-file-${tenantFile.tenant_file_id}`}>
                  <p>tenant_file_id : {tenantFile.tenant_file_id}</p>
                  <h3>tenant_id : {tenantFile.tenant_id}</h3>
                  <p>created_at : {tenantFile.created_at}</p>

                  <button
                    className="border border-red-600"
                    onClick={() => deleteTenantFile(tenantFile.tenant_file_id)}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
};

export default TenantPage;
