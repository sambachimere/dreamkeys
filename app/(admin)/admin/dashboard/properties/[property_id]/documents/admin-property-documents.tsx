"use client";

import { format } from "date-fns";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/UI/table";
import { getPropertyDocumentImageSrc, getUserPropertyDocuments } from "@/services/client/properties-documents-service";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { useMemo } from "react";
import { Loader } from "../../../../../../../components/UI/Loader/Loader";

export type PropertyDocumentsProps = {
  session: any;
  children?: React.ReactNode;
  propertyId?: string;
  property?: any;
};

export function AdminPropertyDocuments({ children, propertyId, property }: PropertyDocumentsProps) {
  const [selectedProperty, isSelectedPropertyLoading, setCurrentPropertyTabIndex] = usePropertiesStore((state) => [
    state.selectedProperty,
    state.isSelectedPropertyLoading,
    state.setCurrentPropertyTabIndex,
  ]);

  const propertyDocuments = useMemo(() => property?.properties_documents?.[0] ?? null, [property]);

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

  if (!property || !propertyDocuments) {
    return <div>Property not found</div>;
  }

  if (!property.properties_documents) {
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
                {propertyDocuments.certificate_of_actual_living_space_updated_at
                  ? format(new Date(propertyDocuments.certificate_of_actual_living_space_updated_at), "yyyy/MM/dd")
                  : "Indisponible"}
              </TableCell>
              {propertyDocuments.certificate_of_actual_living_space_details ? (
                <TableCell>{propertyDocuments.certificate_of_actual_living_space_details}</TableCell>
              ) : (
                <TableCell>Il n'y a pas de mandat actuellement disponible. </TableCell>
              )}
              {propertyDocuments.certificate_of_actual_living_space_path ? (
                <button
                  className="absolute bg-orangeDK py-2 px-4 text-white rounded-full top-2 right-7"
                  onClick={() => downloadPropertyDocument(propertyDocuments.certificate_of_actual_living_space_path)}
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
                  className="absolute bg-orangeDK py-2 px-4 text-white rounded-full top-2 right-7"
                  onClick={() => downloadPropertyDocument(String(propertyDocuments.certificate_of_actual_living_space_path))}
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
                  className="absolute bg-orangeDK py-2 px-4 text-white rounded-full bottom-2 sm:top-2 right-2 sm:right-7"
                  onClick={() => downloadPropertyDocument(String(propertyDocuments.energy_diagnostic_path))}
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
                  className="absolute bg-orangeDK py-2 px-4 text-white rounded-full bottom-2 sm:top-2 right-2 sm:right-7"
                  onClick={() => downloadPropertyDocument(String(propertyDocuments.state_of_risks_and_pollution_path))}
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
                  className="absolute bg-orangeDK py-2 px-4 text-white rounded-full bottom-2 sm:top-2 right-2 sm:right-7"
                  onClick={() => downloadPropertyDocument(String(propertyDocuments.certificate_of_actual_living_space_path))}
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
                  className="absolute bg-orangeDK py-2 px-4 text-white rounded-full bottom-2 sm:top-2 right-2 sm:right-7"
                  onClick={() => downloadPropertyDocument(String(propertyDocuments.asbestos_diagnosis_private_parts_path))}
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
                  className="absolute bg-orangeDK py-2 px-4 text-white rounded-full bottom-2 sm:top-2 right-2 sm:right-7"
                  onClick={() => downloadPropertyDocument(String(propertyDocuments.lead_exposure_risk_report_path))}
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
                  className="absolute bg-orangeDK py-2 px-4 text-white rounded-full bottom-2 sm:top-2 right-2 sm:right-7"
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
            <div className="flex p-4 text-sm border-b relative">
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
                  className="absolute bg-orangeDK py-2 px-4 text-white rounded-full bottom-2 sm:top-2 right-2 sm:right-7"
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
                  className="absolute bg-orangeDK py-2 px-4 text-white rounded-full bottom-2 sm:top-2 right-2 sm:right-7"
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
