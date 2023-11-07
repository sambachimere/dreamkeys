import { format } from "date-fns";
import { Session } from "@supabase/supabase-js";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/UI/table";
import { getPropertyDocumentImageSrc, getUserPropertyDocuments } from "@/services/client/PropertiesDocumentsService";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { useMemo } from "react";
import { Loader } from "../UI/Loader/Loader";

export type PropertyDocumentsProps = {
  session: Session;
  children?: React.ReactNode;
  propertyId?: string;
};

export function PropertyDocuments({ children, propertyId }: PropertyDocumentsProps) {
  const [selectedProperty, isSelectedPropertyLoading, setCurrentPropertyTabIndex] = usePropertiesStore((state) => [
    state.selectedProperty,
    state.isSelectedPropertyLoading,
    state.setCurrentPropertyTabIndex,
  ]);

  const selectedPropertyDocuments = useMemo(() => selectedProperty?.properties_documents?.[0] ?? null, [selectedProperty]);

  async function downloadPropertyDocument(propertyDocumentPath: string) {
    const blob = await fetch(
      getPropertyDocumentImageSrc({
        propertyDocumentImagePath: propertyDocumentPath,
      })
    ).then((res) => res.blob());

    // manual programatic download
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.style.display = "none";
    a.href = url;
    a.download = propertyDocumentPath;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  }

  if (isSelectedPropertyLoading) {
    return <Loader />;
  }

  if (!selectedProperty || !selectedPropertyDocuments) {
    return <div>Property not found</div>;
  }

  if (!selectedProperty.properties_documents) {
    return <div>Property documents not found</div>;
  }

  return (
    <div className="shadow-shadowDK rounded-[8px]">
      <div className="p-5 border-b border-grayDK">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3">
          <p className="text-lg font-semibold">Documents de gestion</p>

          {/* TODO: */}
          {/* <div className="text-greenDK flex items-center cursor-pointer" onClick={() => setCurrentPropertyTabIndex(1)}>
            <ChevronRightIcon className="h-7 w-7 shrink-0" aria-hidden="true" />
            <p className="underline">Voir les diagnostics et justificatifs liés au bien</p>
          </div> */}
        </div>
        {/* <Table className="border border-grayDK">
          <TableHeader>
            <TableRow className="bg-[#E9ECEF] border border-grayDK">
              <TableHead className="text-sm font-semibold">Type de document</TableHead>
              <TableHead className="text-sm font-semibold">Date d'émission</TableHead>
              <TableHead className="text-sm font-semibold">Détails</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Mandat de gestion</TableCell>
              <TableCell>
                {selectedPropertyDocuments.certificate_of_actual_living_space_updated_at
                  ? format(new Date(selectedPropertyDocuments.certificate_of_actual_living_space_updated_at), "yyyy/MM/dd")
                  : "Indisponible"}
              </TableCell>
              {selectedPropertyDocuments.certificate_of_actual_living_space_details ? (
                <TableCell>{selectedPropertyDocuments.certificate_of_actual_living_space_details}</TableCell>
              ) : (
                <TableCell>Il n'y a pas de mandat actuellement disponible. </TableCell>
              )}
              {selectedPropertyDocuments.certificate_of_actual_living_space_path ? (
                <button
                  className="absolute bg-orangeDK py-2 px-4 text-white rounded-full top-2 right-7"
                  onClick={() => downloadPropertyDocument(selectedPropertyDocuments.certificate_of_actual_living_space_path)}
                >
                  Télécharger
                </button>
              ) : null}
            </TableRow>
          </TableBody>
        </Table> */}
        <div className="border border-grayDK">
          <div className="flex bg-[#E9ECEF] border-b border-grayDK font-semibold p-4 text-sm">
            <p className="w-full">Type de document</p>
            <p className="w-full">Date d'émission</p>
            <p className="w-full">Détails</p>
          </div>
          <div className="w-full">
            <div className="flex p-4 text-sm border-b">
              <p className="w-full">Mandat de gestion</p>
              <p className="w-full">
                {selectedPropertyDocuments.certificate_of_actual_living_space_updated_at
                  ? format(new Date(selectedPropertyDocuments.certificate_of_actual_living_space_updated_at), "yyyy/MM/dd")
                  : "Indisponible"}
              </p>
              {selectedPropertyDocuments.certificate_of_actual_living_space_details ? (
                <p className="w-full">{selectedPropertyDocuments.certificate_of_actual_living_space_details}</p>
              ) : (
                <p className="w-full">Il n'y a pas de mandat actuellement disponible. </p>
              )}
              {selectedPropertyDocuments.certificate_of_actual_living_space_path ? (
                <button
                  className="absolute bg-orangeDK py-2 px-4 text-white rounded-full top-2 right-7"
                  onClick={() =>
                    downloadPropertyDocument(String(selectedPropertyDocuments.certificate_of_actual_living_space_path))
                  }
                >
                  Télécharger
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
      <div className="p-5 border-b border-grayDK">
        <div className="flex items-center justify-between mb-3">
          <p className="text-lg font-semibold">Documents du logement</p>

          {/*
              <Link href="#" className="text-greenDK flex items-center">
                <ChevronRightIcon className="h-7 w-7 shrink-0" aria-hidden="true" />
                <p className="underline">Voir les diagnostics et justificatifs liés au bien</p>
              </Link>
            */}
        </div>
        <div className="border border-grayDK">
          <div className="flex bg-[#E9ECEF] border-b border-grayDK font-semibold p-4 text-sm">
            <p className="w-full">Type de document </p>
            <p className="w-full">Date d'émission </p>
            <p className="w-full">Détails</p>
          </div>
          <div className="w-full">
            <div className="flex p-4 text-sm border-b relative">
              <p className="w-full">Diagnostic de Performance Énergétique</p>
              <p className="w-full">
                {selectedPropertyDocuments.energy_diagnostic_updated_at
                  ? format(new Date(selectedPropertyDocuments.energy_diagnostic_updated_at), "yyyy/MM/dd")
                  : "Indisponible"}
              </p>
              {selectedPropertyDocuments.energy_diagnostic_details ? (
                <p className="w-full">{selectedPropertyDocuments.energy_diagnostic_details}</p>
              ) : (
                <p className="w-full">Il n'y a pas de diagnostic actuellement disponible. </p>
              )}
              {selectedPropertyDocuments.energy_diagnostic_path ? (
                <button
                  className="absolute bg-orangeDK py-2 px-4 text-white rounded-full bottom-2 sm:top-2 right-2 sm:right-7"
                  onClick={() => downloadPropertyDocument(String(selectedPropertyDocuments.energy_diagnostic_path))}
                >
                  Télécharger
                </button>
              ) : null}
            </div>
          </div>
          <div className="w-full">
            <div className="flex p-4 text-sm border-b relative">
              <p className="w-full">État des Risques et Pollutions</p>
              <p className="w-full">
                {selectedPropertyDocuments.state_of_risks_and_pollution_updated_at
                  ? format(new Date(selectedPropertyDocuments.state_of_risks_and_pollution_updated_at), "yyyy/MM/dd")
                  : "Indisponible"}
              </p>
              {selectedPropertyDocuments.state_of_risks_and_pollution_details ? (
                <p className="w-full">{selectedPropertyDocuments.state_of_risks_and_pollution_details}</p>
              ) : (
                <p className="w-full">Il n'y a pas de diagnostic actuellement disponible. </p>
              )}
              {selectedPropertyDocuments.state_of_risks_and_pollution_path ? (
                <button
                  className="absolute bg-orangeDK py-2 px-4 text-white rounded-full bottom-2 sm:top-2 right-2 sm:right-7"
                  onClick={() => downloadPropertyDocument(String(selectedPropertyDocuments.state_of_risks_and_pollution_path))}
                >
                  Télécharger
                </button>
              ) : null}
            </div>
          </div>
          <div className="w-full">
            <div className="flex p-4 text-sm border-b relative">
              <p className="w-full">Attestation de la surface habitable réelle</p>
              <p className="w-full">
                {selectedPropertyDocuments.certificate_of_actual_living_space_updated_at
                  ? format(new Date(selectedPropertyDocuments.certificate_of_actual_living_space_updated_at), "yyyy/MM/dd")
                  : "Indisponible"}
              </p>
              {selectedPropertyDocuments.certificate_of_actual_living_space_details ? (
                <p className="w-full">{selectedPropertyDocuments.certificate_of_actual_living_space_details}</p>
              ) : (
                <p className="w-full">Il n'y a pas de diagnostic actuellement disponible. </p>
              )}
              {selectedPropertyDocuments.certificate_of_actual_living_space_path ? (
                <button
                  className="absolute bg-orangeDK py-2 px-4 text-white rounded-full bottom-2 sm:top-2 right-2 sm:right-7"
                  onClick={() =>
                    downloadPropertyDocument(String(selectedPropertyDocuments.certificate_of_actual_living_space_path))
                  }
                >
                  Télécharger
                </button>
              ) : null}
            </div>
          </div>
          <div className="w-full">
            <div className="flex p-4 text-sm border-b relative">
              <p className="w-full">Diagnostic Amiante Parties Privatives</p>
              <p className="w-full">
                {selectedPropertyDocuments.asbestos_diagnosis_private_parts_updated_at
                  ? format(new Date(selectedPropertyDocuments.asbestos_diagnosis_private_parts_updated_at), "yyyy/MM/dd")
                  : "Indisponible"}
              </p>
              {selectedPropertyDocuments.asbestos_diagnosis_private_parts_details ? (
                <p className="w-full">{selectedPropertyDocuments.asbestos_diagnosis_private_parts_details}</p>
              ) : (
                <p className="w-full">Il n'y a pas de diagnostic actuellement disponible. </p>
              )}
              {selectedPropertyDocuments.asbestos_diagnosis_private_parts_path ? (
                <button
                  className="absolute bg-orangeDK py-2 px-4 text-white rounded-full bottom-2 sm:top-2 right-2 sm:right-7"
                  onClick={() =>
                    downloadPropertyDocument(String(selectedPropertyDocuments.asbestos_diagnosis_private_parts_path))
                  }
                >
                  Télécharger
                </button>
              ) : null}
            </div>
          </div>
          <div className="w-full">
            <div className="flex p-4 text-sm border-b relative">
              <p className="w-full">Constat de Risque d’Exposition au Plomb</p>
              <p className="w-full">
                {selectedPropertyDocuments.lead_exposure_risk_report_updated_at
                  ? format(new Date(selectedPropertyDocuments.lead_exposure_risk_report_updated_at), "yyyy/MM/dd")
                  : "Indisponible"}
              </p>
              {selectedPropertyDocuments.lead_exposure_risk_report_details ? (
                <p className="w-full">{selectedPropertyDocuments.lead_exposure_risk_report_details}</p>
              ) : (
                <p className="w-full">Il n'y a pas de diagnostic actuellement disponible. </p>
              )}
              {selectedPropertyDocuments.lead_exposure_risk_report_path ? (
                <button
                  className="absolute bg-orangeDK py-2 px-4 text-white rounded-full bottom-2 sm:top-2 right-2 sm:right-7"
                  onClick={() => downloadPropertyDocument(String(selectedPropertyDocuments.lead_exposure_risk_report_path))}
                >
                  Télécharger
                </button>
              ) : null}
            </div>
          </div>
          <div className="w-full">
            <div className="flex p-4 text-sm border-b relative">
              <p className="w-full">État des installations intérieures d’électricité</p>
              <p className="w-full">
                {selectedPropertyDocuments.condition_of_interior_electrical_installations_updated_at
                  ? format(
                      new Date(selectedPropertyDocuments.condition_of_interior_electrical_installations_updated_at),
                      "yyyy/MM/dd"
                    )
                  : "Indisponible"}
              </p>
              {selectedPropertyDocuments.condition_of_interior_electrical_installations_details ? (
                <p className="w-full">{selectedPropertyDocuments.condition_of_interior_electrical_installations_details}</p>
              ) : (
                <p className="w-full">Il n'y a pas de diagnostic actuellement disponible. </p>
              )}
              {selectedPropertyDocuments.condition_of_interior_electrical_installations_path ? (
                <button
                  className="absolute bg-orangeDK py-2 px-4 text-white rounded-full bottom-2 sm:top-2 right-2 sm:right-7"
                  onClick={() =>
                    downloadPropertyDocument(
                      String(selectedPropertyDocuments.condition_of_interior_electrical_installations_path)
                    )
                  }
                >
                  Télécharger
                </button>
              ) : null}
            </div>
          </div>
          <div className="w-full">
            <div className="flex p-4 text-sm border-b relative">
              <p className="w-full">État des installations intérieures de gaz</p>
              <p className="w-full">
                {selectedPropertyDocuments.state_of_interior_gas_installations_updated_at
                  ? format(new Date(selectedPropertyDocuments.state_of_interior_gas_installations_updated_at), "yyyy/MM/dd")
                  : "Indisponible"}
              </p>
              {selectedPropertyDocuments.state_of_interior_gas_installations_details ? (
                <p className="w-full">{selectedPropertyDocuments.state_of_interior_gas_installations_details}</p>
              ) : (
                <p className="w-full">Il n'y a pas de diagnostic actuellement disponible. </p>
              )}
              {selectedPropertyDocuments.state_of_interior_gas_installations_path ? (
                <button
                  className="absolute bg-orangeDK py-2 px-4 text-white rounded-full bottom-2 sm:top-2 right-2 sm:right-7"
                  onClick={() =>
                    downloadPropertyDocument(String(selectedPropertyDocuments.state_of_interior_gas_installations_path))
                  }
                >
                  Télécharger
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
      <div className="p-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-3">
          <p className="text-lg font-semibold">Documents de location</p>

          {/* TODO: */}
          {/* <div className="text-greenDK flex items-center cursor-pointer" onClick={() => setCurrentPropertyTabIndex(2)}>
            <ChevronRightIcon className="h-7 w-7 shrink-0" aria-hidden="true" />
            <p className="underline">Voir les paiements</p>
          </div> */}
        </div>
        <div className="border border-grayDK">
          <div className="flex bg-[#E9ECEF] border-b border-grayDK font-semibold p-4 text-sm">
            <p className="w-full">Type de document</p>
            <p className="w-full">Date d'émission</p>
            <p className="w-full">Détails</p>
          </div>
          <div className="w-full">
            <div className="flex p-4 text-sm border-b">
              <p className="w-full">Bail</p>
              <p className="w-full">
                {selectedPropertyDocuments.current_lease_updated_at
                  ? format(new Date(selectedPropertyDocuments.current_lease_updated_at), "yyyy/MM/dd")
                  : "Indisponible"}
              </p>
              {selectedPropertyDocuments.current_lease_details ? (
                <p className="w-full">{selectedPropertyDocuments.current_lease_details}</p>
              ) : (
                <p className="w-full">Pas de bail disponible.</p>
              )}
              {selectedPropertyDocuments.current_lease_path ? (
                <button
                  className="absolute bg-orangeDK py-2 px-4 text-white rounded-full bottom-2 sm:top-2 right-2 sm:right-7"
                  onClick={() => downloadPropertyDocument(String(selectedPropertyDocuments.current_lease_path))}
                >
                  Télécharger
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
