"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Session } from "@supabase/supabase-js";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileText,
  Pencil,
  Trash2,
  Upload,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/use-toast";

import {
  PropertiesDocuments,
  deletePropertyDocumentMediaFile,
  getPropertyDocumentImageSrc,
  updatePropertyDocuments,
  uploadPropertyDocumentMediaFile,
} from "@/services/client/properties-documents-service";
import {
  DOCUMENT_FIELD_LABEL_MAP,
  DocumentStatus,
  getPropertyDocumentsStatusMap,
} from "@/lib/properties-documents-utils";
import { getPropertyInfosStatus } from "@/lib/properties/properties-utils";
import { cn, isPdf } from "@/lib/utils";

type DocumentInfo = {
  status: DocumentStatus;
  path: string;
  optional?: boolean;
};

type GroupedDocumentsStatus = {
  title: string;
  documents: Record<string, DocumentInfo>;
};

const OPTIONAL_DOCUMENTS = new Set(["sci", "kbis", "last_call_for_funds", "rules_of_co_ownership"]);

export type SupportingDocumentsProps = {
  session: Session;
  property: any;
};

function resolveDocumentStatus(
  docRow: any,
  statusMap: Record<string, DocumentStatus>,
  key: string,
): DocumentStatus {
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

export function SupportingDocuments({ session, property }: SupportingDocumentsProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [selectedGroupIndex, setSelectedGroupIndex] = useState<number>(0);

  const docRow = property?.properties_documents?.[0] ?? null;

  const propertyInfosStatus = useMemo(
    () => (property ? getPropertyInfosStatus(property) : { documents: false, medias: false }),
    [property],
  );

  // Compute groups synchronously via useMemo to guarantee 0px layout shift on load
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

  if (!property) {
    return (
      <div className="rounded-xl border border-slate-200/80 bg-white p-8 text-center">
        <p className="text-base font-semibold text-darkBlueDK">Aucun bien sélectionné</p>
        <Button asChild className="mt-4 rounded-full bg-darkBlueDK text-white hover:bg-pinkDK">
          <Link href="/user/owner/properties">Retour à mes biens</Link>
        </Button>
      </div>
    );
  }

  if (!docRow || groupedDocuments.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200/80 bg-white p-8 text-center">
        <p className="text-base font-semibold text-darkBlueDK">Aucun justificatif initialisé pour ce bien.</p>
        <p className="mt-1 text-sm text-slate-500">
          Contactez votre gestionnaire DreamKeys pour activer le dépôt des pièces.
        </p>
      </div>
    );
  }

  const currentGroup = groupedDocuments[selectedGroupIndex] ?? groupedDocuments[0];

  function getGroupSummaryStatus(group: GroupedDocumentsStatus): DocumentStatus {
    const statuses = Object.entries(group.documents)
      .filter(([, info]) => !info.optional || Boolean(info.path))
      .map(([, info]) => info.status);

    if (statuses.includes(DocumentStatus.REJECTED)) return DocumentStatus.REJECTED;
    if (statuses.includes(DocumentStatus.MISSING)) return DocumentStatus.MISSING;
    if (statuses.includes(DocumentStatus.PENDING)) return DocumentStatus.PENDING;
    return DocumentStatus.APPROVED;
  }

  return (
    <div className="space-y-6">
      {!propertyInfosStatus.documents && (
        <div className="rounded-xl border border-pinkDK/25 bg-pinkDK/[0.04] px-5 py-4 text-sm text-darkBlueDK">
          Vos justificatifs obligatoires sont nécessaires pour la mise en location et la gestion de votre bien.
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

      {/* Upload size hint */}
      <p className="text-xs text-slate-500">
        Formats acceptés : PDF, JPG ou PNG (5&nbsp;Mo maximum par fichier). Pour compresser un PDF volumineux :{" "}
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
      <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white">
        <div className="hidden grid-cols-[minmax(220px,2fr)_3fr_140px] gap-6 border-b border-slate-200/80 bg-slate-50/70 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:grid">
          <span>Fichier</span>
          <span>Statut &amp; détails</span>
          <span className="text-right">Actions</span>
        </div>

        <div className="divide-y divide-slate-100">
          {Object.entries(currentGroup.documents).map(([documentName, documentInfo]) => (
            <DocumentRow
              key={`${currentGroup.title}-${documentName}`}
              documentName={documentName}
              documentInfo={documentInfo}
              property={property}
              docRow={docRow}
              session={session}
              onRefresh={() => router.refresh()}
              toast={toast}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function DocumentRow({
  documentName,
  documentInfo,
  property,
  docRow,
  session,
  onRefresh,
  toast,
}: {
  documentName: string;
  documentInfo: DocumentInfo;
  property: any;
  docRow: any;
  session: Session;
  onRefresh: () => void;
  toast: any;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isBusy, setIsBusy] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const isOptional = Boolean(documentInfo.optional);
  const noDocField = `no_${documentName}`;
  const [doesNotHaveDoc, setDoesNotHaveDoc] = useState<boolean>(Boolean(docRow?.[noDocField]));

  const label = DOCUMENT_FIELD_LABEL_MAP[documentName]?.long || documentName;
  const shortLabel = DOCUMENT_FIELD_LABEL_MAP[documentName]?.short || label;
  const fileUrl = documentInfo.path ? getPropertyDocumentImageSrc({ propertyDocumentImagePath: documentInfo.path }) : "";
  const fileName = documentInfo.path ? documentInfo.path.split("/").pop() || documentInfo.path : "";
  const hasFile = Boolean(documentInfo.path && fileUrl);
  const isPdfFile = hasFile && isPdf(documentInfo.path);
  const rejectionReason = (docRow?.rejects_reasons?.[documentName] || "").trim();

  function getStatusLabel(status: DocumentStatus) {
    switch (status) {
      case DocumentStatus.APPROVED:
        return "Approuvé";
      case DocumentStatus.PENDING:
        return "En attente de vérification";
      case DocumentStatus.REJECTED:
        return "Rejeté — nouvelle pièce requise";
      case DocumentStatus.MISSING:
      default:
        return isOptional ? "Optionnel — non fourni" : "Document manquant";
    }
  }

  function getStatusColor(status: DocumentStatus) {
    switch (status) {
      case DocumentStatus.APPROVED:
        return "text-emerald-700";
      case DocumentStatus.PENDING:
        return "text-amber-700";
      case DocumentStatus.REJECTED:
        return "text-red-600";
      case DocumentStatus.MISSING:
      default:
        return isOptional ? "text-slate-500" : "text-pinkDK";
    }
  }

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (!session?.user?.id || !e.target.files?.length) return;
    setIsBusy(true);
    try {
      const file = e.target.files[0];
      const uploadedFilePath = await uploadPropertyDocumentMediaFile(
        String(property.property_id),
        documentName,
        file,
      );

      const updatedReasons = {
        ...(docRow?.rejects_reasons as Record<string, string>),
        [documentName]: "",
      };

      const payload: PropertiesDocuments["Update"] = {
        ...docRow,
        [`${documentName}_path`]: uploadedFilePath,
        [`${documentName}_status`]: null,
        rejects_reasons: updatedReasons,
        [`${documentName}_updated_at`]: new Date().toISOString(),
        [`${documentName}_details`]: file.name,
        ...(isOptional ? { [noDocField]: false } : {}),
      };

      await updatePropertyDocuments({ userId: session.user.id, propertyDocuments: payload });
      setDoesNotHaveDoc(false);
      toast({ title: "Document envoyé avec succès." });
      onRefresh();
    } catch {
      toast({ title: "Impossible d'envoyer ce document pour le moment.", variant: "destructive" });
    } finally {
      setIsBusy(false);
      if (e.target) e.target.value = "";
    }
  }

  async function handleDelete() {
    if (!session?.user?.id || !hasFile) return;
    setIsBusy(true);
    try {
      await deletePropertyDocumentMediaFile(documentInfo.path).catch(() => {});
      const updatedReasons = {
        ...(docRow?.rejects_reasons as Record<string, string>),
        [documentName]: "",
      };
      const payload: PropertiesDocuments["Update"] = {
        ...docRow,
        [`${documentName}_path`]: "",
        [`${documentName}_status`]: null,
        rejects_reasons: updatedReasons,
        [`${documentName}_updated_at`]: new Date().toISOString(),
        [`${documentName}_details`]: "",
      };
      await updatePropertyDocuments({ userId: session.user.id, propertyDocuments: payload });
      toast({ title: "Document supprimé." });
      onRefresh();
    } catch {
      toast({ title: "Impossible de supprimer ce document.", variant: "destructive" });
    } finally {
      setIsBusy(false);
    }
  }

  async function handleOptionalSwitch(checked: boolean) {
    if (!session?.user?.id) return;
    setDoesNotHaveDoc(checked);
    try {
      const payload: PropertiesDocuments["Update"] = {
        ...docRow,
        [`${documentName}_path`]: "",
        [`${documentName}_status`]: null,
        [`${documentName}_updated_at`]: new Date().toISOString(),
        [noDocField]: checked,
      };
      await updatePropertyDocuments({ userId: session.user.id, propertyDocuments: payload });
      onRefresh();
    } catch {
      setDoesNotHaveDoc(!checked);
    }
  }

  const switchId = `no-doc-${property.property_id}-${documentName}`;
  const fileInputId = `upload-${property.property_id}-${documentName}`;

  return (
    <div className="grid grid-cols-1 items-center gap-4 px-5 py-4 sm:grid-cols-[minmax(220px,2fr)_3fr_140px] sm:gap-6">
      {/* Column 1: Document preview or uploader */}
      <div>
        <input
          ref={fileInputRef}
          id={fileInputId}
          type="file"
          accept="image/*,application/pdf"
          className="sr-only"
          onChange={handleUpload}
          disabled={isBusy}
        />

        {hasFile ? (
          <div className="flex items-center gap-3 rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5">
            {isPdfFile || imgFailed ? (
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-darkBlueDK">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
            ) : (
              <img
                src={fileUrl}
                alt={shortLabel}
                onError={() => setImgFailed(true)}
                className="h-11 w-11 shrink-0 rounded-md border border-slate-200 object-cover"
              />
            )}

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-darkBlueDK">{fileName}</p>
              <div className="mt-1 flex items-center gap-3 text-xs">
                <Dialog>
                  <DialogTrigger asChild>
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 font-medium text-darkBlueDK underline decoration-slate-300 underline-offset-2 hover:text-pinkDK"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Aperçu</span>
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl">
                    <DialogHeader>
                      <DialogTitle className="text-base font-semibold text-darkBlueDK">{label}</DialogTitle>
                    </DialogHeader>
                    {isPdfFile ? (
                      <iframe
                        src={fileUrl}
                        title={label}
                        className="mt-2 h-[70vh] w-full rounded-lg border border-slate-200 bg-slate-50"
                      />
                    ) : (
                      <img
                        src={fileUrl}
                        alt={label}
                        className="mx-auto mt-2 max-h-[70vh] w-auto rounded-lg border border-slate-200 object-contain"
                      />
                    )}
                    <div className="flex justify-end pt-2">
                      <Button asChild size="sm" className="rounded-full bg-darkBlueDK text-white hover:bg-pinkDK">
                        <a href={fileUrl} download={fileName}>
                          <Download className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                          Télécharger
                        </a>
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>

                <a
                  href={fileUrl}
                  download={fileName}
                  className="inline-flex items-center gap-1 text-slate-500 transition-colors hover:text-darkBlueDK"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>PDF</span>
                </a>
              </div>
            </div>
          </div>
        ) : doesNotHaveDoc ? (
          <div className="rounded-lg border border-slate-200/70 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-500">
            Déclaré non applicable
          </div>
        ) : (
          <button
            type="button"
            disabled={isBusy}
            onClick={() => fileInputRef.current?.click()}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50/70 px-4 py-3 text-xs font-medium text-darkBlueDK transition-colors hover:border-darkBlueDK hover:bg-slate-100/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK"
          >
            <Upload className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
            <span>{isBusy ? "Envoi en cours…" : "Choisir un fichier"}</span>
          </button>
        )}
      </div>

      {/* Column 2: Details & Status */}
      <div className="min-w-0 space-y-1.5">
        <p className="text-sm font-medium text-darkBlueDK">{label}</p>

        {!doesNotHaveDoc && (
          <div className={cn("inline-flex items-center gap-1.5 text-xs font-medium", getStatusColor(documentInfo.status))}>
            <StatusIcon status={documentInfo.status} />
            <span>{getStatusLabel(documentInfo.status)}</span>
          </div>
        )}

        {documentInfo.status === DocumentStatus.REJECTED && (
          <p className="text-xs text-red-600">
            <span className="font-semibold">Motif : </span>
            {rejectionReason || "Pièce illisible ou incomplète — merci de déposer une version à jour."}
          </p>
        )}

        {isOptional && !hasFile && (
          <div className="flex items-center gap-2 pt-1">
            <Switch id={switchId} checked={doesNotHaveDoc} onCheckedChange={handleOptionalSwitch} />
            <Label htmlFor={switchId} className="cursor-pointer text-xs font-normal text-slate-600">
              Je ne possède pas ce document
            </Label>
          </div>
        )}
      </div>

      {/* Column 3: Actions */}
      <div className="flex items-center justify-start gap-2 sm:justify-end">
        {documentInfo.status !== DocumentStatus.APPROVED && !doesNotHaveDoc && (
          <>
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={isBusy}
              onClick={() => fileInputRef.current?.click()}
              aria-label={`Modifier ${label}`}
              className="h-8 rounded-full px-3 text-xs"
            >
              <Pencil className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
              {hasFile ? "Remplacer" : "Ajouter"}
            </Button>
            {hasFile && (
              <Button
                type="button"
                size="icon"
                variant="ghost"
                disabled={isBusy}
                onClick={handleDelete}
                aria-label={`Supprimer ${label}`}
                className="h-8 w-8 rounded-full text-slate-500 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </Button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
