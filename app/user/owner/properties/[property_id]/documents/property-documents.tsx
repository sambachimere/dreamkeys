"use client";

import { format } from "date-fns";

import { getPropertyDocumentImageSrc } from "@/services/client/properties-documents-service";
import { useMemo } from "react";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

export type PropertyDocumentsProps = {
  property: any;
};

export function PropertyDocuments({ property }: PropertyDocumentsProps) {
  const selectedPropertyDocuments = useMemo(() => property?.properties_documents?.[0] ?? null, [property]);

  async function downloadPropertyDocument(propertyDocumentPath: string) {
    const blob = await fetch(
      getPropertyDocumentImageSrc({
        propertyDocumentImagePath: propertyDocumentPath,
      }),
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

  if (!property || !selectedPropertyDocuments) {
    return <div>Property not found</div>;
  }

  if (!property.properties_documents) {
    return <div>Property documents not found</div>;
  }

  return (
    <div className="rounded-[8px] shadow-shadowDK">
      <div className="border-b border-grayDK p-5">
        <div className="mb-3 flex flex-col items-start justify-between sm:flex-row sm:items-center">
          <p className="text-lg font-semibold">Documents de gestion</p>

          <Link
            href={`/user/owner/properties/${property.property_id}/supporting-documents`}
            className="flex cursor-pointer items-center text-greenDK"
          >
            <ChevronRightIcon className="h-5 w-7 shrink-0" aria-hidden="true" />
            <p className="underline">Voir les diagnostics et justificatifs liés au bien</p>
          </Link>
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
                  className="absolute bg-pinkDK py-2 px-4 text-white rounded-full top-2 right-7"
                  onClick={() => downloadPropertyDocument(selectedPropertyDocuments.certificate_of_actual_living_space_path)}
                >
                  Télécharger
                </button>
              ) : null}
            </TableRow>
          </TableBody>
        </Table> */}
        <div className="border border-grayDK">
          <div className="flex border-b border-grayDK bg-[#E9ECEF] p-4 text-sm font-semibold">
            <p className="w-full">Type de document</p>
            <p className="w-full">Date d'émission</p>
            <p className="w-full">Détails</p>
          </div>
          <div className="w-full">
            <div className="flex border-b p-4 text-sm">
              <p className="w-full">Mandat de gestion</p>
              <p className="w-full">
                {selectedPropertyDocuments.certificate_of_actual_living_space_updated_at
                  ? format(
                      new Date(selectedPropertyDocuments.certificate_of_actual_living_space_updated_at),
                      "yyyy/MM/dd",
                    )
                  : "Indisponible"}
              </p>
              {selectedPropertyDocuments.certificate_of_actual_living_space_details ? (
                <p className="w-full">{selectedPropertyDocuments.certificate_of_actual_living_space_details}</p>
              ) : (
                <p className="w-full">Il n'y a pas de mandat actuellement disponible. </p>
              )}
              {selectedPropertyDocuments.certificate_of_actual_living_space_path ? (
                <button
                  className="absolute right-7 top-2 rounded-full bg-pinkDK px-4 py-2 text-white"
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
      <div className="border-b border-grayDK p-5">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-lg font-semibold">Documents du logement</p>
        </div>
        <div className="border border-grayDK">
          <div className="flex border-b border-grayDK bg-[#E9ECEF] p-4 text-sm font-semibold">
            <p className="w-full">Type de document </p>
            <p className="w-full">Date d'émission </p>
            <p className="w-full">Détails</p>
          </div>
          <div className="w-full">
            <div className="relative flex border-b p-4 text-sm">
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
                  className="absolute bottom-2 right-2 rounded-full bg-pinkDK px-4 py-2 text-white sm:right-7 sm:top-2"
                  onClick={() => downloadPropertyDocument(String(selectedPropertyDocuments.energy_diagnostic_path))}
                >
                  Télécharger
                </button>
              ) : null}
            </div>
          </div>
          <div className="w-full">
            <div className="relative flex border-b p-4 text-sm">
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
                  className="absolute bottom-2 right-2 rounded-full bg-pinkDK px-4 py-2 text-white sm:right-7 sm:top-2"
                  onClick={() =>
                    downloadPropertyDocument(String(selectedPropertyDocuments.state_of_risks_and_pollution_path))
                  }
                >
                  Télécharger
                </button>
              ) : null}
            </div>
          </div>
          <div className="w-full">
            <div className="relative flex border-b p-4 text-sm">
              <p className="w-full">Attestation de la surface habitable réelle</p>
              <p className="w-full">
                {selectedPropertyDocuments.certificate_of_actual_living_space_updated_at
                  ? format(
                      new Date(selectedPropertyDocuments.certificate_of_actual_living_space_updated_at),
                      "yyyy/MM/dd",
                    )
                  : "Indisponible"}
              </p>
              {selectedPropertyDocuments.certificate_of_actual_living_space_details ? (
                <p className="w-full">{selectedPropertyDocuments.certificate_of_actual_living_space_details}</p>
              ) : (
                <p className="w-full">Il n'y a pas de diagnostic actuellement disponible. </p>
              )}
              {selectedPropertyDocuments.certificate_of_actual_living_space_path ? (
                <button
                  className="absolute bottom-2 right-2 rounded-full bg-pinkDK px-4 py-2 text-white sm:right-7 sm:top-2"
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
            <div className="relative flex border-b p-4 text-sm">
              <p className="w-full">Diagnostic Amiante Parties Privatives</p>
              <p className="w-full">
                {selectedPropertyDocuments.asbestos_diagnosis_private_parts_updated_at
                  ? format(
                      new Date(selectedPropertyDocuments.asbestos_diagnosis_private_parts_updated_at),
                      "yyyy/MM/dd",
                    )
                  : "Indisponible"}
              </p>
              {selectedPropertyDocuments.asbestos_diagnosis_private_parts_details ? (
                <p className="w-full">{selectedPropertyDocuments.asbestos_diagnosis_private_parts_details}</p>
              ) : (
                <p className="w-full">Il n'y a pas de diagnostic actuellement disponible. </p>
              )}
              {selectedPropertyDocuments.asbestos_diagnosis_private_parts_path ? (
                <button
                  className="absolute bottom-2 right-2 rounded-full bg-pinkDK px-4 py-2 text-white sm:right-7 sm:top-2"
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
            <div className="relative flex border-b p-4 text-sm">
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
                  className="absolute bottom-2 right-2 rounded-full bg-pinkDK px-4 py-2 text-white sm:right-7 sm:top-2"
                  onClick={() =>
                    downloadPropertyDocument(String(selectedPropertyDocuments.lead_exposure_risk_report_path))
                  }
                >
                  Télécharger
                </button>
              ) : null}
            </div>
          </div>
          <div className="w-full">
            <div className="relative flex border-b p-4 text-sm">
              <p className="w-full">État des installations intérieures d’électricité</p>
              <p className="w-full">
                {selectedPropertyDocuments.condition_of_interior_electrical_installations_updated_at
                  ? format(
                      new Date(selectedPropertyDocuments.condition_of_interior_electrical_installations_updated_at),
                      "yyyy/MM/dd",
                    )
                  : "Indisponible"}
              </p>
              {selectedPropertyDocuments.condition_of_interior_electrical_installations_details ? (
                <p className="w-full">
                  {selectedPropertyDocuments.condition_of_interior_electrical_installations_details}
                </p>
              ) : (
                <p className="w-full">Il n'y a pas de diagnostic actuellement disponible. </p>
              )}
              {selectedPropertyDocuments.condition_of_interior_electrical_installations_path ? (
                <button
                  className="absolute bottom-2 right-2 rounded-full bg-pinkDK px-4 py-2 text-white sm:right-7 sm:top-2"
                  onClick={() =>
                    downloadPropertyDocument(
                      String(selectedPropertyDocuments.condition_of_interior_electrical_installations_path),
                    )
                  }
                >
                  Télécharger
                </button>
              ) : null}
            </div>
          </div>
          <div className="w-full">
            <div className="relative flex border-b p-4 text-sm">
              <p className="w-full">État des installations intérieures de gaz</p>
              <p className="w-full">
                {selectedPropertyDocuments.state_of_interior_gas_installations_updated_at
                  ? format(
                      new Date(selectedPropertyDocuments.state_of_interior_gas_installations_updated_at),
                      "yyyy/MM/dd",
                    )
                  : "Indisponible"}
              </p>
              {selectedPropertyDocuments.state_of_interior_gas_installations_details ? (
                <p className="w-full">{selectedPropertyDocuments.state_of_interior_gas_installations_details}</p>
              ) : (
                <p className="w-full">Il n'y a pas de diagnostic actuellement disponible. </p>
              )}
              {selectedPropertyDocuments.state_of_interior_gas_installations_path ? (
                <button
                  className="absolute bottom-2 right-2 rounded-full bg-pinkDK px-4 py-2 text-white sm:right-7 sm:top-2"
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
        <div className="mb-3 flex flex-col items-start justify-between sm:flex-row sm:items-center">
          <p className="text-lg font-semibold">Documents de location</p>

          {/* TODO: */}
          <Link
            href={`/user/owner/properties/${property.property_id}/finances`}
            className="flex cursor-pointer items-center text-greenDK"
          >
            <ChevronRightIcon className="h-5 w-7 shrink-0" aria-hidden="true" />
            <p className="underline">Voir les paiements</p>
          </Link>
        </div>
        <div className="border border-grayDK">
          <div className="flex border-b border-grayDK bg-[#E9ECEF] p-4 text-sm font-semibold">
            <p className="w-full">Type de document</p>
            <p className="w-full">Date d'émission</p>
            <p className="w-full">Détails</p>
          </div>
          <div className="w-full">
            <div className="flex border-b p-4 text-sm">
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
                  className="absolute bottom-2 right-2 rounded-full bg-pinkDK px-4 py-2 text-white sm:right-7 sm:top-2"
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
