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
  emptyDetails: string;
  path?: string | null;
};

function formatEmissionDate(value?: string | null): string {
  if (!value) return "—";
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "—";
  return format(parsed, "dd/MM/yyyy");
}

export function PropertyDocuments({ property }: PropertyDocumentsProps) {
  const [downloadingPath, setDownloadingPath] = useState<string | null>(null);
  const selectedPropertyDocuments = useMemo(() => property?.properties_documents?.[0] ?? null, [property]);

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
      <Card className="rounded-xl border-slate-200/80 shadow-surface">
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
      <Card className="rounded-xl border-slate-200/80 shadow-surface">
        <CardContent className="flex flex-col items-center justify-center p-10 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-darkBlueDK">
            <FileText className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-4 text-base font-semibold text-darkBlueDK">Aucun document disponible pour ce bien</p>
          <p className="mt-1 max-w-md text-sm text-slate-500">
            Votre gestionnaire déposera ici votre mandat, vos diagnostics obligatoires et votre bail dès leur validation.
          </p>
          <Button asChild variant="outline" className="mt-5 h-9 rounded-lg">
            <Link href={`/user/owner/properties/${property.property_id}/supporting-documents`}>
              Voir les justificatifs du bien
            </Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  const mandateRowPath = `${property.property_id}/mandat-gestion.pdf`;
  const managementRows: DocumentRow[] = [
    {
      id: "mandate",
      label: "Mandat de gestion",
      updatedAt: property.mandates?.[0]?.created_at || property.created_at,
      details: "Mandat signé et actif",
      emptyDetails: "Aucun mandat disponible.",
      path: mandateRowPath,
    },
  ];

  const diagnosticRows: DocumentRow[] = [
    {
      id: "dpe",
      label: "Diagnostic de performance énergétique (DPE)",
      updatedAt: selectedPropertyDocuments.energy_diagnostic_updated_at,
      details: selectedPropertyDocuments.energy_diagnostic_details,
      emptyDetails: "En attente de dépôt",
      path: selectedPropertyDocuments.energy_diagnostic_path,
    },
    {
      id: "erp",
      label: "État des risques et pollutions (ERP)",
      updatedAt: selectedPropertyDocuments.state_of_risks_and_pollution_updated_at,
      details: selectedPropertyDocuments.state_of_risks_and_pollution_details,
      emptyDetails: "En attente de dépôt",
      path: selectedPropertyDocuments.state_of_risks_and_pollution_path,
    },
    {
      id: "living-space",
      label: "Attestation de surface habitable réelle (Loi Boutin)",
      updatedAt: selectedPropertyDocuments.certificate_of_actual_living_space_updated_at,
      details: selectedPropertyDocuments.certificate_of_actual_living_space_details,
      emptyDetails: "En attente de dépôt",
      path: selectedPropertyDocuments.certificate_of_actual_living_space_path,
    },
    {
      id: "asbestos",
      label: "Diagnostic amiante parties privatives (DAPP)",
      updatedAt: selectedPropertyDocuments.asbestos_diagnosis_private_parts_updated_at,
      details: selectedPropertyDocuments.asbestos_diagnosis_private_parts_details,
      emptyDetails: "En attente de dépôt",
      path: selectedPropertyDocuments.asbestos_diagnosis_private_parts_path,
    },
    {
      id: "lead",
      label: "Constat de risque d’exposition au plomb (CREP)",
      updatedAt: selectedPropertyDocuments.lead_exposure_risk_report_updated_at,
      details: selectedPropertyDocuments.lead_exposure_risk_report_details,
      emptyDetails: "En attente de dépôt",
      path: selectedPropertyDocuments.lead_exposure_risk_report_path,
    },
    {
      id: "electricity",
      label: "État des installations intérieures d’électricité",
      updatedAt: selectedPropertyDocuments.condition_of_interior_electrical_installations_updated_at,
      details: selectedPropertyDocuments.condition_of_interior_electrical_installations_details,
      emptyDetails: "En attente de dépôt",
      path: selectedPropertyDocuments.condition_of_interior_electrical_installations_path,
    },
    {
      id: "gas",
      label: "État des installations intérieures de gaz",
      updatedAt: selectedPropertyDocuments.state_of_interior_gas_installations_updated_at,
      details: selectedPropertyDocuments.state_of_interior_gas_installations_details,
      emptyDetails: "En attente de dépôt",
      path: selectedPropertyDocuments.state_of_interior_gas_installations_path,
    },
  ];

  const leaseRows: DocumentRow[] = [
    {
      id: "lease",
      label: "Bail de location",
      updatedAt: selectedPropertyDocuments.current_lease_updated_at,
      details: selectedPropertyDocuments.current_lease_details,
      emptyDetails: property.is_rented ? "Bail disponible sur demande" : "Aucun bail en cours",
      path: selectedPropertyDocuments.current_lease_path || (property.is_rented ? `${property.property_id}/bail-location.pdf` : null),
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
    <Card className="overflow-hidden rounded-xl border-slate-200/80 shadow-surface">
      <CardHeader className="flex flex-col gap-2 border-b border-slate-100 bg-slate-50/70 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle className="text-sm font-semibold text-darkBlueDK">{title}</CardTitle>
        {linkHref && linkLabel ? (
          <Link
            href={linkHref}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 transition-colors hover:text-darkBlueDK"
          >
            <span>{linkLabel}</span>
            <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </Link>
        ) : null}
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-slate-50/60 hover:bg-slate-50/60">
                <TableHead className="w-[38%] px-6 text-xs font-medium text-slate-500">Type de document</TableHead>
                <TableHead className="w-[16%] px-4 text-xs font-medium text-slate-500">Date d&apos;émission</TableHead>
                <TableHead className="px-4 text-xs font-medium text-slate-500">Détails</TableHead>
                <TableHead className="w-[160px] px-6 text-right text-xs font-medium text-slate-500">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => {
                const isDownloading = downloadingPath === row.path;
                const fileName = row.path ? row.path.split("/").pop() : "";
                const resolvedDetails = row.details
                  ? row.details
                  : row.path
                    ? `Document disponible (${fileName})`
                    : null;

                return (
                  <TableRow key={row.id} className="border-slate-100">
                    <TableCell className="px-6 py-3.5 text-sm font-medium text-darkBlueDK">{row.label}</TableCell>
                    <TableCell className="whitespace-nowrap px-4 py-3.5 text-sm tabular-nums text-slate-600">
                      {formatEmissionDate(row.updatedAt)}
                    </TableCell>
                    <TableCell className="px-4 py-3.5 text-sm text-slate-600">
                      {resolvedDetails || <span className="text-slate-400">{row.emptyDetails}</span>}
                    </TableCell>
                    <TableCell className="px-6 py-3.5 text-right">
                      {row.path ? (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          disabled={isDownloading}
                          onClick={() => downloadPropertyDocument(String(row.path))}
                          className="h-8 rounded-lg border-slate-200 bg-white px-3 text-xs font-medium text-darkBlueDK hover:bg-slate-50"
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
        linkLabel: "Gérer les justificatifs",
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
