"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { ChevronRight, Download, FileText, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getPropertyDocumentImageSrc } from "@/services/client/properties-documents-service";

export type PropertyDocumentsProps = {
  property: any;
};

type DocumentRow = {
  id: string;
  label: string;
  updatedAt?: string | null;
  details?: string | null;
  fallbackDetails: string;
  path?: string | null;
};

function formatEmissionDate(value?: string | null): string {
  if (!value) return "Indisponible";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "Indisponible";
  return format(parsed, "dd/MM/yyyy");
}

export function PropertyDocuments({ property }: PropertyDocumentsProps) {
  const [downloadingPath, setDownloadingPath] = useState<string | null>(null);
  const selectedPropertyDocuments = useMemo(
    () => property?.properties_documents?.[0] ?? null,
    [property],
  );

  async function downloadPropertyDocument(propertyDocumentPath: string) {
    try {
      setDownloadingPath(propertyDocumentPath);
      const response = await fetch(
        getPropertyDocumentImageSrc({
          propertyDocumentImagePath: propertyDocumentPath,
        }),
      );
      if (!response.ok) {
        throw new Error("Download failed");
      }
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.style.display = "none";
      a.href = url;
      a.download = propertyDocumentPath.split("/").pop() || propertyDocumentPath;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch {
      toast.error("Impossible de télécharger ce document pour le moment.");
    } finally {
      setDownloadingPath(null);
    }
  }

  if (!property) {
    return (
      <Card className="border-slate-200/80 shadow-surface">
        <CardContent className="p-8 text-center">
          <p className="font-medium text-darkBlueDK">Bien introuvable.</p>
          <p className="mt-1 text-sm text-slate-500">
            Ce logement n&apos;est plus accessible depuis votre espace propriétaire.
          </p>
        </CardContent>
      </Card>
    );
  }

  if (!selectedPropertyDocuments) {
    return (
      <Card className="border-slate-200/80 shadow-surface">
        <CardContent className="flex flex-col items-center justify-center p-10 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-darkBlueDK">
            <FileText className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-4 text-base font-semibold text-darkBlueDK">
            Aucun document disponible pour ce bien
          </p>
          <p className="mt-1 max-w-md text-sm text-slate-500">
            Votre gestionnaire déposera ici votre mandat, vos diagnostics obligatoires et votre bail dès leur validation.
          </p>
          <Button asChild variant="outline" className="mt-5 rounded-full">
            <Link href={`/user/owner/properties/${property.property_id}/supporting-documents`}>
              Voir les justificatifs du bien
            </Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  const managementRows: DocumentRow[] = [
    {
      id: "mandate",
      label: "Mandat de gestion",
      updatedAt: selectedPropertyDocuments.certificate_of_actual_living_space_updated_at,
      details: selectedPropertyDocuments.certificate_of_actual_living_space_details,
      fallbackDetails: "Aucun mandat actuellement disponible.",
      path: selectedPropertyDocuments.certificate_of_actual_living_space_path,
    },
  ];

  const diagnosticRows: DocumentRow[] = [
    {
      id: "dpe",
      label: "Diagnostic de performance énergétique (DPE)",
      updatedAt: selectedPropertyDocuments.energy_diagnostic_updated_at,
      details: selectedPropertyDocuments.energy_diagnostic_details,
      fallbackDetails: "Aucun diagnostic actuellement disponible.",
      path: selectedPropertyDocuments.energy_diagnostic_path,
    },
    {
      id: "erp",
      label: "État des risques et pollutions (ERP)",
      updatedAt: selectedPropertyDocuments.state_of_risks_and_pollution_updated_at,
      details: selectedPropertyDocuments.state_of_risks_and_pollution_details,
      fallbackDetails: "Aucun diagnostic actuellement disponible.",
      path: selectedPropertyDocuments.state_of_risks_and_pollution_path,
    },
    {
      id: "living-space",
      label: "Attestation de surface habitable réelle (Loi Boutin)",
      updatedAt: selectedPropertyDocuments.certificate_of_actual_living_space_updated_at,
      details: selectedPropertyDocuments.certificate_of_actual_living_space_details,
      fallbackDetails: "Aucun diagnostic actuellement disponible.",
      path: selectedPropertyDocuments.certificate_of_actual_living_space_path,
    },
    {
      id: "asbestos",
      label: "Diagnostic amiante parties privatives (DAPP)",
      updatedAt: selectedPropertyDocuments.asbestos_diagnosis_private_parts_updated_at,
      details: selectedPropertyDocuments.asbestos_diagnosis_private_parts_details,
      fallbackDetails: "Aucun diagnostic actuellement disponible.",
      path: selectedPropertyDocuments.asbestos_diagnosis_private_parts_path,
    },
    {
      id: "lead",
      label: "Constat de risque d’exposition au plomb (CREP)",
      updatedAt: selectedPropertyDocuments.lead_exposure_risk_report_updated_at,
      details: selectedPropertyDocuments.lead_exposure_risk_report_details,
      fallbackDetails: "Aucun diagnostic actuellement disponible.",
      path: selectedPropertyDocuments.lead_exposure_risk_report_path,
    },
    {
      id: "electricity",
      label: "État des installations intérieures d’électricité",
      updatedAt: selectedPropertyDocuments.condition_of_interior_electrical_installations_updated_at,
      details: selectedPropertyDocuments.condition_of_interior_electrical_installations_details,
      fallbackDetails: "Aucun diagnostic actuellement disponible.",
      path: selectedPropertyDocuments.condition_of_interior_electrical_installations_path,
    },
    {
      id: "gas",
      label: "État des installations intérieures de gaz",
      updatedAt: selectedPropertyDocuments.state_of_interior_gas_installations_updated_at,
      details: selectedPropertyDocuments.state_of_interior_gas_installations_details,
      fallbackDetails: "Aucun diagnostic actuellement disponible.",
      path: selectedPropertyDocuments.state_of_interior_gas_installations_path,
    },
  ];

  const leaseRows: DocumentRow[] = [
    {
      id: "lease",
      label: "Bail de location",
      updatedAt: selectedPropertyDocuments.current_lease_updated_at,
      details: selectedPropertyDocuments.current_lease_details,
      fallbackDetails: "Aucun bail actuellement disponible.",
      path: selectedPropertyDocuments.current_lease_path,
    },
  ];

  const renderSection = ({
    title,
    linkHref,
    linkLabel,
    rows,
  }: {
    title: string;
    linkHref?: string;
    linkLabel?: string;
    rows: DocumentRow[];
  }) => (
    <Card className="overflow-hidden border-slate-200/80 shadow-surface">
      <CardHeader className="flex flex-col gap-2 border-b border-slate-100 bg-slate-50/70 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle className="text-base font-semibold text-darkBlueDK">{title}</CardTitle>
        {linkHref && linkLabel ? (
          <Link
            href={linkHref}
            className="inline-flex items-center gap-1 text-sm font-medium text-pinkDK transition-colors hover:text-darkBlueDK"
          >
            <span>{linkLabel}</span>
            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        ) : null}
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50/60 hover:bg-slate-50/60">
                <TableHead className="w-[34%] px-6 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Type de document
                </TableHead>
                <TableHead className="w-[16%] px-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Date d&apos;émission
                </TableHead>
                <TableHead className="px-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Détails
                </TableHead>
                <TableHead className="w-[160px] px-6 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => {
                const isDownloading = downloadingPath === row.path;
                return (
                  <TableRow key={row.id} className="border-slate-100">
                    <TableCell className="px-6 py-4 font-medium text-darkBlueDK">{row.label}</TableCell>
                    <TableCell className="whitespace-nowrap px-4 py-4 text-sm tabular-nums text-slate-600">
                      {formatEmissionDate(row.updatedAt)}
                    </TableCell>
                    <TableCell className="px-4 py-4 text-sm text-slate-600">
                      {row.details || <span className="text-slate-400">{row.fallbackDetails}</span>}
                    </TableCell>
                    <TableCell className="px-6 py-4 text-right">
                      {row.path ? (
                        <Button
                          type="button"
                          size="sm"
                          disabled={isDownloading}
                          onClick={() => downloadPropertyDocument(String(row.path))}
                          className="rounded-full bg-darkBlueDK px-4 text-xs font-semibold text-white hover:bg-pinkDK"
                        >
                          {isDownloading ? (
                            <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                          ) : (
                            <Download className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          Télécharger
                        </Button>
                      ) : (
                        <span className="text-xs text-slate-400">En attente</span>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      {renderSection({
        title: "Documents de gestion",
        linkHref: `/user/owner/properties/${property.property_id}/supporting-documents`,
        linkLabel: "Voir les diagnostics et justificatifs liés au bien",
        rows: managementRows,
      })}

      {renderSection({
        title: "Diagnostics et documents du logement",
        rows: diagnosticRows,
      })}

      {renderSection({
        title: "Documents de location",
        linkHref: `/user/owner/properties/${property.property_id}/finances`,
        linkLabel: "Voir les paiements",
        rows: leaseRows,
      })}
    </div>
  );
}
