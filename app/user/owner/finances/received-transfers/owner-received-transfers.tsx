"use client";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/utils";
import { formatCurrency } from "@/lib/formatters";

type Props = {
  gains: any[];
};

export function OwnerReceivedTransfers({ gains = [] }: Props) {
  const rows = Array.isArray(gains) ? gains : [];
  const totalReceived = rows.reduce((acc, g) => acc + Math.abs(Number(g?.amount) || 0), 0);

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <p className="text-sm text-slate-500">
          Détail des loyers et virements crédités sur votre compte bancaire propriétaire.
        </p>
        {rows.length > 0 ? (
          <p className="text-sm font-semibold tabular-nums text-emerald-700">
            Total encaissé&nbsp;: +{formatCurrency(totalReceived)}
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
              <TableHead className="px-4 text-xs font-medium text-slate-500">Compte bénéficiaire</TableHead>
              <TableHead className="px-6 text-xs font-medium text-slate-500">Note</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((gain: any, i: number) => (
              <TableRow className="border-slate-100 hover:bg-slate-50/60" key={gain?.payment_id || `gain-${i}`}>
                <TableCell className="px-6 py-3.5 text-sm font-medium tabular-nums text-darkBlueDK">
                  {gain?.date ? formatDate(gain.date) : "—"}
                </TableCell>
                <TableCell className="px-4 py-3.5 text-sm font-semibold tabular-nums text-emerald-700">
                  +{formatCurrency(Math.abs(Number(gain?.amount) || 0))}
                </TableCell>
                <TableCell className="px-4 py-3.5 text-sm text-slate-700">{gain?.type || "Loyer"}</TableCell>
                <TableCell className="px-4 py-3.5 font-mono text-xs text-slate-500">
                  {gain?.beneficiary_account?.iban || "IBAN bailleur principal"}
                </TableCell>
                <TableCell className="px-6 py-3.5 text-sm text-slate-600">{gain?.note || "—"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {rows.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-500">
            Il n&apos;y a pas encore eu de virement sur votre compte.
          </p>
        ) : null}
      </div>
    </div>
  );
}
