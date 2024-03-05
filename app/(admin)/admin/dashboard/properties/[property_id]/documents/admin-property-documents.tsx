"use client";

import { useMemo } from "react";
import { format } from "date-fns";

import { getPropertyDocumentImageSrc } from "@/services/client/properties-documents-service";

export type PropertyDocumentsProps = {
  property?: any;
};

export function AdminPropertyDocuments({ property }: PropertyDocumentsProps) {
  const propertyDocuments = useMemo(() => property?.properties_documents?.[0] ?? null, [property]);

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

  if (!property || !propertyDocuments) {
    return <div>Property not found</div>;
  }

  if (!property.properties_documents) {
    return <div>Property documents not found</div>;
  }

  return (
    <div className="shadow-shadowDK rounded-[8px]">
      <div className="border-grayDK border-b p-5">
        <div className="mb-3 flex flex-col items-start justify-between sm:flex-row sm:items-center">
          <p className="text-lg font-semibold">Documents de gestion</p>
        </div>

        <div className="border-grayDK border">
          <div className="border-grayDK flex border-b bg-[#E9ECEF] p-4 text-sm font-semibold">
            <p className="w-full">Type de document</p>
            <p className="w-full">Date d'émission</p>
            <p className="w-full">Détails</p>
          </div>
          <div className="w-full">
            <div className="flex border-b p-4 text-sm">
              <p className="w-full">Mandat de gestion</p>
              <p className="w-full">
                {propertyDocuments.certificate_of_actual_living_space_updated_at
                  ? format(new Date(propertyDocuments.certificate_of_actual_living_space_updated_at), "yyyy/MM/dd")
                  : "Indisponible"}
              </p>
              {propertyDocuments.certificate_of_actual_living_space_details ? (
                <p className="w-full">{propertyDocuments.certificate_of_actual_living_space_details}</p>
              ) : (
                <p className="w-full">Il n'y a pas de mandat actuellement disponible. </p>
              )}
              {propertyDocuments.certificate_of_actual_living_space_path ? (
                <button
                  className="bg-orangeDK absolute right-7 top-2 rounded-full px-4 py-2 text-white"
                  onClick={() => downloadPropertyDocument(String(propertyDocuments.certificate_of_actual_living_space_path))}
                >
                  Télécharger
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
      <div className="border-grayDK border-b p-5">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-lg font-semibold">Documents du logement</p>
        </div>
        <div className="border-grayDK border">
          <div className="border-grayDK flex border-b bg-[#E9ECEF] p-4 text-sm font-semibold">
            <p className="w-full">Type de document </p>
            <p className="w-full">Date d'émission </p>
            <p className="w-full">Détails</p>
          </div>
          <div className="w-full">
            <div className="relative flex border-b p-4 text-sm">
              <p className="w-full">Diagnostic de Performance Énergétique</p>
              <p className="w-full">
                {propertyDocuments.energy_diagnostic_updated_at
                  ? format(new Date(propertyDocuments.energy_diagnostic_updated_at), "yyyy/MM/dd")
                  : "Indisponible"}
              </p>
              {propertyDocuments.energy_diagnostic_details ? (
                <p className="w-full">{propertyDocuments.energy_diagnostic_details}</p>
              ) : (
                <p className="w-full">Il n'y a pas de diagnostic actuellement disponible. </p>
              )}
              {propertyDocuments.energy_diagnostic_path ? (
                <button
                  className="bg-orangeDK absolute bottom-2 right-2 rounded-full px-4 py-2 text-white sm:right-7 sm:top-2"
                  onClick={() => downloadPropertyDocument(String(propertyDocuments.energy_diagnostic_path))}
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
                {propertyDocuments.state_of_risks_and_pollution_updated_at
                  ? format(new Date(propertyDocuments.state_of_risks_and_pollution_updated_at), "yyyy/MM/dd")
                  : "Indisponible"}
              </p>
              {propertyDocuments.state_of_risks_and_pollution_details ? (
                <p className="w-full">{propertyDocuments.state_of_risks_and_pollution_details}</p>
              ) : (
                <p className="w-full">Il n'y a pas de diagnostic actuellement disponible. </p>
              )}
              {propertyDocuments.state_of_risks_and_pollution_path ? (
                <button
                  className="bg-orangeDK absolute bottom-2 right-2 rounded-full px-4 py-2 text-white sm:right-7 sm:top-2"
                  onClick={() => downloadPropertyDocument(String(propertyDocuments.state_of_risks_and_pollution_path))}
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
                {propertyDocuments.certificate_of_actual_living_space_updated_at
                  ? format(new Date(propertyDocuments.certificate_of_actual_living_space_updated_at), "yyyy/MM/dd")
                  : "Indisponible"}
              </p>
              {propertyDocuments.certificate_of_actual_living_space_details ? (
                <p className="w-full">{propertyDocuments.certificate_of_actual_living_space_details}</p>
              ) : (
                <p className="w-full">Il n'y a pas de diagnostic actuellement disponible. </p>
              )}
              {propertyDocuments.certificate_of_actual_living_space_path ? (
                <button
                  className="bg-orangeDK absolute bottom-2 right-2 rounded-full px-4 py-2 text-white sm:right-7 sm:top-2"
                  onClick={() => downloadPropertyDocument(String(propertyDocuments.certificate_of_actual_living_space_path))}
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
                {propertyDocuments.asbestos_diagnosis_private_parts_updated_at
                  ? format(new Date(propertyDocuments.asbestos_diagnosis_private_parts_updated_at), "yyyy/MM/dd")
                  : "Indisponible"}
              </p>
              {propertyDocuments.asbestos_diagnosis_private_parts_details ? (
                <p className="w-full">{propertyDocuments.asbestos_diagnosis_private_parts_details}</p>
              ) : (
                <p className="w-full">Il n'y a pas de diagnostic actuellement disponible. </p>
              )}
              {propertyDocuments.asbestos_diagnosis_private_parts_path ? (
                <button
                  className="bg-orangeDK absolute bottom-2 right-2 rounded-full px-4 py-2 text-white sm:right-7 sm:top-2"
                  onClick={() => downloadPropertyDocument(String(propertyDocuments.asbestos_diagnosis_private_parts_path))}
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
                {propertyDocuments.lead_exposure_risk_report_updated_at
                  ? format(new Date(propertyDocuments.lead_exposure_risk_report_updated_at), "yyyy/MM/dd")
                  : "Indisponible"}
              </p>
              {propertyDocuments.lead_exposure_risk_report_details ? (
                <p className="w-full">{propertyDocuments.lead_exposure_risk_report_details}</p>
              ) : (
                <p className="w-full">Il n'y a pas de diagnostic actuellement disponible. </p>
              )}
              {propertyDocuments.lead_exposure_risk_report_path ? (
                <button
                  className="bg-orangeDK absolute bottom-2 right-2 rounded-full px-4 py-2 text-white sm:right-7 sm:top-2"
                  onClick={() => downloadPropertyDocument(String(propertyDocuments.lead_exposure_risk_report_path))}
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
                {propertyDocuments.condition_of_interior_electrical_installations_updated_at
                  ? format(new Date(propertyDocuments.condition_of_interior_electrical_installations_updated_at), "yyyy/MM/dd")
                  : "Indisponible"}
              </p>
              {propertyDocuments.condition_of_interior_electrical_installations_details ? (
                <p className="w-full">{propertyDocuments.condition_of_interior_electrical_installations_details}</p>
              ) : (
                <p className="w-full">Il n'y a pas de diagnostic actuellement disponible. </p>
              )}
              {propertyDocuments.condition_of_interior_electrical_installations_path ? (
                <button
                  className="bg-orangeDK absolute bottom-2 right-2 rounded-full px-4 py-2 text-white sm:right-7 sm:top-2"
                  onClick={() =>
                    downloadPropertyDocument(String(propertyDocuments.condition_of_interior_electrical_installations_path))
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
                {propertyDocuments.state_of_interior_gas_installations_updated_at
                  ? format(new Date(propertyDocuments.state_of_interior_gas_installations_updated_at), "yyyy/MM/dd")
                  : "Indisponible"}
              </p>
              {propertyDocuments.state_of_interior_gas_installations_details ? (
                <p className="w-full">{propertyDocuments.state_of_interior_gas_installations_details}</p>
              ) : (
                <p className="w-full">Il n'y a pas de diagnostic actuellement disponible. </p>
              )}
              {propertyDocuments.state_of_interior_gas_installations_path ? (
                <button
                  className="bg-orangeDK absolute bottom-2 right-2 rounded-full px-4 py-2 text-white sm:right-7 sm:top-2"
                  onClick={() => downloadPropertyDocument(String(propertyDocuments.state_of_interior_gas_installations_path))}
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
        </div>
        <div className="border-grayDK border">
          <div className="border-grayDK flex border-b bg-[#E9ECEF] p-4 text-sm font-semibold">
            <p className="w-full">Type de document</p>
            <p className="w-full">Date d'émission</p>
            <p className="w-full">Détails</p>
          </div>
          <div className="w-full">
            <div className="flex border-b p-4 text-sm">
              <p className="w-full">Bail</p>
              <p className="w-full">
                {propertyDocuments.current_lease_updated_at
                  ? format(new Date(propertyDocuments.current_lease_updated_at), "yyyy/MM/dd")
                  : "Indisponible"}
              </p>
              {propertyDocuments.current_lease_details ? (
                <p className="w-full">{propertyDocuments.current_lease_details}</p>
              ) : (
                <p className="w-full">Pas de bail disponible.</p>
              )}
              {propertyDocuments.current_lease_path ? (
                <button
                  className="bg-orangeDK absolute bottom-2 right-2 rounded-full px-4 py-2 text-white sm:right-7 sm:top-2"
                  onClick={() => downloadPropertyDocument(String(propertyDocuments.current_lease_path))}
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
