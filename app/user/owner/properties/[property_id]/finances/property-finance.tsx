import Link from "next/link";
import { format } from "date-fns";
import { Wallet } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatCurrency } from "@/lib/formatters";

export function PropertyFinances({ allPaymentsByProperty = [] }: { allPaymentsByProperty: any[] }) {
  if (!allPaymentsByProperty || allPaymentsByProperty.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-white px-6 py-14 text-center shadow-surface">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-darkBlueDK">
          <Wallet className="h-5 w-5" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-base font-semibold text-darkBlueDK">Aucun flux financier pour ce bien</h2>
        <p className="mt-1 max-w-md text-sm text-slate-500">
          Les loyers encaissés, honoraires de gestion et factures d&apos;intervention apparaîtront ici dès la mise en
          location effective.
        </p>
        <Button
          asChild
          variant="outline"
          size="sm"
          className="mt-5 h-9 rounded-lg border-slate-200 bg-white text-xs font-medium text-darkBlueDK hover:bg-slate-50"
        >
          <Link href="/user/owner/finances">Voir la synthèse globale</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-surface">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/70">
              <TableHead className="px-6 text-xs font-medium text-slate-500">Date</TableHead>
              <TableHead className="px-4 text-xs font-medium text-slate-500">Type</TableHead>
              <TableHead className="px-4 text-xs font-medium text-slate-500">Compte bénéficiaire</TableHead>
              <TableHead className="px-4 text-xs font-medium text-slate-500">Détail</TableHead>
              <TableHead className="px-6 text-right text-xs font-medium text-slate-500">Montant</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {allPaymentsByProperty.map((payment) => (
              <TableRow key={payment.payment_id} className="border-slate-100">
                <TableCell className="whitespace-nowrap px-6 py-3.5 text-sm tabular-nums text-slate-600">
                  {payment?.date ? format(new Date(payment.date), "dd/MM/yyyy") : "—"}
                </TableCell>
                <TableCell className="px-4 py-3.5 text-sm font-medium text-darkBlueDK">
                  {payment?.type || "Paiement"}
                </TableCell>
                <TableCell className="px-4 py-3.5 font-mono text-xs text-slate-500">
                  {payment?.beneficiary_account?.iban || "—"}
                </TableCell>
                <TableCell className="px-4 py-3.5 text-sm text-slate-600">{payment?.note || "—"}</TableCell>
                <TableCell className="whitespace-nowrap px-6 py-3.5 text-right text-sm font-semibold tabular-nums text-darkBlueDK">
                  {formatCurrency(payment?.amount || 0)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
