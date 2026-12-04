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
        <p className="text-sm text-slate-600">
          Détail des loyers et virements crédités sur votre compte bancaire propriétaire.
        </p>
        {rows.length > 0 ? (
          <p className="text-sm font-semibold tabular-nums text-emerald-700">
            Total encaissé : +{formatCurrency(totalReceived)}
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
              <TableHead className="font-semibold text-darkBlueDK">Compte bénéficiaire</TableHead>
              <TableHead className="font-semibold text-darkBlueDK">Note</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((gain: any, i: number) => (
              <TableRow className="hover:bg-stone-50" key={gain?.payment_id || `gain-${i}`}>
                <TableCell className="font-medium tabular-nums text-darkBlueDK">
                  {gain?.date ? formatDate(gain.date) : "—"}
                </TableCell>
                <TableCell className="font-semibold tabular-nums text-emerald-700">
                  +{formatCurrency(Math.abs(Number(gain?.amount) || 0))}
                </TableCell>
                <TableCell className="text-slate-700">{gain?.type || "Loyer"}</TableCell>
                <TableCell className="font-mono text-xs text-slate-500">
                  {gain?.beneficiary_account?.iban || "IBAN bailleur principal"}
                </TableCell>
                <TableCell className="text-slate-600">{gain?.note || "—"}</TableCell>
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
