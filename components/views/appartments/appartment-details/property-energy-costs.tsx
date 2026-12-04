import { Flame, Leaf } from "lucide-react";

import { Properties } from "@/services/client/properties-service";
import { formatCurrency } from "@/lib/formatters";
import { cn } from "@/lib/utils";

const ENERGY_COLORS_MAP: Record<string, string> = {
  A: "#2E8B57",
  B: "#4CAF50",
  C: "#9CCC65",
  D: "#EAB308",
  E: "#F59E0B",
  F: "#F97316",
  G: "#DC2626",
};

export type PropertyEnergyCostsProps = {
  property: Properties["Row"];
};

export function PropertyEnergyCosts({ property }: PropertyEnergyCostsProps) {
  const energyExpenses = property?.energy_expenses as any;
  const consumptionLetter = energyExpenses?.consumption?.letter || "C";
  const consumptionNumber = Number(energyExpenses?.consumption?.number) || 145;
  const emissionLetter = energyExpenses?.emission?.letter || "B";
  const emissionNumber = energyExpenses?.emission?.number || "14";

  // Realistic property-specific annual energy estimate based on DPE consumption & surface
  const surface = Number(property?.surface) || 45;
  const annualEstimateBase = Math.round((consumptionNumber * surface * 0.14) / 20) * 20;
  const estimateMin = Math.max(240, Math.round((annualEstimateBase * 0.85) / 10) * 10);
  const estimateMax = Math.max(estimateMin + 140, Math.round((annualEstimateBase * 1.15) / 10) * 10);

  return (
    <div className="property-energy-costs divide-y divide-stone-200/80 border-y border-stone-200/80">
      <div className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-darkBlueDK">Diagnostic de performance énergétique (DPE)</p>
          <p className="mt-0.5 text-xs text-slate-500">Échelle officielle de A (très performant) à G</p>
        </div>
        <div className="flex items-center gap-1.5" aria-label={`Classe énergétique ${consumptionLetter}`}>
          {Object.entries(ENERGY_COLORS_MAP).map(([letter, color]) => {
            const isCurrent = consumptionLetter === letter;
            return (
              <span
                key={letter}
                style={{ backgroundColor: color }}
                className={cn(
                  "inline-flex items-center justify-center rounded-md text-xs font-bold text-white transition-transform",
                  isCurrent ? "h-8 w-8 scale-105 ring-2 ring-darkBlueDK ring-offset-2" : "h-6 w-6 opacity-35",
                )}
              >
                {letter}
              </span>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 py-5 sm:grid-cols-2">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Flame className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
            <div>
              <p className="text-xs text-slate-500">Consommation énergie primaire</p>
              <p className="text-sm font-bold tabular-nums text-darkBlueDK">
                {consumptionNumber}&nbsp;kWh/m².an
              </p>
            </div>
          </div>
          <span
            style={{ backgroundColor: ENERGY_COLORS_MAP[consumptionLetter] || "#9CCC65" }}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold text-white"
          >
            {consumptionLetter}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Leaf className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
            <div>
              <p className="text-xs text-slate-500">Émissions de gaz à effet de serre (GES)</p>
              <p className="text-sm font-bold tabular-nums text-darkBlueDK">
                {emissionNumber}&nbsp;kg CO₂/m².an
              </p>
            </div>
          </div>
          <span
            style={{ backgroundColor: ENERGY_COLORS_MAP[emissionLetter] || "#4CAF50" }}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold text-white"
          >
            {emissionLetter}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 py-5 text-sm sm:grid-cols-3">
        <div>
          <p className="text-xs text-slate-500">Nature du chauffage</p>
          <p className="mt-0.5 font-semibold text-darkBlueDK">{energyExpenses?.heating_system || "Individuel"}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Type de chauffage</p>
          <p className="mt-0.5 font-semibold text-darkBlueDK">{energyExpenses?.type_of_heating || "Électrique / Gaz"}</p>
        </div>
        <div>
          <p className="text-xs text-slate-500">Dépenses annuelles estimées</p>
          <p className="mt-0.5 font-semibold tabular-nums text-darkBlueDK">
            {formatCurrency(estimateMin)} – {formatCurrency(estimateMax)} / an
          </p>
        </div>
      </div>
    </div>
  );
}
