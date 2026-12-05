"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Download, Eye, FileText, FolderOpen, ShieldAlert } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/components/ui/use-toast";

import { calculateAge, cn, formatDate } from "@/lib/utils";
import {
  formatAvailability,
  formatCurrency,
  formatFurnished,
  formatRoomLong,
  formatSurface,
} from "@/lib/formatters";
import {
  DocumentStatus,
  getDocumentStatusCount,
  getPropertyDocumentsStatusMap,
} from "@/lib/properties-documents-utils";

import { validateMandateSignature } from "@/services/client/mandates-legacy-service";
import { validateOnboarding } from "@/services/client/profile-service";

const TABS = [
  { id: 1, label: "Logement" },
  { id: 2, label: "Contact" },
  { id: 3, label: "Projet" },
  { id: 4, label: "Devis" },
  { id: 5, label: "Mandat" },
] as const;

function formatRentalScope(value?: string | null) {
  if (!value) return "—";
  const upper = value.toUpperCase();
  if (upper.includes("ENTIRE") || upper === "TOTAL" || upper === "TOTALE") return "Location entière";
  if (upper.includes("PARTIAL") || upper === "PARTIELLE") return "Location partielle";
  return value;
}

function formatBooleanLike(value: unknown) {
  if (value === true || value === "YES" || value === "true" || value === "Oui") return "Oui";
  if (value === false || value === "NO" || value === "false" || value === "Non") return "Non";
  if (!value) return "—";
  return String(value);
}

function formatServiceTier(value?: string | null) {
  if (!value) return "Non souscrit";
  const upper = value.toUpperCase();
  if (upper === "STANDARD") return "Formule Standard";
  if (upper === "PREMIUM") return "Formule Premium";
  if (upper === "NONE" || upper === "NO") return "Non souscrit";
  return value;
}

