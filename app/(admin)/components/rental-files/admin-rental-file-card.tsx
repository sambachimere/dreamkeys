export type AdminRentalFileCardProps = {
  tenantFile: any;
};

export function AdminRentalFileCard({ tenantFile }: AdminRentalFileCardProps) {
  console.log('tenantFile', tenantFile);

  return (
    <div className="shadow-shadowDK flex flex-col justify-between rounded-lg bg-white p-4">
      <h3 className="mb-4 text-2xl font-semibold">
        Dossier n° {tenantFile.tenant_file_id}
      </h3>

      <div className="space-y-2">
        <h1 className="text-greenDK text-xl">Informations générales</h1>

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
      <button className="bg-greenDK mt-4 w-full rounded-full px-4 py-2 text-white">
        Voir le dossier
      </button>
    </div>
  );
}
