"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type MultipleChoiceFormLabels = {
  title: string;
};

export type Choice = {
  label?: string;
  value: string;
};

export type MultipleChoiceFormProps = {
  labels: MultipleChoiceFormLabels;
  choices: Choice[];
  defaultChoices?: string[];
  onValueSubmit?: (value: string[]) => void;
  onReset?: (value?: string[]) => void;
};

export function MultipleChoiceForm({
  labels,
  choices,
  defaultChoices,
  onValueSubmit,
  onReset,
}: MultipleChoiceFormProps) {
  const [selectedValues, setSelectedValues] = useState<string[]>([...(defaultChoices ?? [])]);

  useEffect(() => {
    setSelectedValues(defaultChoices ? [...defaultChoices] : []);
  }, [defaultChoices]);

  function handleValuesSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onValueSubmit?.(selectedValues);
  }

  function handleReset() {
    setSelectedValues([]);
    onValueSubmit?.([]);
    onReset?.([]);
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={handleValuesSubmit}>
      <header>
        <h2 className="text-sm font-semibold tracking-tight text-darkBlueDK">{labels.title}</h2>
      </header>

      <div className="flex flex-wrap gap-2">
        {choices.map((choice) => {
          const active = selectedValues.includes(choice.value);
          return (
            <button
              key={choice.value}
              type="button"
              aria-pressed={active}
              className={cn(
                "inline-flex items-center justify-center rounded-full border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK",
                active
                  ? "border-darkBlueDK bg-darkBlueDK text-white shadow-sm"
                  : "border-stone-200 bg-white text-darkBlueDK hover:border-darkBlueDK hover:bg-[#F7F5F2]",
              )}
              onClick={() => {
                if (active) {
                  setSelectedValues(selectedValues.filter((v) => v !== choice.value));
                } else {
                  setSelectedValues([...selectedValues, choice.value]);
                }
              }}
            >
              {choice.label ?? choice.value}
            </button>
          );
        })}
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
