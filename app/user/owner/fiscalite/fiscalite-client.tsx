"use client";

import Link from "next/link";
import { Download, ExternalLink } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatCurrency } from "@/lib/formatters";
import { formatDate } from "@/lib/utils";

type FiscaliteClientProps = {
  year: number;
  gains: any[];
  spendings: any[];
};

function normalizeCategory(raw?: string | null): string {
  if (!raw) return "Frais de gestion";
  if (raw === "Etat des lieux") return "État des lieux";
  return raw;
}

export function OwnerFiscaliteClient({ year, gains, spendings }: FiscaliteClientProps) {
  const grossIncome = gains.reduce((sum, row) => sum + Math.abs(Number(row.amount) || 0), 0);
  const totalDeductible = spendings.reduce((sum, row) => sum + Math.abs(Number(row.amount) || 0), 0);
  const netRealIncome = Math.max(0, grossIncome - totalDeductible);
  const microFoncierBase = Math.round(grossIncome * 0.7);
  const recommendedRegime =
    grossIncome > 15000 || totalDeductible > grossIncome * 0.3 ? "Régime réel (Formulaire 2044)" : "Micro-foncier (abattement 30\u00A0%)";

  // Group deductible expenses by category for form 2044 aid
  const categoryTotals = Object.entries(
    spendings.reduce<Record<string, { count: number; amount: number }>>((acc, row) => {
      const cat = normalizeCategory(row.type);
      if (!acc[cat]) acc[cat] = { count: 0, amount: 0 };
      acc[cat].count += 1;
      acc[cat].amount += Math.abs(Number(row.amount) || 0);
      return acc;
    }, {}),
  ).sort((a, b) => b[1].amount - a[1].amount);

  function handleExportCsv() {
    const header = ["Date", "Catégorie", "Sens", "Montant (€)", "Libellé"];
    const rows = [
      ...gains.map((g) => [
        g.date ? formatDate(g.date) : "",
        normalizeCategory(g.type || "Loyer"),
        "Recette",
        Math.abs(Number(g.amount) || 0),
        `"${(g.note || "").replace(/"/g, '""')}"`,
      ]),
      ...spendings.map((s) => [
        s.date ? formatDate(s.date) : "",
        normalizeCategory(s.type),
        "Charge déductible",
        -Math.abs(Number(s.amount) || 0),
        `"${(s.note || "").replace(/"/g, '""')}"`,
      ]),
    ];

    const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `recapitulatif-fiscal-dreamkeys-${year}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 text-darkBlueDK sm:px-6 lg:px-8 lg:py-8">
      <header className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">
            Fiscalité &amp; comptabilité {year}
          </h1>
          <p className="text-sm text-slate-500">
            Synthèse de vos revenus locatifs et charges déductibles pour préparer votre déclaration foncière.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            type="button"
            variant="outline"
            onClick={handleExportCsv}
            className="h-9 rounded-lg border-slate-200 bg-white px-3.5 text-xs font-medium text-darkBlueDK hover:bg-slate-50"
          >
            <Download className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            Export comptable (.csv)
          </Button>
          <Button
            asChild
            className="h-9 rounded-lg bg-darkBlueDK px-4 text-xs font-medium text-white hover:bg-darkBlueDK/90"
          >
            <Link
              href="https://www.impots.gouv.fr/accueil"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5"
            >
              <span>Accéder à impots.gouv.fr</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </header>

      {/* 4-column architectural fiscal metric bar */}
      <section
        aria-label="Synthèse fiscale"
        className="grid grid-cols-1 divide-y divide-slate-200/80 rounded-xl border border-slate-200/80 bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
      >
        <div className="p-5 sm:border-b sm:border-slate-200/80 lg:border-b-0">
          <p className="text-xs font-medium text-slate-500">Revenus bruts encaissés</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums text-emerald-700">
            {formatCurrency(grossIncome)}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">{gains.length} encaissement{gains.length > 1 ? "s" : ""}</p>
        </div>

        <div className="p-5 sm:border-b sm:border-l sm:border-slate-200/80 lg:border-b-0 lg:border-l-0">
          <p className="text-xs font-medium text-slate-500">Frais &amp; charges déductibles</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums text-darkBlueDK">
            {formatCurrency(totalDeductible)}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {spendings.length} justificatif{spendings.length > 1 ? "s" : ""} archivé{spendings.length > 1 ? "s" : ""}
          </p>
        </div>

        <div className="p-5">
          <p className="text-xs font-medium text-slate-500">Base imposable (Régime réel)</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums text-darkBlueDK">
            {formatCurrency(netRealIncome)}
          </p>
          <p className="mt-1 text-xs text-slate-500">Ligne 420 — Formulaire 2044</p>
        </div>

        <div className="p-5 sm:border-l sm:border-slate-200/80 lg:border-l-0">
          <p className="text-xs font-medium text-slate-500">Base imposable (Micro-foncier)</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight tabular-nums text-darkBlueDK">
            {formatCurrency(microFoncierBase)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {grossIncome > 15000
              ? "Plafond 15\u00A0000\u00A0€ dépassé — régime réel requis"
              : "Après abattement forfaitaire de 30\u00A0%"}
          </p>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Deductible expenses breakdown */}
        <section className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-surface lg:col-span-8">
          <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-6 py-4">
            <h2 className="text-sm font-semibold text-darkBlueDK">Détail des charges déductibles ({year})</h2>
            <Link
              href="/user/owner/finances/levies"
              className="text-xs font-medium text-slate-600 underline decoration-slate-300 underline-offset-4 hover:text-darkBlueDK"
            >
              Voir tous les prélèvements
            </Link>
          </div>
          {categoryTotals.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50/40">
                  <TableHead className="px-6 text-xs font-medium text-slate-500">Poste comptable</TableHead>
                  <TableHead className="px-4 text-xs font-medium text-slate-500">Opérations</TableHead>
                  <TableHead className="px-6 text-right text-xs font-medium text-slate-500">Total déductible</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {categoryTotals.map(([category, data]) => (
                  <TableRow key={category} className="border-slate-100">
                    <TableCell className="px-6 py-3.5 text-sm font-medium text-darkBlueDK">{category}</TableCell>
                    <TableCell className="px-4 py-3.5 text-sm tabular-nums text-slate-500">{data.count}</TableCell>
                    <TableCell className="px-6 py-3.5 text-right text-sm font-semibold tabular-nums text-darkBlueDK">
                      {formatCurrency(data.amount)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="p-8 text-center text-sm text-slate-500">Aucune charge déductible enregistrée cette année.</p>
          )}
        </section>

        {/* Fiscal regime guidance card */}
        <aside className="flex flex-col justify-between gap-6 rounded-xl border border-slate-200/80 bg-white p-6 shadow-surface lg:col-span-4">
          <div className="space-y-3">
            <p className="text-xs font-medium text-slate-500">Simulation indicative</p>
            <h2 className="text-base font-semibold text-darkBlueDK">{recommendedRegime}</h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Tous vos honoraires de gestion, diagnostics obligatoires, états des lieux et factures d&apos;entretien sont
              regroupés et exportables pour votre expert-comptable ou votre déclaration en ligne.
            </p>
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-4">
            <Button
              asChild
              variant="outline"
              className="h-9 w-full rounded-lg border-slate-200 bg-white text-xs font-medium text-darkBlueDK hover:bg-slate-50"
            >
              <Link href="/user/owner/finances">Consulter la synthèse financière</Link>
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
