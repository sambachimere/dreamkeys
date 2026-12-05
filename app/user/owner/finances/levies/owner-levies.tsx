"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/utils";
import { formatCurrency } from "@/lib/formatters";

type Props = {
  user: any;
  spendings: any[];
};

function formatCategory(raw?: string | null): string {
  if (!raw) return "Prélèvement";
  if (raw === "Etat des lieux") return "État des lieux";
  return raw;
}

export function OwnerLevies({ spendings = [] }: Props) {
  const rows = Array.isArray(spendings) ? spendings : [];
  const totalSpendings = rows.reduce((acc, s) => acc + Math.abs(Number(s?.amount) || 0), 0);

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <p className="text-sm text-slate-500">
          Détail des frais de gestion, interventions et prélèvements imputés sur votre compte bailleur.
        </p>
        {rows.length > 0 ? (
          <p className="text-sm font-semibold tabular-nums text-darkBlueDK">
            Total prélevé&nbsp;: {formatCurrency(totalSpendings)}
          </p>
        ) : null}
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-surface">
        <Table>
          <TableHeader className="bg-slate-50/70">
            <TableRow className="hover:bg-slate-50/70">
              <TableHead className="px-6 text-xs font-medium text-slate-500">Date</TableHead>
              <TableHead className="px-4 text-xs font-medium text-slate-500">Montant</TableHead>
              <TableHead className="px-4 text-xs font-medium text-slate-500">Catégorie</TableHead>
              <TableHead className="px-6 text-xs font-medium text-slate-500">Note</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((spending: any, i: number) => (
              <TableRow className="border-slate-100 hover:bg-slate-50/60" key={spending?.payment_id || `spending-${i}`}>
                <TableCell className="px-6 py-3.5 text-sm font-medium tabular-nums text-darkBlueDK">
                  {spending?.date ? formatDate(spending.date) : "—"}
                </TableCell>
                <TableCell className="px-4 py-3.5 text-sm font-semibold tabular-nums text-red-600">
                  -{formatCurrency(Math.abs(Number(spending?.amount) || 0))}
                </TableCell>
                <TableCell className="px-4 py-3.5 text-sm text-slate-700">{formatCategory(spending?.type)}</TableCell>
                <TableCell className="px-6 py-3.5 text-sm text-slate-600">{spending?.note || "—"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {rows.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-500">
            Il n&apos;y a pas encore eu de prélèvement sur votre compte.
          </p>
        ) : null}
      </div>
    </div>
  );
}
