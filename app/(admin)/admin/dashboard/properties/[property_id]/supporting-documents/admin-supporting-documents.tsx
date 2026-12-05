"use client";

import FsLightbox from "fslightbox-react";
import { useMemo, useRef, useState } from "react";
import { Session } from "@supabase/supabase-js";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  Upload,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";

import {
  uploadPropertyDocumentMediaFile,
  PropertiesDocuments,
  updatePropertyDocuments,
  getPropertyDocumentImageSrc,
  updatePropertyDocumentsAdmin,
} from "@/services/client/properties-documents-service";
import {
  PropertiesWithAllRelations,
  getUserPropertiesByIdWithAllRelationsAdmin,
} from "@/services/client/properties-service";

import {
  DocumentStatus,
  getPropertyDocumentsStatusMap,
  DOCUMENT_FIELD_LABEL_MAP,
} from "@/lib/properties-documents-utils";
import { getPropertyInfosStatus } from "@/lib/properties/properties-utils";
import { cn, isPdf } from "@/lib/utils";

type DocumentInfo = {
  status: DocumentStatus;
  path: string;
  optional: boolean;
};

type GroupedDocumentsStatus = {
  title: string;
  documents: Record<string, DocumentInfo>;
};

const OPTIONAL_DOCUMENTS = new Set(["sci", "kbis", "last_call_for_funds", "rules_of_co_ownership"]);

export type SupportingDocumentsProps = {
  session: Session;
  propertyId: number;
  property: PropertiesWithAllRelations;
};

function resolveDocumentStatus(docRow: any, statusMap: Record<string, DocumentStatus>, key: string): DocumentStatus {
  if (statusMap[key]) return statusMap[key];
  const path = docRow?.[`${key}_path`];
  const statusVal = docRow?.[`${key}_status`];
  if (!path) return DocumentStatus.MISSING;
  if (statusVal === true) return DocumentStatus.APPROVED;
  if (statusVal === false) return DocumentStatus.REJECTED;
  return DocumentStatus.PENDING;
}

function StatusIcon({ status }: { status: DocumentStatus }) {
  switch (status) {
    case DocumentStatus.APPROVED:
      return <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />;
    case DocumentStatus.PENDING:
      return <Clock className="h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />;
    case DocumentStatus.REJECTED:
      return <AlertTriangle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />;
    case DocumentStatus.MISSING:
    default:
      return <AlertCircle className="h-4 w-4 shrink-0 text-pinkDK" aria-hidden="true" />;
  }
}

function getStatusBadge(status: DocumentStatus, isEmptyOptional: boolean) {
  if (isEmptyOptional) {
    return { label: "Optionnel — non fourni", cls: "bg-slate-100 text-slate-600" };
  }
  switch (status) {
    case DocumentStatus.APPROVED:
      return { label: "Validé", cls: "bg-emerald-50 text-emerald-700" };
    case DocumentStatus.PENDING:
      return { label: "En attente de vérification", cls: "bg-amber-50 text-amber-700" };
    case DocumentStatus.REJECTED:
      return { label: "Rejeté", cls: "bg-red-50 text-red-700" };
    case DocumentStatus.MISSING:
    default:
      return { label: "Manquant", cls: "bg-red-50 text-red-700" };
  }
}

