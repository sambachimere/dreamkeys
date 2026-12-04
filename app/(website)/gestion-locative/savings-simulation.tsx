"use client";

import { useState } from "react";
import Image from "next/image";

import { Slider } from "@/components/ui/slider";

import LogoNoBG from "@/public/logos/logo-no-bg.png";
import { formatCurrency } from "@/lib/formatters";

export function SavingsSimulation() {
  const [monthlyRent, setMonthlyRent] = useState(1200);

  // Annual fee comparison: traditional agency (~8% management + ~3.5% GLI) vs DreamKeys (3.9% management + 2.5% GLI)
  const annualRent = monthlyRent * 12;
  const agencyManagementFees = Math.round(annualRent * 0.08);
  const agencyGliFees = Math.round(annualRent * 0.035);
  const agencyTotalFees = agencyManagementFees + agencyGliFees;

  const dreamKeysManagementFees = Math.round(annualRent * 0.039);
  const dreamKeysGliFees = Math.round(annualRent * 0.025);
  const dreamKeysTotalFees = dreamKeysManagementFees + dreamKeysGliFees;
  const annualSavings = Math.max(0, agencyTotalFees - dreamKeysTotalFees);

  function handleSliderChange(newValue: number[]) {
    if (typeof newValue[0] === "number") {
      setMonthlyRent(newValue[0]);
    }
  }

  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <div className="mx-auto max-w-2xl space-y-2 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">Comparateur annuel</p>
        <h2 className="font-serif text-balance text-3xl font-medium tracking-tight text-darkBlueDK sm:text-4xl">
          Simulez vos économies par an.
        </h2>
      </div>

      <div className="mx-auto flex max-w-md flex-col items-center gap-4 text-center">
        <div>
          <p className="font-serif text-4xl font-medium tracking-tight tabular-nums text-darkBlueDK sm:text-5xl">
            {formatCurrency(monthlyRent)}
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Pour un loyer <span className="font-semibold text-darkBlueDK">mensuel</span> charges comprises
          </p>
        </div>

        <Slider
          aria-label="Loyer mensuel simulé"
          value={[monthlyRent]}
          min={400}
          max={5000}
          step={50}
          className="my-2 w-full"
          onValueChange={handleSliderChange}
        />

        <div className="flex w-full justify-between text-xs font-medium tabular-nums text-slate-400">
          <span>400&nbsp;€ / mois</span>
          <span>5&nbsp;000&nbsp;€ / mois</span>
        </div>
      </div>

      <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2">
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-stone-200/90 bg-white p-7 text-darkBlueDK shadow-surface">
          <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Agence traditionnelle
            </p>
            <p className="mt-3 font-serif text-3xl font-medium tracking-tight tabular-nums text-darkBlueDK sm:text-4xl">
              0&nbsp;€
            </p>
            <p className="mt-1 text-xs text-slate-500">d&apos;économies par an</p>
          </div>

          <div className="space-y-3 border-y border-stone-100 py-4 text-sm tabular-nums">
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Frais de gestion (~8&nbsp;%)</span>
              <span className="font-semibold text-darkBlueDK">{formatCurrency(agencyManagementFees)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Assurance GLI (~3,5&nbsp;%)</span>
              <span className="font-semibold text-darkBlueDK">{formatCurrency(agencyGliFees)}</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm tabular-nums">
            <span className="font-semibold text-slate-600">Coût annuel estimé</span>
            <span className="text-base font-bold text-darkBlueDK">{formatCurrency(agencyTotalFees)}</span>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 rounded-2xl bg-darkBlueDK p-7 text-white shadow-elevated">
          <div className="text-center">
            <div className="flex justify-center">
              <Image src={LogoNoBG} alt="DreamKeys" className="h-auto w-28 brightness-0 invert" />
            </div>
            <p className="mt-3 font-serif text-3xl font-medium tracking-tight tabular-nums text-emerald-300 sm:text-4xl">
              +{formatCurrency(annualSavings)}
            </p>
            <p className="mt-1 text-xs text-stone-300">d&apos;économies estimées par an</p>
          </div>

          <div className="space-y-3 border-y border-white/10 py-4 text-sm tabular-nums">
            <div className="flex items-center justify-between">
              <span className="text-stone-300">Frais de gestion (3,9&nbsp;%)</span>
              <span className="font-semibold">{formatCurrency(dreamKeysManagementFees)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-stone-300">Assurance GLI (2,5&nbsp;%)</span>
              <span className="font-semibold">{formatCurrency(dreamKeysGliFees)}</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm tabular-nums">
            <span className="font-semibold text-stone-200">Coût annuel estimé</span>
            <span className="text-base font-bold text-emerald-300">{formatCurrency(dreamKeysTotalFees)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
