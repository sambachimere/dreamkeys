import { TenantFilesWithAllRelations } from "@/services/client/tenant-files-service";
import { useTranslation } from "react-i18next";

export type AdminRentalFileCardProps = {
  tenantFile: TenantFilesWithAllRelations;
};
export function AdminRentalFileCard({ tenantFile }: AdminRentalFileCardProps) {
  const { t } = useTranslation();
  console.log("tenantFile", tenantFile);

  return (
    <div className="flex flex-col justify-between rounded-lg bg-white p-4 shadow-shadowDK">
      <h3 className="mb-4 text-2xl font-semibold">Dossier n° {tenantFile.tenant_file_id}</h3>

      <div className="space-y-2">
        <h1 className="text-xl text-greenDK">Informations générales</h1>

        <div className="flex items-center gap-2">
          <p className="font-semibold">User :</p>
          <p>
            {tenantFile.profiles.first_name} {tenantFile.profiles.last_name}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <p className="font-semibold">Composition de la location:</p>
          <p>{tenantFile.rental_composition ? t("_RentalCompositions_" + tenantFile.rental_composition) : "N/A"}</p>
        </div>

        <div className="flex items-center gap-2">
          <p className="font-semibold">Emménagement souhaité:</p>
          <p>
            {tenantFile.prefered_move_in_timescope
              ? t("_PreferedMoveInTimescopes_" + tenantFile.prefered_move_in_timescope)
              : "N/A"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <p className="font-semibold">Durée souhaitée:</p>
          <p>
            {tenantFile.prefered_move_in_timescope
              ? t("_PreferedRentalDurations_" + tenantFile.prefered_rental_duration)
              : "N/A"}
          </p>
        </div>
      </div>
      <button className="mt-4 w-full rounded-full bg-greenDK px-4 py-2 text-white">Voir le dossier</button>
    </div>
  );
}
