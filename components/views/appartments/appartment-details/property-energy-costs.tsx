import { Flame, Leaf } from "lucide-react";

import { Properties } from "@/services/client/properties-service";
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
  const consumptionNumber = energyExpenses?.consumption?.number || "—";
  const emissionLetter = energyExpenses?.emission?.letter || "B";
  const emissionNumber = energyExpenses?.emission?.number || "—";

  return (
    <div className="property-energy-costs space-y-4 rounded-2xl border border-stone-200/80 bg-[#F7F5F2]/70 p-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-stone-200/70 bg-white p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Nature du chauffage</p>
          <p className="mt-1 text-base font-semibold text-darkBlueDK">
            {energyExpenses?.heating_system || "Individuel"}
          </p>
        </div>
        <div className="rounded-xl border border-stone-200/70 bg-white p-4">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">Type de chauffage</p>
          <p className="mt-1 text-base font-semibold text-darkBlueDK">
            {energyExpenses?.type_of_heating || "Électrique / Gaz"}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-stone-200/70 bg-white p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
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
                    isCurrent ? "h-8 w-8 scale-105 ring-2 ring-darkBlueDK ring-offset-2" : "h-6 w-6 opacity-40",
                  )}
                >
                  {letter}
                </span>
              );
            })}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 border-t border-stone-100 pt-5 sm:grid-cols-2">
          <div className="flex items-center justify-between rounded-xl bg-[#F7F5F2]/80 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <Flame className="h-4 w-4 text-darkBlueDK" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-slate-500">Consommation</p>
                <p className="text-sm font-bold tabular-nums text-darkBlueDK">
                  {consumptionNumber}&nbsp;kWh/m².an
                </p>
              </div>
            </div>
            <span
              style={{ backgroundColor: ENERGY_COLORS_MAP[consumptionLetter] || "#9CCC65" }}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-xs font-bold text-white"
            >
              {consumptionLetter}
            </span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-[#F7F5F2]/80 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <Leaf className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              <div>
                <p className="text-xs font-medium text-slate-500">Émissions GES</p>
                <p className="text-sm font-bold tabular-nums text-darkBlueDK">
                  {emissionNumber}&nbsp;kg CO₂/m².an
                </p>
              </div>
            </div>
            <span
              style={{ backgroundColor: ENERGY_COLORS_MAP[emissionLetter] || "#4CAF50" }}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md text-xs font-bold text-white"
            >
              {emissionLetter}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-200/70 bg-white px-5 py-3.5 text-sm">
        <span className="text-slate-600">Estimation annuelle des coûts d&apos;énergie</span>
        <span className="font-semibold tabular-nums text-darkBlueDK">Entre 340 et 500&nbsp;€ / an</span>
      </div>
    </div>
  );
}