export const AdminPropertyGeneral = ({ property, validatedApplication, mandate, profile, signatories }) => {
  const { toast } = useToast();
  const router = useRouter();
  const [step, setStep] = useState<number>(1);
  const [submittingAction, setSubmittingAction] = useState<string | null>(null);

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
  const rentCC = (property?.rent || 0) + (property?.charges || 0);

  const specs = [
    { label: "Typologie", value: formatRoomLong(property?.number_of_rooms) },
    { label: "Surface habitable", value: formatSurface(property?.surface) },
    { label: "Ameublement", value: formatFurnished(property?.furnished) },
    { label: "Loyer hors charges", value: `${formatCurrency(property?.rent)} / mois` },
    { label: "Charges mensuelles", value: `${formatCurrency(property?.charges || 0)} / mois` },
    { label: "Loyer charges comprises", value: `${formatCurrency(rentCC)} / mois` },
    { label: "Publication", value: property?.published ? "En ligne sur DreamKeys" : "Brouillon" },
    { label: "Statut locatif", value: property?.is_rented ? "Loué" : "En recherche de locataire" },
  ];

  const tenants = Array.isArray(validatedApplication?.tenants)
    ? (validatedApplication.tenants as any[]).filter(Boolean)
    : [];
  const guarantors = Array.isArray(validatedApplication?.guarantors)
    ? (validatedApplication.guarantors as any[]).filter(Boolean)
    : [];

  async function handleOnboardingValidation() {
    setSubmittingAction("onboarding");
    try {
      await validateOnboarding({ userId: property.owner_id });
      await validateMandateSignature({
        userId: property.owner_id,
        lastProfileMandateId: profile.last_mandate_id,
      });
      toast({
        title: "Onboarding validé",
        description: "Le propriétaire a désormais accès à son tableau de bord.",
      });
      router.refresh();
    } catch (error) {
      console.error(error);
      toast({
        title: "Une erreur est survenue, veuillez réessayer.",
        variant: "destructive",
      });
    } finally {
      setSubmittingAction(null);
    }
  }

  async function handleValidateMandateSignature() {
    setSubmittingAction("mandate");
    try {
      await validateMandateSignature({
        userId: property.owner_id,
        lastProfileMandateId: profile.last_mandate_id,
      });
      toast({
        title: "Signature du mandat validée",
      });
      router.refresh();
    } catch (error) {
      console.error(error);
      toast({
        title: "Une erreur est survenue, veuillez réessayer.",
        variant: "destructive",
      });
    } finally {
      setSubmittingAction(null);
    }
  }

  return (
    <div className="space-y-6">
      {/* Admin action banners (if signature or onboarding pending) */}
      {(!mandate?.signed || !profile?.onboarding_completed) && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-amber-200/80 bg-amber-50/70 px-5 py-4">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
            <div className="space-y-0.5">
              <p className="text-sm font-semibold text-darkBlueDK">
                {!profile?.onboarding_completed
                  ? "Accès propriétaire en attente de validation"
                  : "Signature du mandat en attente de confirmation"}
              </p>
              <p className="text-xs text-slate-600">
                {!profile?.onboarding_completed
                  ? "Validez l'onboarding pour activer l'espace propriétaire et confirmer le mandat."
                  : "Confirmez la réception du mandat signé pour finaliser la prise en gestion."}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {!mandate?.signed && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={submittingAction !== null}
                onClick={handleValidateMandateSignature}
                className="h-9 rounded-lg border-slate-200 bg-white text-xs font-medium text-darkBlueDK hover:bg-slate-50"
              >
                <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                {submittingAction === "mandate" ? "Validation…" : "Valider le mandat"}
              </Button>
            )}
            {!profile?.onboarding_completed && (
              <Button
                type="button"
                size="sm"
                disabled={submittingAction !== null}
                onClick={handleOnboardingValidation}
                className="h-9 rounded-lg bg-darkBlueDK text-xs font-medium text-white hover:bg-darkBlueDK/90"
              >
                {submittingAction === "onboarding" ? "Validation…" : "Valider l'onboarding"}
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Top 2-column summary cards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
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
                Toutes les pièces obligatoires sont validées. Le dossier propriétaire est complet.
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
                    <span className="text-slate-600">Pièces en vérification</span>
                    <span className="font-semibold text-darkBlueDK">{pendingCount}</span>
                  </li>
                ) : null}
                {rejectedCount > 0 ? (
                  <li className="flex items-center justify-between py-2.5">
                    <span className="text-slate-600">Pièces rejetées</span>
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
              <Link href={`/admin/dashboard/properties/${property.property_id}/supporting-documents`}>
                <FileText className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                Vérifier les justificatifs
              </Link>
            </Button>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-surface">
          <div className="flex items-center justify-between gap-2 pb-4">
            <h2 className="text-base font-semibold text-darkBlueDK">Informations sur le logement</h2>
            <span className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
              {property?.published ? "Publié" : "En préparation"}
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

      {/* Active Lease Section */}
      {property?.is_rented && (tenants.length > 0 || guarantors.length > 0) ? (
        <section className="space-y-4 rounded-xl border border-slate-200/80 bg-white p-6 shadow-surface">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-darkBlueDK">Location en cours</h2>
              <p className="text-xs text-slate-500">
                {validatedApplication?.application_rental_start_date
                  ? `Bail actif depuis le ${formatDate(validatedApplication.application_rental_start_date)}`
                  : "Bail actif"}
              </p>
            </div>
            {validatedApplication?.tenant_file_id ? (
              <Button
                asChild
                size="sm"
                variant="outline"
                className="h-9 rounded-lg border-slate-200 bg-white text-xs font-medium text-darkBlueDK hover:bg-slate-50"
              >
                <Link href={`/admin/dashboard/rental-files/${validatedApplication.tenant_file_id}/applicants`}>
                  <FolderOpen className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  Voir le dossier locatif
                </Link>
              </Button>
            ) : null}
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
                        <TableHead className="text-xs">Emploi</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tenants.map((tenant, idx) => (
                        <TableRow key={`${tenant.firstname}-${idx}`}>
                          <TableCell className="text-sm font-medium text-darkBlueDK">
                            {tenant.firstname} {tenant.lastname || ""}
                          </TableCell>
                          <TableCell className="text-sm tabular-nums text-slate-600">
                            {tenant.date_of_birth ? `${calculateAge(tenant.date_of_birth)}\u00A0ans` : "—"}
                          </TableCell>
                          <TableCell className="text-sm tabular-nums text-darkBlueDK">
                            {tenant.salary ? formatCurrency(tenant.salary) : "—"}
                          </TableCell>
                          <TableCell className="text-sm text-slate-600">
                            {tenant.professional_situation || "—"}
                          </TableCell>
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
                            {guarantor.date_of_birth ? `${calculateAge(guarantor.date_of_birth)}\u00A0ans` : "—"}
                          </TableCell>
                          <TableCell className="text-sm tabular-nums text-darkBlueDK">
                            {guarantor.salary ? formatCurrency(guarantor.salary) : "Organisme garant"}
                          </TableCell>
                          <TableCell className="text-sm text-slate-600">
                            {guarantor.professional_situation || "Garantie loyers"}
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

      {/* Detailed dossier tabs */}
      <section className="rounded-xl border border-slate-200/80 bg-white shadow-surface">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 px-6 py-4">
          <h2 className="text-base font-semibold text-darkBlueDK">Détails du mandat et du propriétaire</h2>
          <div
            role="tablist"
            aria-label="Sections d'informations générales"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
          >
            {TABS.map((tab) => {
              const active = step === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStep(tab.id)}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                    active ? "bg-white text-darkBlueDK shadow-sm" : "text-slate-600 hover:text-darkBlueDK",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-6">
          {step === 1 && (
            <dl className="grid grid-cols-1 gap-x-8 gap-y-5 text-sm sm:grid-cols-2">
              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-500">Adresse</dt>
                <dd className="font-medium text-darkBlueDK">{property?.address || "—"}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-500">Typologie</dt>
                <dd className="font-medium text-darkBlueDK">{formatRoomLong(property?.number_of_rooms)}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-500">Type de location</dt>
                <dd className="font-medium text-darkBlueDK">
                  {formatRentalScope(mandate?.entirely_or_partially_rented)}
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-500">Ameublement</dt>
                <dd className="font-medium text-darkBlueDK">{formatFurnished(property?.furnished)}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-500">Recherche d&apos;un nouveau locataire</dt>
                <dd className="font-medium text-darkBlueDK">{formatBooleanLike(property?.tenant_search)}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-500">Surface totale</dt>
                <dd className="font-medium text-darkBlueDK tabular-nums">{formatSurface(property?.surface)}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-500">Loyer charges comprises</dt>
                <dd className="font-medium text-darkBlueDK tabular-nums">{formatCurrency(rentCC)} / mois</dd>
              </div>
            </dl>
          )}

          {step === 2 && (
            <dl className="grid grid-cols-1 gap-x-8 gap-y-5 text-sm sm:grid-cols-2">
              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-500">Prénom</dt>
                <dd className="font-medium text-darkBlueDK">{profile?.first_name || "—"}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-500">Nom</dt>
                <dd className="font-medium text-darkBlueDK">{profile?.last_name || "—"}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-500">Téléphone</dt>
                <dd className="font-medium text-darkBlueDK tabular-nums">{profile?.phone_number || "—"}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-500">Adresse e-mail</dt>
                <dd className="font-medium text-darkBlueDK">{profile?.email || "—"}</dd>
              </div>
            </dl>
          )}

          {step === 3 && (
            <dl className="grid grid-cols-1 gap-x-8 gap-y-5 text-sm sm:grid-cols-2">
              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-500">Disponibilité</dt>
                <dd className="font-medium text-darkBlueDK">{formatAvailability(property?.availability)}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-500">Besoins particuliers</dt>
                <dd className="font-medium text-darkBlueDK">{mandate?.special_needs_due_to_situation || "Aucun"}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-500">Critère prioritaire</dt>
                <dd className="font-medium text-darkBlueDK">{mandate?.most_important_factor || "—"}</dd>
              </div>
              <div className="space-y-1">
                <dt className="text-xs font-medium text-slate-500">Code promotionnel</dt>
                <dd className="font-medium text-darkBlueDK">
                  {mandate?.promotionnal_code ? mandate?.the_promotionnal_code : "Non"}
                </dd>
              </div>
              <div className="space-y-1 sm:col-span-2">
                <dt className="text-xs font-medium text-slate-500">Informations supplémentaires</dt>
                <dd className="font-medium text-darkBlueDK">{mandate?.housings_infos || "Aucune précision"}</dd>
              </div>
            </dl>
          )}

          {step === 4 && (
            <dl className="grid grid-cols-1 gap-x-8 gap-y-5 text-sm sm:grid-cols-3">
              <div className="space-y-1 rounded-lg border border-slate-200/70 bg-slate-50/50 p-4">
                <dt className="text-xs font-medium text-slate-500">Recherche de locataire</dt>
                <dd className="font-semibold text-darkBlueDK">
                  {formatServiceTier(mandate?.quote_tenant_search_service)}
                </dd>
                {mandate?.quote_tenant_search_service === "STANDARD" && mandate?.total_rent ? (
                  <p className="text-xs font-medium text-emerald-700 tabular-nums">
                    ≈ {formatCurrency(Math.floor((mandate.total_rent * 75) / 100))}
                  </p>
                ) : mandate?.quote_tenant_search_service === "PREMIUM" && mandate?.total_rent ? (
                  <p className="text-xs font-medium text-emerald-700 tabular-nums">
                    ≈ {formatCurrency(mandate.total_rent)}
                  </p>
                ) : null}
              </div>

              <div className="space-y-1 rounded-lg border border-slate-200/70 bg-slate-50/50 p-4">
                <dt className="text-xs font-medium text-slate-500">Gestion locative complète</dt>
                <dd className="font-semibold text-darkBlueDK">
                  {formatServiceTier(mandate?.quote_complete_rental_management_service)}
                </dd>
                {mandate?.quote_complete_rental_management_service === "STANDARD" && mandate?.total_rent ? (
                  <p className="text-xs font-medium text-emerald-700 tabular-nums">
                    ≈ {formatCurrency(Math.floor((mandate.total_rent * 3.9) / 100))} / mois
                  </p>
                ) : mandate?.quote_complete_rental_management_service === "PREMIUM" && mandate?.total_rent ? (
                  <p className="text-xs font-medium text-emerald-700 tabular-nums">
                    ≈ {formatCurrency(Math.floor((mandate.total_rent * 5.9) / 100))} / mois
                  </p>
                ) : null}
              </div>

              <div className="space-y-1 rounded-lg border border-slate-200/70 bg-slate-50/50 p-4">
                <dt className="text-xs font-medium text-slate-500">Assurance loyers impayés</dt>
                <dd className="font-semibold text-darkBlueDK">
                  {formatServiceTier(mandate?.quote_unpaid_rent_insurance_service)}
                </dd>
                {mandate?.quote_unpaid_rent_insurance_service === "STANDARD" && mandate?.total_rent ? (
                  <p className="text-xs font-medium text-emerald-700 tabular-nums">
                    ≈ {formatCurrency(Math.floor((mandate.total_rent * 2.5) / 100))} / mois
                  </p>
                ) : null}
              </div>
            </dl>
          )}

          {step === 5 && (
            <div className="space-y-6 text-sm">
              <div className="space-y-1">
                <p className="text-xs font-medium text-slate-500">Statut du propriétaire</p>
                <p className="font-medium text-darkBlueDK">{mandate?.owner_status || "Non renseigné"}</p>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-medium text-slate-500">Signataires</p>
                {Array.isArray(signatories) && signatories.length > 0 ? (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {signatories.map((signatory, i) => (
                      <div
                        key={`signataire-${i}-${signatory?.first_name}`}
                        className="space-y-2 rounded-lg border border-slate-200/80 bg-slate-50/50 p-4"
                      >
                        <p className="text-xs font-semibold text-darkBlueDK">Signataire {i + 1}</p>
                        <dl className="space-y-1 text-xs">
                          <div className="flex justify-between gap-2">
                            <dt className="text-slate-500">Identité</dt>
                            <dd className="font-medium text-darkBlueDK">
                              {signatory?.first_name} {signatory?.last_name}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-slate-500">E-mail</dt>
                            <dd className="font-medium text-darkBlueDK">{signatory?.email || "—"}</dd>
                          </div>
                          <div className="flex justify-between gap-2">
                            <dt className="text-slate-500">Adresse</dt>
                            <dd className="text-right font-medium text-darkBlueDK">
                              {signatory?.postal_address || "—"}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-500">Aucun signataire enregistré.</p>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

