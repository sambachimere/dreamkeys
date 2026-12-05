import { AlertCircle, AlertTriangle, CheckCircle2, Clock, Minus } from "lucide-react";
import { DocumentStatus } from "@/lib/properties-documents-utils";
import { cn } from "@/lib/utils";

export type StatusCardInput = {
  title: string;
  statuses: {
    label: string;
    status: DocumentStatus | null;
  }[];
};

export type StatusCardsProps = {
  children?: React.ReactNode;
  statuses: StatusCardInput[];
  isPendingValid?: boolean;
};

export function StatusCards({ statuses, isPendingValid }: StatusCardsProps) {
  function isCurrentGroupValid(statusCardInput: StatusCardInput) {
    const isNotValid = statusCardInput.statuses.some((status) =>
      isPendingValid
        ? status.status === DocumentStatus.MISSING ||
          status.status === DocumentStatus.REJECTED ||
          status.status === null
        : status.status === DocumentStatus.MISSING ||
          status.status === DocumentStatus.REJECTED ||
          status.status === DocumentStatus.PENDING ||
          status.status === null,
    );

    return !isNotValid;
  }

  function renderIcon(documentStatus: DocumentStatus | null) {
    switch (documentStatus) {
      case DocumentStatus.APPROVED:
        return <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />;
      case DocumentStatus.MISSING:
        return <AlertCircle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />;
      case DocumentStatus.PENDING:
        return <Clock className="h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />;
      case DocumentStatus.REJECTED:
        return <AlertTriangle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />;
      case null:
      default:
        return <Minus className="h-4 w-4 shrink-0 text-slate-300" aria-hidden="true" />;
    }
  }

  return statuses ? (
    <div
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      {statuses.map((statusGroup) => {
        const complete = isCurrentGroupValid(statusGroup);
        return (
          <div
            className="flex flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-surface"
            key={`status-${statusGroup.title}`}
          >
            <div
              className={cn(
                "flex items-center justify-between border-b px-4 py-2.5 text-xs font-semibold",
                complete
                  ? "border-emerald-200/80 bg-emerald-50/70 text-emerald-800"
                  : "border-slate-200/80 bg-slate-50/70 text-darkBlueDK",
              )}
            >
              <span>{statusGroup.title}</span>
              {complete ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" /> : null}
            </div>

            <div className="flex flex-col gap-2 p-4">
              {statusGroup.statuses.map((status) => (
                <div className="flex items-start gap-2" key={`${statusGroup.title}-${status.label}`}>
                  <div className="mt-0.5">{renderIcon(status.status)}</div>
                  <p className="text-xs leading-snug text-slate-600">{status.label}</p>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  ) : (
    <p className="text-center text-sm text-slate-500">Aucun statut</p>
  );
}

