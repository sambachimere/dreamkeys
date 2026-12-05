"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import {
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  Download,
  Eye,
  FileText,
  Home,
  XCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";

import { InterventionWithAllRelations, updateInterventionById } from "@/services/client/intervention-service";
import { createPaymentAdmin } from "@/services/client/payments-service";
import { getInterventionStatusInfo, getToneBadgeClasses } from "@/lib/intervention-status";
import { formatCurrency, formatSurface } from "@/lib/formatters";
import { cn, formatDate, fromIncidentTypeToText } from "@/lib/utils";
import { IncidentTypes } from "@/types/database/incident-types";
import { PaymentTypes } from "@/types/database/payment";

const STEPS = [
  { num: 1, title: "Déclaration & analyse", desc: "Réception de l'incident et qualification gestionnaire" },
  { num: 2, title: "Devis artisan", desc: "Chiffrage et validation du propriétaire" },
  { num: 3, title: "Intervention", desc: "Planification et réalisation sur place" },
  { num: 4, title: "Facturation & règlement", desc: "Édition de la facture et clôture comptable" },
] as const;

export const AdminInterventionDetailsPage = ({
  interventionId,
  initialIntervention = null,
}: {
  interventionId: string;
  session?: any;
  initialIntervention?: InterventionWithAllRelations | null;
}) => {
  const router = useRouter();
  const { toast } = useToast();
  const [current, setCurrent] = useState<any>(initialIntervention);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [scheduledDate, setScheduledDate] = useState<string>(
    initialIntervention?.intervention_datetime
      ? new Date(initialIntervention.intervention_datetime).toISOString().slice(0, 16)
      : "",
  );
  const [paymentAmount, setPaymentAmount] = useState<string>("165");
  const [paymentNote, setPaymentNote] = useState<string>("Règlement facture artisan");

  if (!current) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-center sm:px-6 lg:px-8">
        <h1 className="text-xl font-semibold text-darkBlueDK">Intervention introuvable</h1>
        <p className="mt-2 text-sm text-slate-500">
          L&apos;intervention #{interventionId} n&apos;existe pas ou n&apos;est plus accessible.
        </p>
        <Button asChild size="sm" className="mt-6 rounded-lg bg-darkBlueDK text-white hover:bg-darkBlueDK/90">
          <Link href="/admin/dashboard/interventions">Retour aux interventions</Link>
        </Button>
      </div>
    );
  }

  const statusInfo = getInterventionStatusInfo(current);
  const property = current.properties;
  const propertyId = property?.property_id || current.property_id || 1;
  const incidentLabel = fromIncidentTypeToText(current.intervention_type as IncidentTypes) || "Maintenance";
  const billFileName = current.intervention_bill_path
    ? String(current.intervention_bill_path).split("/").pop() || "facture-intervention.pdf"
    : "facture-intervention.pdf";
  const billPdfUrl = `/api/property-documents/${propertyId}/${encodeURIComponent(billFileName)}`;
  const quotePdfUrl = `/api/property-documents/${propertyId}/devis-intervention-${current.intervention_id}.pdf`;

  const existingPayment = Array.isArray(current.payments) ? current.payments[0] : current.payments;

  async function patchIntervention(label: string, fields: Record<string, any>, successTitle: string) {
    setBusyAction(label);
    try {
      await updateInterventionById({
        intervention_id: current.intervention_id,
        intervention: fields,
      });
      setCurrent((prev: any) => ({ ...prev, ...fields }));
      toast({ title: successTitle });
      router.refresh();
    } catch (error) {
      console.error(error);
      toast({ title: "Action impossible pour le moment", variant: "destructive" });
    } finally {
      setBusyAction(null);
    }
  }

  async function handleRecordPayment(e: React.FormEvent) {
    e.preventDefault();
    const numericAmount = Number(paymentAmount);
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      toast({ title: "Veuillez saisir un montant valide.", variant: "destructive" });
      return;
    }

    setBusyAction("payment");
    try {
      const createdPayment = await createPaymentAdmin({
        payment: {
          amount: numericAmount,
          date: new Date().toISOString(),
          property_id: propertyId,
          tenant_file_id: current.tenant_file_id,
          sender: property?.owner_id || null,
          receiver: null,
          type: PaymentTypes.INTERVENTION,
          note: paymentNote.trim() || `Intervention #${current.intervention_id}`,
          beneficiary_account: {
            account_owner: "DreamKeys",
            iban: "FR7630004000031234567890143",
            bic: "BNPAFRPPXXX",
          },
        },
      });

      await updateInterventionById({
        intervention_id: current.intervention_id,
        intervention: {
          payment_status: true,
          payment_id: (createdPayment as any)?.payment_id ?? current.payment_id,
        },
      });

      setCurrent((prev: any) => ({
        ...prev,
        payment_status: true,
        payments: createdPayment,
      }));
      toast({ title: "Paiement enregistré et intervention clôturée." });
      router.refresh();
    } catch (error) {
      console.error(error);
      toast({ title: "Impossible d'enregistrer le paiement.", variant: "destructive" });
    } finally {
      setBusyAction(null);
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-6 text-darkBlueDK sm:px-6 lg:px-8 lg:py-8">
      {/* Header */}
      <header className="space-y-4 border-b border-slate-200/80 pb-6">
        <Link
          href="/admin/dashboard/interventions"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-darkBlueDK"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Toutes les interventions</span>
        </Link>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">
                {incidentLabel} — Intervention #{current.intervention_id}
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
              {property?.address || "Logement DreamKeys"}
              {property?.surface ? ` · ${formatSurface(property.surface)}` : ""}
              {property?.rent ? ` · ${formatCurrency(property.rent)} / mois` : ""}
              {current.created_at ? ` · Déclarée le ${formatDate(current.created_at)}` : ""}
            </p>
          </div>

          {property?.property_id ? (
            <Button
              asChild
              size="sm"
              variant="outline"
              className="h-9 w-fit rounded-lg border-slate-200 bg-white text-xs font-medium text-darkBlueDK hover:bg-slate-50"
            >
              <Link href={`/admin/dashboard/properties/${property.property_id}`}>
                <Home className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                Fiche logement
              </Link>
            </Button>
          ) : null}
        </div>
      </header>

      {/* 4-step workflow bar */}
      <section
        aria-label="Avancement de l'intervention"
        className="grid grid-cols-1 divide-y divide-slate-200/80 rounded-xl border border-slate-200/80 bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
      >
        {STEPS.map((step) => {
          const isCompleted = statusInfo.isClosed || step.num < statusInfo.step;
          const isCurrent = !statusInfo.isClosed && step.num === statusInfo.step;
          return (
            <div key={step.num} className="flex items-start gap-3 p-4">
              <div
                className={cn(
                  "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                  isCompleted
                    ? "bg-emerald-50 text-emerald-700"
                    : isCurrent
                      ? "bg-darkBlueDK text-white"
                      : "bg-slate-100 text-slate-400",
                )}
              >
                {isCompleted ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : step.num}
              </div>
              <div className="min-w-0">
                <p
                  className={cn(
                    "text-xs font-semibold",
                    isCompleted || isCurrent ? "text-darkBlueDK" : "text-slate-400",
                  )}
                >
                  {step.title}
                </p>
                <p className="mt-0.5 text-xs leading-snug text-slate-500">{step.desc}</p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Main 2-column content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Details & Admin Operational Actions */}
        <div className="space-y-6 lg:col-span-7">
          <section className="space-y-4 rounded-xl border border-slate-200/80 bg-white p-6 shadow-surface">
            <h2 className="text-sm font-semibold text-darkBlueDK">Synthèse de la demande</h2>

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
                  {current.description ||
                    current.details ||
                    "Incident signalé et suivi par le gestionnaire DreamKeys avec un artisan agréé."}
                </dd>
              </div>
            </dl>
          </section>

          {/* Operational actions card */}
          <section className="space-y-4 rounded-xl border border-slate-200/80 bg-white p-6 shadow-surface">
            <h2 className="text-sm font-semibold text-darkBlueDK">Pilotage agence</h2>

            {statusInfo.isClosed && current.payment_status === true ? (
              <div className="flex items-start justify-between gap-4 rounded-lg border border-emerald-200/80 bg-emerald-50/60 p-4">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-emerald-900">
                      Paiement enregistré · Intervention clôturée
                    </p>
                    <p className="text-xs tabular-nums text-emerald-800">
                      {existingPayment?.amount
                        ? `${formatCurrency(existingPayment.amount)} réglés${existingPayment?.date ? ` le ${formatDate(existingPayment.date)}` : ""}`
                        : "Facture réglée et archivée dans la comptabilité propriétaire."}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {current.review_status === null && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200/80 bg-slate-50/60 p-4">
                    <div>
                      <p className="text-sm font-medium text-darkBlueDK">Validation initiale de la demande</p>
                      <p className="text-xs text-slate-500">
                        Confirmez la prise en charge pour solliciter un devis artisan.
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        size="sm"
                        disabled={busyAction !== null}
                        onClick={() =>
                          patchIntervention("review-ok", { review_status: true }, "Demande prise en charge")
                        }
                        className="h-8 rounded-lg bg-darkBlueDK px-3 text-xs text-white hover:bg-darkBlueDK/90"
                      >
                        Accepter
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={busyAction !== null}
                        onClick={() => patchIntervention("review-ko", { review_status: false }, "Demande refusée")}
                        className="h-8 rounded-lg border-red-200 text-xs text-red-700 hover:bg-red-50"
                      >
                        Refuser
                      </Button>
                    </div>
                  </div>
                )}

                {current.review_status === true && current.quotation_status !== true && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200/80 bg-slate-50/60 p-4">
                    <div>
                      <p className="text-sm font-medium text-darkBlueDK">Devis artisan</p>
                      <p className="text-xs text-slate-500">
                        Soumettre le devis pour validation par le propriétaire.
                      </p>
                    </div>
                    <Button
                      type="button"
                      size="sm"
                      disabled={busyAction !== null}
                      onClick={() =>
                        patchIntervention("quote-ready", { quotation_status: true }, "Devis transmis au propriétaire")
                      }
                      className="h-8 rounded-lg bg-darkBlueDK px-3 text-xs text-white hover:bg-darkBlueDK/90"
                    >
                      Marquer le devis prêt
                    </Button>
                  </div>
                )}

                {current.quotation_status === true && current.quotation_owner_validation === null && (
                  <div className="flex items-start gap-2.5 rounded-lg border border-amber-200/80 bg-amber-50/70 p-4">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                    <div className="space-y-0.5">
                      <p className="text-sm font-semibold text-darkBlueDK">En attente de validation propriétaire</p>
                      <p className="text-xs text-slate-600">
                        Le devis a été transmis au propriétaire. La planification sera débloquée dès son accord.
                      </p>
                    </div>
                  </div>
                )}

                {current.quotation_owner_validation === true && current.intervention_status !== true && (
                  <div className="space-y-3 rounded-lg border border-slate-200/80 bg-slate-50/60 p-4">
                    <p className="text-sm font-medium text-darkBlueDK">Planification et réalisation</p>
                    <div className="flex flex-wrap items-end gap-3">
                      <div className="space-y-1">
                        <label htmlFor="admin-intervention-dt" className="text-xs font-medium text-slate-600">
                          Date et heure d&apos;intervention
                        </label>
                        <input
                          id="admin-intervention-dt"
                          type="datetime-local"
                          value={scheduledDate}
                          onChange={(e) => setScheduledDate(e.target.value)}
                          className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-sm text-darkBlueDK"
                        />
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={!scheduledDate || busyAction !== null}
                        onClick={() =>
                          patchIntervention(
                            "schedule",
                            { intervention_datetime: new Date(scheduledDate).toISOString() },
                            "Date d'intervention enregistrée",
                          )
                        }
                        className="h-9 rounded-lg border-slate-200 bg-white text-xs text-darkBlueDK"
                      >
                        Enregistrer le créneau
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        disabled={busyAction !== null}
                        onClick={() =>
                          patchIntervention("complete", { intervention_status: true }, "Intervention marquée réalisée")
                        }
                        className="h-9 rounded-lg bg-darkBlueDK text-xs text-white hover:bg-darkBlueDK/90"
                      >
                        Confirmer la réalisation
                      </Button>
                    </div>
                  </div>
                )}

                {current.intervention_status === true && current.payment_status !== true && (
                  <form
                    onSubmit={handleRecordPayment}
                    className="space-y-3 rounded-lg border border-slate-200/80 bg-slate-50/60 p-4"
                  >
                    <p className="text-sm font-medium text-darkBlueDK">Enregistrer le règlement</p>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-[120px_1fr_auto]">
                      <div className="space-y-1">
                        <label htmlFor="admin-int-amount" className="text-xs font-medium text-slate-600">
                          Montant (€)
                        </label>
                        <input
                          id="admin-int-amount"
                          type="number"
                          min="1"
                          value={paymentAmount}
                          onChange={(e) => setPaymentAmount(e.target.value)}
                          className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm tabular-nums text-darkBlueDK"
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="admin-int-note" className="text-xs font-medium text-slate-600">
                          Note comptable
                        </label>
                        <input
                          id="admin-int-note"
                          type="text"
                          value={paymentNote}
                          onChange={(e) => setPaymentNote(e.target.value)}
                          className="h-9 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-darkBlueDK"
                        />
                      </div>
                      <div className="flex items-end">
                        <Button
                          type="submit"
                          size="sm"
                          disabled={busyAction !== null}
                          className="h-9 rounded-lg bg-darkBlueDK px-4 text-xs text-white hover:bg-darkBlueDK/90"
                        >
                          <CreditCard className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                          Enregistrer
                        </Button>
                      </div>
                    </div>
                  </form>
                )}

                {current.intervention_status === false && (
                  <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50/70 p-4 text-xs font-medium text-red-700">
                    <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Cette intervention a été annulée.</span>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>

        {/* Right: Linked Documents */}
        <section className="space-y-4 rounded-xl border border-slate-200/80 bg-white p-6 shadow-surface lg:col-span-5 lg:self-start">
          <h2 className="text-sm font-semibold text-darkBlueDK">Documents liés</h2>

          <div className="space-y-3">
            <AdminDocumentTile
              title="Devis d'intervention"
              subtitle={
                current.quotation_status
                  ? current.quotation_owner_validation === true
                    ? "Approuvé par le propriétaire"
                    : current.quotation_owner_validation === false
                      ? "Refusé par le propriétaire"
                      : "Transmis au propriétaire"
                  : "En préparation"
              }
              available={Boolean(current.quotation_status)}
              pdfUrl={quotePdfUrl}
              downloadName={`devis-intervention-${current.intervention_id}.pdf`}
            />

            <AdminDocumentTile
              title="Facture d'intervention"
              subtitle={
                current.intervention_bill_path || current.payment_status
                  ? current.payment_status
                    ? "Facture réglée"
                    : "Facture émise"
                  : "Émise après réalisation des travaux"
              }
              available={Boolean(current.intervention_bill_path || current.payment_status)}
              pdfUrl={billPdfUrl}
              downloadName={billFileName}
            />
          </div>
        </section>
      </div>
    </div>
  );
};

function AdminDocumentTile({
  title,
  subtitle,
  available,
  pdfUrl,
  downloadName,
}: {
  title: string;
  subtitle: string;
  available: boolean;
  pdfUrl: string;
  downloadName: string;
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

      {available ? (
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
                  <a href={pdfUrl} download={downloadName}>
                    <Download className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                    Télécharger le PDF
                  </a>
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      ) : (
        <span className="shrink-0 text-xs text-slate-400">Indisponible</span>
      )}
    </div>
  );
}
