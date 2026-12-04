"use client";

import { useEffect, useId, useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MIN_DEFAULT_VALUES = 0;
const MAX_DEFAULT_VALUES = 4000;

export type RangeFormLabels = {
  title: string;
  min: string;
  max: string;
};

export type RangeFormProps = {
  labels: RangeFormLabels;
  min?: number;
  max?: number;
  values?: [number | null, number | null];
  defaultValues?: [number, number];
  onValueSubmit?: (value: [number | null, number | null]) => void;
  onReset?: (value?: [number | null, number | null]) => void;
};

export function RangeForm({ labels, min, max, values, defaultValues, onValueSubmit, onReset }: RangeFormProps) {
  const minId = useId();
  const maxId = useId();
  const boundMin = min ?? MIN_DEFAULT_VALUES;
  const boundMax = max ?? MAX_DEFAULT_VALUES;

  const [range, setRange] = useState<{ min: number | null; max: number | null }>({
    min: defaultValues ? defaultValues[0] : values?.[0] ?? null,
    max: defaultValues ? defaultValues[1] : values?.[1] ?? null,
  });

  useEffect(() => {
    if (!values) return;
    setRange({
      min: values[0] ?? null,
      max: values[1] ?? null,
    });
  }, [values]);

  function handleValuesSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onValueSubmit?.([range.min, range.max]);
  }

  function handleReset() {
    setRange({ min: null, max: null });
    onValueSubmit?.([null, null]);
    onReset?.([null, null]);
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={handleValuesSubmit}>
      <header>
        <h2 className="text-sm font-semibold tracking-tight text-darkBlueDK">{labels.title}</h2>
      </header>

      <Slider
        aria-label={labels.title}
        onValueChange={(value: number[]) => {
          setRange({
            min: value[0] ?? boundMin,
            max: value[1] ?? boundMax,
          });
        }}
        value={[range.min ?? boundMin, range.max ?? boundMax]}
        min={boundMin}
        max={boundMax}
        step={boundMax > 1000 ? 50 : 5}
        className={cn("w-full")}
      />

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-stone-200 bg-[#F7F5F2]/60 px-3 py-2 focus-within:border-darkBlueDK focus-within:bg-white">
          <label htmlFor={minId} className="block text-[11px] font-medium text-slate-500">
            {labels.min}
          </label>
          <input
            id={minId}
            type="text"
            inputMode="numeric"
            value={range.min === null ? "" : String(range.min)}
            placeholder={String(boundMin)}
            onChange={(e) => {
              const digits = e.target.value.replace(/[^\d]/g, "");
              setRange((prev) => ({
                ...prev,
                min: digits === "" ? null : Math.min(Number(digits), boundMax),
              }));
            }}
            className="mt-0.5 w-full bg-transparent text-base font-semibold tabular-nums text-darkBlueDK placeholder:font-normal placeholder:text-slate-400 focus:outline-none md:text-sm"
          />
        </div>

        <div className="rounded-xl border border-stone-200 bg-[#F7F5F2]/60 px-3 py-2 focus-within:border-darkBlueDK focus-within:bg-white">
          <label htmlFor={maxId} className="block text-[11px] font-medium text-slate-500">
            {labels.max}
          </label>
          <input
            id={maxId}
            type="text"
            inputMode="numeric"
            value={range.max === null ? "" : String(range.max)}
            placeholder={String(boundMax)}
            onChange={(e) => {
              const digits = e.target.value.replace(/[^\d]/g, "");
              setRange((prev) => ({
                ...prev,
                max: digits === "" ? null : Math.min(Number(digits), boundMax),
              }));
            }}
            className="mt-0.5 w-full bg-transparent text-base font-semibold tabular-nums text-darkBlueDK placeholder:font-normal placeholder:text-slate-400 focus:outline-none md:text-sm"
          />
        </div>
      </div>

      <footer className="flex items-center justify-between border-t border-stone-100 pt-3">
        <button
          type="button"
          onClick={handleReset}
          className="text-xs font-semibold text-slate-500 underline-offset-4 transition-colors hover:text-darkBlueDK hover:underline"
        >
          Réinitialiser
        </button>

        <Button
          type="submit"
          size="sm"
          className="h-9 rounded-full bg-darkBlueDK px-5 text-xs font-semibold text-white transition-colors hover:bg-pinkDK"
        >
          Appliquer
        </Button>
      </footer>
    </form>
  );
}
