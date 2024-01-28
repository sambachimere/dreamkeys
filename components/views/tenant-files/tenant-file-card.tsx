import { TenantFiles, deleteTenantFilesById, updateTenantFile } from "@/services/client/tenant-files-service";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

type TenantFileCardProps = {
  tenantFile: TenantFiles["Row"];
  refreshCallback?: () => any;
};

export function TenantFileCard({ tenantFile, refreshCallback }: TenantFileCardProps) {
  const router = useRouter();
  const [currentTenantFileForm, setCurrentTenantFileForm] = useState<TenantFiles["Update"]>({
    ...tenantFile,
  });

  useEffect(() => {
    resetCurrentTenantFileForm();
  }, [tenantFile]);

  async function deleteTenantFile(tenantFileId: TenantFiles["Row"]["tenant_file_id"]) {
    await deleteTenantFilesById({
      tenantFileId,
    });

    refreshCallback?.();
  }

  async function updateCurrentTenantFile() {
    await updateTenantFile({
      tenantFile: currentTenantFileForm,
    });
    // // console.log("updateCurrentTenantFile", tenantFile.tenant_file_id);

    refreshCallback?.();
  }

  function resetCurrentTenantFileForm() {
    setCurrentTenantFileForm({
      ...tenantFile,
    });
  }

  return (
    <div className="border p-4">
      <div onClick={(e) => e.stopPropagation()}>
        <div>
          <label htmlFor="tenant_file_id">tenant_file_id :</label>
          <input type="text" value={currentTenantFileForm.tenant_file_id || ""} disabled />
        </div>

        <div>
          <label htmlFor="user_id">user_id :</label>
          <input
            type="text"
            value={currentTenantFileForm.user_id || ""}
            onChange={(e) => setCurrentTenantFileForm((curr) => ({ ...curr, user_id: e.target.value }))}
          />
        </div>

        <div>
          <label htmlFor="rental_start_date">rental_start_date :</label>
          <input
            type="datetime"
            value={currentTenantFileForm.rental_start_date || ""}
            onChange={(e) => setCurrentTenantFileForm((curr) => ({ ...curr, rental_start_date: e.target.value }))}
          />
        </div>

        <div>
          <label htmlFor="rental_end_date">rental_end_date :</label>
          <input
            type="datetime"
            value={currentTenantFileForm.rental_end_date || ""}
            onChange={(e) => setCurrentTenantFileForm((curr) => ({ ...curr, rental_end_date: e.target.value }))}
          />
        </div>

        <div>
          <label htmlFor="created_at">created_at :</label>
          <input type="datetime" value={currentTenantFileForm.created_at || ""} disabled />
        </div>

        <footer className="flex justify-between">
          <div>
            <button className="border border-red-600" onClick={() => deleteTenantFile(tenantFile.tenant_file_id)}>
              Delete
            </button>
            <button className="border border-green-600" onClick={() => resetCurrentTenantFileForm()}>
              Reset
            </button>
            <button className="border border-orange-400" onClick={() => updateCurrentTenantFile()}>
              Update
            </button>
          </div>

          <div>
            <Link href={`${router.asPath}/${tenantFile.tenant_file_id}`}>
              <button>Go to details {"->"}</button>
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
