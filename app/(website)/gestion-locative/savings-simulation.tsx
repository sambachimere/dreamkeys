"use client";

import { useState } from "react";
import Image from "next/image";

import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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

  function handleValueChange(e: React.ChangeEvent<HTMLInputElement>) {
    const parsed = Number(e.target.value);
    if (Number.isNaN(parsed)) return;
    setMonthlyRent(Math.max(0, Math.min(5000, parsed)));
  }

  function handleSliderChange(newValue: number[]) {
    if (typeof newValue[0] === "number") {
      setMonthlyRent(newValue[0]);
    }
  }

  return (
    <div className="mx-auto max-w-6xl rounded-3xl border border-slate-200/90 bg-white p-6 shadow-surface sm:p-10 md:p-14">
      <div className="mx-auto max-w-2xl space-y-2 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-700">Comparateur annuel</p>
        <h2 className="text-balance text-2xl font-bold tracking-tight text-darkBlueDK sm:text-3xl md:text-4xl">
          Simulez vos économies par an.
        </h2>
      </div>

      <div className="mt-8 flex flex-col items-center justify-center gap-4">
        <div className="flex flex-col items-center">
          <div className="inline-flex items-baseline justify-center gap-1.5">
            <Label htmlFor="monthly-rent-simulator" className="sr-only">
              Loyer mensuel en euros
            </Label>
            <Input
              id="monthly-rent-simulator"
              style={{ width: `${Math.max(3, String(monthlyRent).length) + 1}ch` }}
              className="h-auto border-0 bg-transparent p-0 text-center text-4xl font-bold tracking-tight tabular-nums text-emerald-600 shadow-none focus-visible:ring-0 sm:text-5xl md:text-6xl"
              type="number"
              min={300}
              max={5000}
              step={50}
              inputMode="numeric"
              value={monthlyRent}
              onChange={handleValueChange}
            />
            <span className="text-3xl font-bold text-emerald-600 sm:text-4xl md:text-5xl" aria-hidden="true">
              €
            </span>
          </div>
          <p className="mt-1 text-center text-sm text-slate-600 sm:text-base">
            Pour un loyer <span className="font-semibold text-darkBlueDK underline underline-offset-4">mensuel</span>{" "}
            charges comprises
          </p>
        </div>

        <Slider
          aria-label="Loyer mensuel simulé"
          value={[monthlyRent]}
          min={400}
          max={5000}
          step={50}
          className="my-4 w-full max-w-md"
          onValueChange={handleSliderChange}
        />
      </div>

      <div className="mx-auto mt-8 grid max-w-3xl gap-5 sm:grid-cols-2">
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200 bg-slate-50/80 p-6 text-darkBlueDK">
          <div>
            <p className="text-center text-sm font-semibold uppercase tracking-wide text-slate-500">
              Agence traditionnelle
            </p>
            <div className="mt-3 text-center">
              <p className="text-3xl font-bold tracking-tight tabular-nums text-darkBlueDK sm:text-4xl">
                0&nbsp;€
              </p>
              <p className="mt-1 text-xs text-slate-500">d&apos;économies par an</p>
            </div>
          </div>

          <div className="space-y-3 border-y border-slate-200/80 py-4 text-sm tabular-nums">
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Frais de gestion (~8&nbsp;%)</span>
              <span className="font-semibold">{formatCurrency(agencyManagementFees)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-600">Assurance GLI (~3,5&nbsp;%)</span>
              <span className="font-semibold">{formatCurrency(agencyGliFees)}</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm tabular-nums">
            <span className="font-semibold text-slate-700">Total annuel estimé</span>
            <span className="text-base font-bold text-pinkDK">{formatCurrency(agencyTotalFees)}</span>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 rounded-2xl bg-darkBlueDK p-6 text-white shadow-elevated">
          <div>
            <div className="flex justify-center">
              <Image src={LogoNoBG} alt="DreamKeys" className="h-auto w-28 brightness-0 invert" />
            </div>
            <div className="mt-3 text-center">
              <p className="text-3xl font-bold tracking-tight tabular-nums text-emerald-400 sm:text-4xl">
                {formatCurrency(annualSavings)}
              </p>
              <p className="mt-1 text-xs text-slate-300">d&apos;économies estimées par an</p>
            </div>
          </div>

          <div className="space-y-3 border-y border-white/10 py-4 text-sm tabular-nums">
            <div className="flex items-center justify-between">
              <span className="text-slate-300">Frais de gestion (3,9&nbsp;%)</span>
              <span className="font-semibold">{formatCurrency(dreamKeysManagementFees)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-300">Assurance GLI (2,5&nbsp;%)</span>
              <span className="font-semibold">{formatCurrency(dreamKeysGliFees)}</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm tabular-nums">
            <span className="font-semibold text-slate-200">Total annuel estimé</span>
            <span className="text-base font-bold text-emerald-400">{formatCurrency(dreamKeysTotalFees)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