export function AdminSupportingDocuments({ session, propertyId, property }: SupportingDocumentsProps) {
  const [propertyData, setPropertyData] = useState<PropertiesWithAllRelations>(property);
  const [selectedGroupIndex, setSelectedGroupIndex] = useState<number>(0);
  const { toast } = useToast();

  const docRow = propertyData?.properties_documents?.[0] ?? null;

  const propertyInfosStatus = useMemo(
    () => (propertyData ? getPropertyInfosStatus(propertyData) : { documents: false, medias: false }),
    [propertyData],
  );

  const groupedDocuments = useMemo<GroupedDocumentsStatus[]>(() => {
    if (!docRow) return [];
    const statusMap = getPropertyDocumentsStatusMap(docRow);
    const make = (key: string): DocumentInfo => ({
      status: resolveDocumentStatus(docRow, statusMap, key),
      path: docRow[`${key}_path`] || "",
      optional: OPTIONAL_DOCUMENTS.has(key),
    });

    return [
      {
        title: "Identité",
        documents: {
          owner_identity_card: make("owner_identity_card"),
          owner_identity_card_verso: make("owner_identity_card_verso"),
          owner_rib: make("owner_rib"),
          sci: make("sci"),
          kbis: make("kbis"),
        },
      },
      {
        title: "Logement",
        documents: {
          title_deed: make("title_deed"),
          housing_insurance: make("housing_insurance"),
          last_statement_of_charges: make("last_statement_of_charges"),
        },
      },
      {
        title: "Diagnostics",
        documents: {
          energy_diagnostic: make("energy_diagnostic"),
          state_of_risks_and_pollution: make("state_of_risks_and_pollution"),
          certificate_of_actual_living_space: make("certificate_of_actual_living_space"),
          asbestos_diagnosis_private_parts: make("asbestos_diagnosis_private_parts"),
          lead_exposure_risk_report: make("lead_exposure_risk_report"),
          condition_of_interior_electrical_installations: make("condition_of_interior_electrical_installations"),
          state_of_interior_gas_installations: make("state_of_interior_gas_installations"),
        },
      },
      {
        title: "Copropriété",
        documents: {
          last_call_for_funds: make("last_call_for_funds"),
          rules_of_co_ownership: make("rules_of_co_ownership"),
        },
      },
      {
        title: "Impôts",
        documents: {
          last_property_tax: make("last_property_tax"),
        },
      },
    ];
  }, [docRow]);

  async function refetch() {
    if (!session?.user?.id) return;
    const updated = await getUserPropertiesByIdWithAllRelationsAdmin({ propertyId: Number(propertyId) });
    setPropertyData(updated);
  }

  function getGroupSummaryStatus(group: GroupedDocumentsStatus): DocumentStatus {
    const statuses = Object.entries(group.documents)
      .filter(([, info]) => !info.optional || Boolean(info.path))
      .map(([, info]) => info.status);

    if (statuses.includes(DocumentStatus.REJECTED)) return DocumentStatus.REJECTED;
    if (statuses.includes(DocumentStatus.MISSING)) return DocumentStatus.MISSING;
    if (statuses.includes(DocumentStatus.PENDING)) return DocumentStatus.PENDING;
    return DocumentStatus.APPROVED;
  }

  if (!docRow || groupedDocuments.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200/80 bg-white p-8 text-center shadow-surface">
        <p className="text-base font-semibold text-darkBlueDK">Aucun justificatif initialisé pour ce bien.</p>
      </div>
    );
  }

  const currentGroup = groupedDocuments[selectedGroupIndex] ?? groupedDocuments[0];

  return (
    <div className="space-y-6">
      {!propertyInfosStatus.documents && (
        <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 px-5 py-3.5 text-sm text-darkBlueDK">
          Des justificatifs obligatoires sont encore manquants ou en attente de vérification avant la mise en location.
        </div>
      )}

      {/* Category tabs */}
      <div role="tablist" aria-label="Catégories de justificatifs" className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
        {groupedDocuments.map((group, index) => {
          const isSelected = selectedGroupIndex === index;
          const summaryStatus = getGroupSummaryStatus(group);
          const docCount = Object.keys(group.documents).length;

          return (
            <button
              key={group.title}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedGroupIndex(index)}
              className={cn(
                "flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK",
                isSelected
                  ? "border-darkBlueDK bg-darkBlueDK text-white"
                  : "border-slate-200/80 bg-white text-darkBlueDK hover:border-slate-300 hover:bg-slate-50",
              )}
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{group.title}</p>
                <p className={cn("text-xs tabular-nums", isSelected ? "text-slate-300" : "text-slate-500")}>
                  {docCount} pièce{docCount > 1 ? "s" : ""}
                </p>
              </div>
              <StatusIcon status={summaryStatus} />
            </button>
          );
        })}
      </div>

      <p className="text-xs text-slate-500">
        Formats acceptés : PDF, JPG ou PNG (5&nbsp;Mo maximum par fichier). Pour compresser un PDF :{" "}
        <a
          rel="noopener noreferrer"
          target="_blank"
          href="https://smallpdf.com/fr/compresser-pdf"
          className="font-medium text-darkBlueDK underline underline-offset-2 hover:text-pinkDK"
        >
          Smallpdf
        </a>{" "}
        ou{" "}
        <a
          rel="noopener noreferrer"
          target="_blank"
          href="https://www.ilovepdf.com/fr/compresser_pdf"
          className="font-medium text-darkBlueDK underline underline-offset-2 hover:text-pinkDK"
        >
          iLovePDF
        </a>
        .
      </p>

      {/* Documents table */}
      <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-surface">
        <div className="hidden grid-cols-[2fr_3.5fr_auto] items-center gap-6 border-b border-slate-200/80 bg-slate-50/70 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:grid">
          <span>Fichier</span>
          <span>Pièce justificative</span>
          <span className="text-right">Décision</span>
        </div>

        <div className="divide-y divide-slate-100">
          {Object.entries(currentGroup.documents).map(([documentName, documentInfo]) => (
            <AdminDocumentRow
              key={`${documentName}-${documentInfo.status}-${documentInfo.path}`}
              session={session}
              propertyId={propertyId}
              propertyData={propertyData}
              documentName={documentName}
              documentInfo={documentInfo}
              refetch={refetch}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function AdminDocumentRow({
  session,
  propertyId,
  propertyData,
  documentName,
  documentInfo,
  refetch,
}: {
  session: Session;
  propertyId: number;
  propertyData: PropertiesWithAllRelations;
  documentName: string;
  documentInfo: DocumentInfo;
  refetch: () => Promise<void>;
}) {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [lightboxController, setLightboxController] = useState({ toggler: false, slide: 1 });

  const hasFile = Boolean(documentInfo.path);
  const isEmptyOptional = documentInfo.optional && !hasFile;
  const statusBadge = getStatusBadge(documentInfo.status, isEmptyOptional);
  const fileUrl = hasFile ? getPropertyDocumentImageSrc({ propertyDocumentImagePath: documentInfo.path }) : "";
  const fileName = hasFile ? documentInfo.path.split("/").pop() || documentInfo.path : "";
  const docLabel = DOCUMENT_FIELD_LABEL_MAP[documentName]?.long || documentName;
  const rejectReason = (propertyData?.properties_documents?.[0]?.rejects_reasons as Record<string, string> | null)?.[
    documentName
  ];

  async function handleDocumentUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (!session?.user?.id || !propertyData?.properties_documents?.[0]) return;
    if (!e.target.files || e.target.files.length === 0) return;

    setBusy(true);
    try {
      const file = e.target.files[0];
      const fileExtension = file.name.split(".").pop() || "pdf";
      const renamedFile = new File([file], `${documentName}.${fileExtension}`, { type: file.type });

      const uploadedFilePath = await uploadPropertyDocumentMediaFile(String(propertyId), documentName, renamedFile);
      const updatedDoc: PropertiesDocuments["Update"] = {
        ...propertyData.properties_documents[0],
        [`${documentName}_path`]: uploadedFilePath,
      };

      await updatePropertyDocuments({
        userId: session.user.id,
        propertyDocuments: updatedDoc,
      });

      await refetch();
      toast({ title: "Document envoyé avec succès." });
    } catch (error) {
      console.error(error);
      toast({ title: "Erreur lors de l'envoi du document.", variant: "destructive" });
    } finally {
      setBusy(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  async function handleValidateDocument() {
    if (!propertyData?.properties_documents?.[0]) return;
    setBusy(true);
    try {
      const updatedReasons = {
        ...(propertyData.properties_documents[0].rejects_reasons as Record<string, string> | null),
        [documentName]: "",
      };
      const updatedDoc: PropertiesDocuments["Update"] = {
        ...propertyData.properties_documents[0],
        rejects_reasons: updatedReasons,
        [`${documentName}_status`]: true,
      };
      await updatePropertyDocumentsAdmin({ propertyDocuments: updatedDoc });
      await refetch();
      toast({ title: "Document validé" });
    } catch (error) {
      console.error(error);
      toast({ title: "Erreur lors de la validation.", variant: "destructive" });
    } finally {
      setBusy(false);
    }
  }

  const canValidate = hasFile && documentInfo.status !== DocumentStatus.APPROVED && !busy;
  const canReject = hasFile && documentInfo.status !== DocumentStatus.REJECTED && !busy;

  return (
    <div className="grid grid-cols-1 items-center gap-4 px-5 py-4 sm:grid-cols-[2fr_3.5fr_auto] sm:gap-6">
      {/* File preview / upload */}
      {!hasFile || !fileUrl ? (
        <button
          type="button"
          disabled={busy}
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50/80 px-4 py-3 text-xs font-medium text-slate-600 transition-colors hover:border-darkBlueDK hover:text-darkBlueDK disabled:opacity-60"
        >
          <Upload className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{busy ? "Envoi…" : isEmptyOptional ? "Ajouter (optionnel)" : "Déposer un fichier"}</span>
          <input
            id={`admin-upload-${propertyId}-${documentName}`}
            type="file"
            ref={fileInputRef}
            className="hidden"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleDocumentUpload}
          />
        </button>
      ) : (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-2.5">
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-darkBlueDK">{fileName}</p>
            <div className="mt-1 flex items-center gap-3 text-xs">
              {isPdf(documentInfo.path) ? (
                <Dialog>
                  <DialogTrigger asChild>
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 font-medium text-darkBlueDK hover:text-pinkDK"
                    >
                      <Eye className="h-3 w-3" aria-hidden="true" />
                      Aperçu PDF
                    </button>
                  </DialogTrigger>
                  <DialogContent className="flex max-w-4xl flex-col">
                    <DialogHeader>
                      <DialogTitle className="text-base font-semibold text-darkBlueDK">{docLabel}</DialogTitle>
                    </DialogHeader>
                    <iframe
                      src={fileUrl}
                      title={docLabel}
                      className="mt-2 h-[70vh] w-full rounded-lg border border-slate-200 bg-slate-50"
                    />
                  </DialogContent>
                </Dialog>
              ) : (
                <button
                  type="button"
                  onClick={() => setLightboxController((prev) => ({ toggler: !prev.toggler, slide: 1 }))}
                  className="inline-flex items-center gap-1 font-medium text-darkBlueDK hover:text-pinkDK"
                >
                  <Eye className="h-3 w-3" aria-hidden="true" />
                  Voir l&apos;image
                </button>
              )}
              <a
                href={fileUrl}
                download={fileName}
                className="inline-flex items-center gap-1 text-slate-500 transition-colors hover:text-darkBlueDK"
              >
                <Download className="h-3 w-3" aria-hidden="true" />
                Télécharger
              </a>
            </div>
          </div>

          {!isPdf(documentInfo.path) && (
            <FsLightbox toggler={lightboxController.toggler} sources={[fileUrl]} slide={lightboxController.slide} />
          )}
        </div>
      )}

      {/* Details */}
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-sm font-medium text-darkBlueDK">{docLabel}</h3>
          {documentInfo.optional && <span className="text-xs text-slate-400">(optionnel)</span>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className={cn("inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium", statusBadge.cls)}>
            {statusBadge.label}
          </span>
          {documentInfo.status === DocumentStatus.REJECTED && rejectReason ? (
            <span className="text-xs text-red-600">Motif : {rejectReason}</span>
          ) : null}
        </div>
      </div>

      {/* Review Actions — only shown when a file is present */}
      <div className="flex items-center gap-2 sm:justify-end">
        {hasFile ? (
          <>
            <button
              type="button"
              onClick={handleValidateDocument}
              disabled={!canValidate}
              className={cn(
                "h-8 rounded-lg border px-3 text-xs font-medium transition-colors",
                canValidate
                  ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white"
                  : "cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400",
              )}
            >
              Valider
            </button>
            <RejectReasonDialog
              documentName={documentName}
              docLabel={docLabel}
              disabled={!canReject}
              propertyData={propertyData}
              refetch={refetch}
            />
          </>
        ) : (
          <span className="text-xs text-slate-400">—</span>
        )}
      </div>
    </div>
  );
}

export function RejectReasonDialog({
  documentName,
  docLabel,
  disabled,
  propertyData,
  refetch,
}: {
  documentName: string;
  docLabel: string;
  disabled: boolean;
  propertyData: PropertiesWithAllRelations;
  refetch: () => Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { toast } = useToast();

  async function handleRejectReason(e: React.FormEvent) {
    e.preventDefault();
    if (!propertyData?.properties_documents?.[0]) return;
    setSubmitting(true);
    try {
      const updatedReasons = {
        ...(propertyData.properties_documents[0].rejects_reasons as Record<string, string> | null),
        [documentName]: reason.trim() || "Document non conforme ou illisible.",
      };
      const updatedDoc: PropertiesDocuments["Update"] = {
        ...propertyData.properties_documents[0],
        rejects_reasons: updatedReasons,
        [`${documentName}_status`]: false,
      };
      await updatePropertyDocumentsAdmin({ propertyDocuments: updatedDoc });
      await refetch();
      setOpen(false);
      setReason("");
      toast({ title: "Document rejeté et motif enregistré." });
    } catch (error) {
      console.error(error);
      toast({ title: "Erreur lors du rejet du document.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          disabled={disabled}
          className={cn(
            "h-8 rounded-lg border px-3 text-xs font-medium transition-colors",
            disabled
              ? "cursor-not-allowed border-slate-200 bg-slate-50 text-slate-400"
              : "border-red-200 bg-white text-red-700 hover:bg-red-50",
          )}
        >
          Rejeter
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-base font-semibold text-darkBlueDK">Rejeter la pièce</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleRejectReason} className="space-y-4">
          <p className="text-xs text-slate-500">{docLabel}</p>
          <div className="space-y-1.5">
            <label htmlFor={`reject-${documentName}`} className="text-xs font-medium text-slate-600">
              Motif du rejet (transmis au propriétaire)
            </label>
            <input
              id={`reject-${documentName}`}
              type="text"
              name="reject_reason"
              value={reason}
              placeholder="Ex. : document illisible, pièce expirée…"
              onChange={(e) => setReason(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-base text-darkBlueDK focus:border-darkBlueDK focus:outline-none focus:ring-1 focus:ring-darkBlueDK md:text-sm"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setOpen(false)}
              className="h-9 rounded-lg border-slate-200"
            >
              Annuler
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={submitting}
              className="h-9 rounded-lg bg-red-600 text-white hover:bg-red-700"
            >
              {submitting ? "Envoi…" : "Confirmer le rejet"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

