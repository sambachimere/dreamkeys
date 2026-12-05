"use client";

import { useMemo } from "react";
import Link from "next/link";
import { Download, Eye, FileText } from "lucide-react";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

import { PropertiesWithAllRelations } from "@/services/client/properties-service";
import {
  DocumentStatus,
  getDocumentStatusCount,
  getPropertyDocumentsStatusMap,
} from "@/lib/properties-documents-utils";
import { Database } from "@/types/database/schema";
import { calculateAge, formatDate } from "@/lib/utils";
import { formatCurrency, formatFurnished, formatRoomLong, formatSurface } from "@/lib/formatters";

export type PropertyGeneralProps = {
  property: PropertiesWithAllRelations;
  validatedApplication?: Database["public"]["Functions"]["get_validated_application_for_property"]["Returns"][0];
};

export function PropertyGeneral({ property, validatedApplication }: PropertyGeneralProps) {
  const documentStatusCounts = useMemo(() => {
    const docRow = property?.properties_documents?.[0];
    if (!docRow) {
      return {
        [DocumentStatus.MISSING]: 0,
        [DocumentStatus.PENDING]: 0,
        [DocumentStatus.APPROVED]: 0,
        [DocumentStatus.REJECTED]: 0,
      };
    }
    return getDocumentStatusCount(getPropertyDocumentsStatusMap(docRow));
  }, [property]);

  const missingCount = documentStatusCounts[DocumentStatus.MISSING] || 0;
  const pendingCount = documentStatusCounts[DocumentStatus.PENDING] || 0;
  const rejectedCount = documentStatusCounts[DocumentStatus.REJECTED] || 0;

  const docBadge =
    rejectedCount > 0
      ? { label: "Pièce rejetée", cls: "bg-red-50 text-red-700" }
      : missingCount > 0
        ? { label: "Incomplet", cls: "bg-amber-50 text-amber-700" }
        : pendingCount > 0
          ? { label: "En vérification", cls: "bg-slate-100 text-slate-700" }
          : { label: "Complet", cls: "bg-emerald-50 text-emerald-700" };

  const mandateUrl = `/api/property-documents/${property.property_id}/mandat-gestion.pdf`;
  const rentCC = (property.rent || 0) + (property.charges || 0);

  const specs = [
    { label: "Typologie", value: formatRoomLong(property.number_of_rooms) },
    { label: "Surface habitable", value: formatSurface(property.surface) },
    { label: "Ameublement", value: formatFurnished(property.furnished) },
    { label: "Loyer hors charges", value: `${formatCurrency(property.rent)} / mois` },
    { label: "Charges mensuelles", value: `${formatCurrency(property.charges || 0)} / mois` },
    { label: "Loyer charges comprises", value: `${formatCurrency(rentCC)} / mois` },
    {
      label: "Publication",
      value: property.published ? "En ligne sur DreamKeys" : "En préparation",
    },
    {
      label: "Statut locatif",
      value: property.is_rented ? "Loué" : "En recherche de locataire",
    },
  ];

  const tenants = Array.isArray(validatedApplication?.tenants)
    ? (validatedApplication.tenants as any[]).filter(Boolean)
    : [];
  const guarantors = Array.isArray(validatedApplication?.guarantors)
    ? (validatedApplication.guarantors as any[]).filter(Boolean)
    : [];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Card 1: Statut du dossier & Mandat */}
        <section className="flex flex-col justify-between gap-6 rounded-xl border border-slate-200/80 bg-white p-6 shadow-surface">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-darkBlueDK">Statut du dossier &amp; mandat</h2>
              <span className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium ${docBadge.cls}`}>
                {docBadge.label}
              </span>
            </div>

            {missingCount === 0 && pendingCount === 0 && rejectedCount === 0 ? (
              <p className="text-sm text-slate-600">
                Toutes vos pièces obligatoires sont validées. Votre dossier de gestion est à jour.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200/70 bg-slate-50/60 px-4 text-sm tabular-nums">
                {missingCount > 0 ? (
                  <li className="flex items-center justify-between py-2.5">
                    <span className="text-slate-600">Pièces manquantes</span>
                    <span className="font-semibold text-amber-700">{missingCount}</span>
                  </li>
                ) : null}
                {pendingCount > 0 ? (
                  <li className="flex items-center justify-between py-2.5">
                    <span className="text-slate-600">Pièces en cours de vérification</span>
                    <span className="font-semibold text-darkBlueDK">{pendingCount}</span>
                  </li>
                ) : null}
                {rejectedCount > 0 ? (
                  <li className="flex items-center justify-between py-2.5">
                    <span className="text-slate-600">Pièces à remplacer</span>
                    <span className="font-semibold text-red-600">{rejectedCount}</span>
                  </li>
                ) : null}
              </ul>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="h-9 rounded-lg border-slate-200 bg-white text-xs font-medium text-darkBlueDK hover:bg-slate-50"
                >
                  <Eye className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  Consulter le mandat
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl">
                <DialogHeader>
                  <DialogTitle className="text-base font-semibold text-darkBlueDK">
                    Mandat de gestion — {property.address}
                  </DialogTitle>
                </DialogHeader>
                <iframe
                  src={mandateUrl}
                  title="Mandat de gestion locative"
                  className="mt-2 h-[70vh] w-full rounded-lg border border-slate-200 bg-slate-50"
                />
                <div className="flex justify-end pt-2">
                  <Button asChild size="sm" className="rounded-lg bg-darkBlueDK text-white hover:bg-darkBlueDK/90">
                    <a href={mandateUrl} download={`mandat-gestion-${property.property_id}.pdf`}>
                      <Download className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                      Télécharger le PDF
                    </a>
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <Button
              asChild
              size="sm"
              className="h-9 rounded-lg bg-darkBlueDK px-4 text-xs font-medium text-white hover:bg-darkBlueDK/90"
            >
              <Link href={`/user/owner/properties/${property.property_id}/supporting-documents`}>
                <FileText className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                Gérer les justificatifs
              </Link>
            </Button>
          </div>
        </section>

        {/* Card 2: Informations sur le logement */}
        <section className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-surface">
          <div className="flex items-center justify-between gap-2 pb-4">
            <h2 className="text-base font-semibold text-darkBlueDK">Caractéristiques du logement</h2>
            <span className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
              Complet
            </span>
          </div>

          <dl className="grid grid-cols-1 gap-x-6 gap-y-3 border-t border-slate-100 pt-4 text-sm sm:grid-cols-2">
            {specs.map((spec) => (
              <div key={spec.label} className="space-y-0.5">
                <dt className="text-xs text-slate-500">{spec.label}</dt>
                <dd className="font-medium text-darkBlueDK tabular-nums">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      {/* Active Lease Tenants & Guarantors (when rented) */}
      {property.is_rented && (tenants.length > 0 || guarantors.length > 0) ? (
        <section className="space-y-4 rounded-xl border border-slate-200/80 bg-white p-6 shadow-surface">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-darkBlueDK">Location en cours</h2>
              <p className="text-xs text-slate-500">
                {validatedApplication?.application_rental_start_date
                  ? `Bail actif depuis le ${formatDate(validatedApplication.application_rental_start_date)}`
                  : "Bail actif"}
              </p>
            </div>
            <span className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
              Loué
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {tenants.length > 0 ? (
              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Locataires</h3>
                <div className="overflow-x-auto rounded-lg border border-slate-200/80">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-slate-50/70">
                        <TableHead className="text-xs">Nom</TableHead>
                        <TableHead className="text-xs">Âge</TableHead>
                        <TableHead className="text-xs">Revenu</TableHead>
                        <TableHead className="text-xs">Situation</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tenants.map((tenant, idx) => (
                        <TableRow key={`${tenant.firstname}-${idx}`}>
                          <TableCell className="text-sm font-medium text-darkBlueDK">
                            {tenant.firstname} {tenant.lastname || ""}
                          </TableCell>
                          <TableCell className="text-sm tabular-nums text-slate-600">
                            {tenant.date_of_birth ? `${calculateAge(tenant.date_of_birth)} ans` : "—"}
                          </TableCell>
                          <TableCell className="text-sm tabular-nums text-darkBlueDK">
                            {tenant.salary ? formatCurrency(tenant.salary) : "—"}
                          </TableCell>
                          <TableCell className="text-sm text-slate-600">{tenant.professional_situation || "—"}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            ) : null}

            {guarantors.length > 0 ? (
              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Garants</h3>
                <div className="overflow-x-auto rounded-lg border border-slate-200/80">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-slate-50/70">
                        <TableHead className="text-xs">Nom</TableHead>
                        <TableHead className="text-xs">Âge</TableHead>
                        <TableHead className="text-xs">Revenu</TableHead>
                        <TableHead className="text-xs">Situation</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {guarantors.map((guarantor, idx) => (
                        <TableRow key={`${guarantor.firstname}-${idx}`}>
                          <TableCell className="text-sm font-medium text-darkBlueDK">
                            {guarantor.firstname} {guarantor.lastname || ""}
                          </TableCell>
                          <TableCell className="text-sm tabular-nums text-slate-600">
                            {guarantor.date_of_birth ? `${calculateAge(guarantor.date_of_birth)} ans` : "—"}
                          </TableCell>
                          <TableCell className="text-sm tabular-nums text-darkBlueDK">
                            {guarantor.salary ? formatCurrency(guarantor.salary) : "—"}
                          </TableCell>
                          <TableCell className="text-sm text-slate-600">
                            {guarantor.professional_situation || "—"}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}
    </div>
  );
}
