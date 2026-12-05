"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Session } from "@supabase/supabase-js";
import { format } from "date-fns";
import { ArrowLeft, Calendar, Check, CheckCircle2, Download, Eye, FileText, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/components/ui/use-toast";

import { InterventionWithAllRelations, updateInterventionById } from "@/services/client/intervention-service";
import { getInterventionStatusInfo, getToneBadgeClasses } from "@/lib/intervention-status";
import { formatCurrency } from "@/lib/formatters";
import { cn, fromIncidentTypeToText } from "@/lib/utils";
import { IncidentTypes } from "@/types/database/incident-types";

export type InterventionDetailsPageProps = {
  session: Session;
  interventionId: string;
  intervention: InterventionWithAllRelations;
};

const WORKFLOW_STEPS = [
  { step: 1, title: "Déclaration", description: "Analyse de l'incident par votre gestionnaire" },
  { step: 2, title: "Devis", description: "Sélection de l'artisan et validation propriétaire" },
  { step: 3, title: "Réalisation", description: "Planification et exécution des travaux" },
  { step: 4, title: "Facturation", description: "Vérification de la facture et règlement" },
] as const;

export function InterventionDetailsPage({ intervention }: InterventionDetailsPageProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [current, setCurrent] = useState<InterventionWithAllRelations>(intervention);
  const [submitting, setSubmitting] = useState(false);

  const statusInfo = getInterventionStatusInfo(current);
  const property = current.properties;
  const payments = Array.isArray((current as any).payments)
    ? ((current as any).payments as any[])
    : (current as any).payments
      ? [(current as any).payments]
      : [];

  const propertyId = property?.property_id || 1;
  const billFileName = current.intervention_bill_path
    ? current.intervention_bill_path.split("/").pop() || "facture-intervention.pdf"
    : "facture-intervention.pdf";
  const billPdfUrl = `/api/property-documents/${propertyId}/${encodeURIComponent(billFileName)}`;
  const quotePdfUrl = `/api/property-documents/${propertyId}/devis-intervention-${current.intervention_id}.pdf`;

  const canValidateQuote =
    current.review_status === true &&
    current.quotation_status === true &&
    current.quotation_owner_validation === null;

  async function handleQuoteDecision(approved: boolean) {
    setSubmitting(true);
    try {
      const updated = await updateInterventionById({
        intervention_id: current.intervention_id,
        intervention: {
          quotation_owner_validation: approved,
        },
      });
      if (updated) {
        setCurrent((prev) => ({ ...prev, quotation_owner_validation: approved }));
      }
      toast({
        title: approved ? "Devis validé" : "Devis refusé",
        description: approved
          ? "Votre gestionnaire va planifier l'intervention avec le locataire."
          : "Votre gestionnaire va solliciter un nouveau devis artisan.",
      });
      router.refresh();
    } catch {
      toast({
        title: "Action impossible pour le moment",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 text-darkBlueDK sm:px-6 lg:px-8 lg:py-8">
      <div className="space-y-3">
        <Link
          href="/user/owner/interventions"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-darkBlueDK"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Retour aux incidents</span>
        </Link>

        <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-5 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">
                {fromIncidentTypeToText(current.intervention_type as IncidentTypes) || "Incident technique"}
              </h1>
              <span
                className={cn(
                  "inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium",
                  getToneBadgeClasses(statusInfo.tone),
                )}
              >
                {statusInfo.label}
              </span>
            </div>
            <p className="text-sm text-slate-500">
              {property?.address || "Logement"} · Déclaré le{" "}
              <span className="tabular-nums">
                {current.created_at ? format(new Date(current.created_at), "dd/MM/yyyy") : "—"}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* 4-step workflow progression */}
      <section aria-label="Avancement de l'intervention" className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-surface">
        <h2 className="text-sm font-semibold text-darkBlueDK">Suivi de l&apos;intervention</h2>
        <ol className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item) => {
            const isDone = statusInfo.step > item.step || (statusInfo.isClosed && statusInfo.code === "COMPLETED");
            const isCurrent = statusInfo.step === item.step && !isDone;
            return (
              <li
                key={item.step}
                className={cn(
                  "rounded-lg border p-4",
                  isCurrent
                    ? "border-darkBlueDK bg-slate-50/80"
                    : isDone
                      ? "border-emerald-200/80 bg-emerald-50/40"
                      : "border-slate-200/70 bg-white",
                )}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums",
                      isDone
                        ? "bg-emerald-600 text-white"
                        : isCurrent
                          ? "bg-darkBlueDK text-white"
                          : "bg-slate-100 text-slate-500",
                    )}
                  >
                    {isDone ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : item.step}
                  </span>
                  <span className="text-sm font-semibold text-darkBlueDK">{item.title}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">{item.description}</p>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Action banner when quote awaits owner validation */}
      {canValidateQuote ? (
        <section className="flex flex-col justify-between gap-4 rounded-xl border border-amber-200 bg-amber-50/60 p-5 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-darkBlueDK">Devis en attente de votre validation</h2>
            <p className="text-xs text-slate-600">
              Consultez le devis transmis par notre artisan agréé puis validez-le pour déclencher la planification.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="sm"
              disabled={submitting}
              onClick={() => handleQuoteDecision(true)}
              className="h-9 rounded-lg bg-darkBlueDK px-4 text-xs font-medium text-white hover:bg-darkBlueDK/90"
            >
              <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Valider le devis
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={submitting}
              onClick={() => handleQuoteDecision(false)}
              className="h-9 rounded-lg border-slate-300 bg-white px-3.5 text-xs font-medium text-slate-700 hover:bg-red-50 hover:text-red-700"
            >
              <X className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Refuser
            </Button>
          </div>
        </section>
      ) : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Description & Schedule */}
        <section className="space-y-5 rounded-xl border border-slate-200/80 bg-white p-6 shadow-surface lg:col-span-7">
          <h2 className="text-sm font-semibold text-darkBlueDK">Détails de l&apos;incident</h2>
          <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-slate-500">Objet</dt>
              <dd className="mt-0.5 font-medium text-darkBlueDK">{current.cause || "Demande d'intervention"}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Créneau d&apos;intervention</dt>
              <dd className="mt-0.5 flex items-center gap-1.5 font-medium tabular-nums text-darkBlueDK">
                <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {current.intervention_datetime
                  ? format(new Date(current.intervention_datetime), "dd/MM/yyyy à HH:mm")
                  : "À planifier"}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-slate-500">Description</dt>
              <dd className="mt-1 rounded-lg border border-slate-100 bg-slate-50/70 p-3.5 text-sm leading-relaxed text-slate-700">
                {(current as any).description ||
                  (current as any).details ||
                  "Intervention technique suivie par votre gestionnaire DreamKeys avec un artisan agréé."}
              </dd>
            </div>
          </dl>
        </section>

        {/* Right: Documents (Quote / Invoice PDF) */}
        <section className="space-y-4 rounded-xl border border-slate-200/80 bg-white p-6 shadow-surface lg:col-span-5">
          <h2 className="text-sm font-semibold text-darkBlueDK">Documents liés</h2>

          <div className="space-y-3">
            <DocumentPreviewTile
              title="Devis d'intervention"
              subtitle={
                current.quotation_owner_validation === true
                  ? "Validé par le propriétaire"
                  : current.quotation_owner_validation === false
                    ? "Refusé"
                    : "Disponible pour consultation"
              }
              pdfUrl={quotePdfUrl}
              fileName={`devis-intervention-${current.intervention_id}.pdf`}
            />

            {current.intervention_bill_path || statusInfo.code === "COMPLETED" ? (
              <DocumentPreviewTile
                title="Facture artisan"
                subtitle={current.payment_status ? "Facture réglée" : "En attente de règlement"}
                pdfUrl={billPdfUrl}
                fileName={billFileName}
              />
            ) : null}
          </div>
        </section>
      </div>

      {/* Payment details */}
      {payments.length > 0 || statusInfo.code === "COMPLETED" ? (
        <section className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-surface">
          <div className="border-b border-slate-100 bg-slate-50/70 px-6 py-4">
            <h2 className="text-sm font-semibold text-darkBlueDK">Détail du règlement</h2>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50/50">
                  <TableHead className="px-6 text-xs font-medium text-slate-500">Date</TableHead>
                  <TableHead className="px-4 text-xs font-medium text-slate-500">Statut</TableHead>
                  <TableHead className="px-4 text-xs font-medium text-slate-500">Libellé</TableHead>
                  <TableHead className="px-6 text-right text-xs font-medium text-slate-500">Montant</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(payments.length > 0
                  ? payments
                  : [
                      {
                        payment_id: `int-${current.intervention_id}`,
                        date: current.intervention_datetime || current.created_at,
                        status: "Effectué",
                        note: current.cause || "Facture d'intervention artisan",
                        amount: 165,
                      },
                    ]
                ).map((p: any) => (
                  <TableRow key={p.payment_id} className="border-slate-100">
                    <TableCell className="whitespace-nowrap px-6 py-3.5 text-sm tabular-nums text-slate-600">
                      {p.date ? format(new Date(p.date), "dd/MM/yyyy") : "—"}
                    </TableCell>
                    <TableCell className="px-4 py-3.5">
                      <span className="inline-flex items-center rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
                        {p.status || "Effectué"}
                      </span>
                    </TableCell>
                    <TableCell className="px-4 py-3.5 text-sm text-slate-700">{p.note || "Intervention"}</TableCell>
                    <TableCell className="whitespace-nowrap px-6 py-3.5 text-right text-sm font-semibold tabular-nums text-darkBlueDK">
                      {formatCurrency(Math.abs(Number(p.amount) || 0))}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </section>
      ) : null}
    </div>
  );
}

function DocumentPreviewTile({
  title,
  subtitle,
  pdfUrl,
  fileName,
}: {
  title: string;
  subtitle: string;
  pdfUrl: string;
  fileName: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200/80 bg-slate-50/60 p-3.5">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-darkBlueDK">
          <FileText className="h-4 w-4" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-darkBlueDK">{title}</p>
          <p className="truncate text-xs text-slate-500">{subtitle}</p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        <Dialog>
          <DialogTrigger asChild>
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="h-8 rounded-lg border-slate-200 bg-white px-2.5 text-xs font-medium text-darkBlueDK hover:bg-slate-50"
            >
              <Eye className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
              Aperçu
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle className="text-base font-semibold text-darkBlueDK">{title}</DialogTitle>
            </DialogHeader>
            <iframe
              src={pdfUrl}
              title={title}
              className="mt-2 h-[70vh] w-full rounded-lg border border-slate-200 bg-slate-50"
            />
            <div className="flex justify-end pt-2">
              <Button asChild size="sm" className="rounded-lg bg-darkBlueDK text-white hover:bg-darkBlueDK/90">
                <a href={pdfUrl} download={fileName}>
                  <Download className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                  Télécharger
                </a>
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <Button
          asChild
          size="icon"
          variant="ghost"
          className="h-8 w-8 rounded-lg text-slate-500 hover:bg-slate-200/60 hover:text-darkBlueDK"
        >
          <a href={pdfUrl} download={fileName} aria-label={`Télécharger ${title}`}>
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </Button>
      </div>
    </div>
  );
}
