export type AdminRentalFileCardProps = {
  tenantFile: any;
};

export function AdminRentalFileCard({ tenantFile }: AdminRentalFileCardProps) {
  console.log("tenantFile", tenantFile);

  return (
    <div className="flex flex-col justify-between p-4 rounded-lg bg-white shadow-shadowDK">
      <h3 className="text-2xl font-semibold mb-4">Dossier n° {tenantFile.tenant_file_id}</h3>

      <div className="space-y-2">
        <h1 className="text-xl text-greenDK">Informations générales</h1>

        <div className="flex items-center gap-2">
          <p className="font-semibold">Composition de la location:</p>
          <p>{tenantFile.rental_composition}</p>
        </div>
        <div className="flex items-center gap-2">
          <p className="font-semibold">Emménagement souhaité:</p>
          <p>{tenantFile.prefered_move_in_timescope}</p>
        </div>
        <div className="flex items-center gap-2">
          <p className="font-semibold">Durée souhaitée:</p>
          <p>{tenantFile.prefered_rental_duration}</p>
        </div>
      </div>
      <button className="w-full px-4 py-2 bg-greenDK rounded-full text-white mt-4">Voir le dossier</button>
    </div>
  );
}
