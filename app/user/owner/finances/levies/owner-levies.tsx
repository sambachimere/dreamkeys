"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/utils";
import { formatCurrency } from "@/lib/formatters";

type Props = {
  user: any;
  spendings: any[];
};

export function OwnerLevies({ spendings = [] }: Props) {
  const rows = Array.isArray(spendings) ? spendings : [];
  const totalSpendings = rows.reduce((acc, s) => acc + Math.abs(Number(s?.amount) || 0), 0);

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <p className="text-sm text-slate-600">
          Détail des frais de gestion, interventions et prélèvements imputés sur votre compte bailleur.
        </p>
        {rows.length > 0 ? (
          <p className="text-sm font-semibold tabular-nums text-darkBlueDK">
            Total prélevé : {formatCurrency(totalSpendings)}
          </p>
        ) : null}
      </div>

      <div className="overflow-hidden rounded-2xl border border-stone-200/80 bg-white shadow-surface">
        <Table>
          <TableHeader className="bg-[#F7F5F2]">
            <TableRow className="hover:bg-[#F7F5F2]">
              <TableHead className="font-semibold text-darkBlueDK">Date</TableHead>
              <TableHead className="font-semibold text-darkBlueDK">Montant</TableHead>
              <TableHead className="font-semibold text-darkBlueDK">Catégorie</TableHead>
              <TableHead className="font-semibold text-darkBlueDK">Note</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((spending: any, i: number) => (
              <TableRow className="hover:bg-stone-50" key={spending?.payment_id || `spending-${i}`}>
                <TableCell className="font-medium tabular-nums text-darkBlueDK">
                  {spending?.date ? formatDate(spending.date) : "—"}
                </TableCell>
                <TableCell className="font-semibold tabular-nums text-pinkDK">
                  -{formatCurrency(Math.abs(Number(spending?.amount) || 0))}
                </TableCell>
                <TableCell className="text-slate-700">{spending?.type || "Prélèvement"}</TableCell>
                <TableCell className="text-slate-600">{spending?.note || "—"}</TableCell>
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
