import { Slider } from "@/components/ui/slider";
import { useEffect, useState } from "react";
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
  values?: [number, number];
  defaultValues?: [number, number];
  onValueSubmit?: (value: [number, number]) => void;
  onReset?: (value?: [number, number]) => void;
};
export function RangeForm({ labels, min, max, values, defaultValues, onValueSubmit, onReset }: RangeFormProps) {
  const [_range, _setRange] = useState({
    min: defaultValues ? defaultValues[0] : min ?? MIN_DEFAULT_VALUES,
    max: defaultValues ? defaultValues[1] : max ?? MAX_DEFAULT_VALUES,
  });

  useEffect(() => {
    if (!values) {
      return;
    }

    _setRange({
      min: values[0] ?? min ?? MIN_DEFAULT_VALUES,
      max: values[1] ?? max ?? MAX_DEFAULT_VALUES,
    });
  }, [values]);

  function handleValuesSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("value submit _range", _range);
    onValueSubmit?.([_range.min, _range.max]);
  }

  function handleReset() {
    _setRange({
      min: null,
      max: null,
    });

    onValueSubmit?.([null, null]);
    onReset?.([null, null]);
  }

  return (
    <form className="flex flex-col gap-6" onSubmit={handleValuesSubmit}>
      <header>
        <h2 className="text-lg text-gray-600">
          {/* Quel est votre budget ? */}
          {labels.title}
        </h2>
      </header>

      <Slider
        onValueChange={(value: [number, number]) => {
          _setRange({
            min: value[0] ?? MIN_DEFAULT_VALUES,
            max: value[1] ?? MAX_DEFAULT_VALUES,
          });
        }}
        value={[
          _range.min ?? MIN_DEFAULT_VALUES, //
          _range.max ?? MAX_DEFAULT_VALUES,
        ]}
        min={min ?? MIN_DEFAULT_VALUES}
        max={max ?? MAX_DEFAULT_VALUES}
        step={1}
        className={cn("w-full")}
      />

      <div className="flex items-center gap-2">
        <div className="grid grid-cols-[10fr_6fr] items-center justify-items-center overflow-hidden rounded-full border border-gray-400">
          <input
            className="w-full border-none"
            id="min"
            type="number"
            min={min ?? MIN_DEFAULT_VALUES}
            max={(max ?? MAX_DEFAULT_VALUES) - 1}
            value={_range.min}
            onChange={(e) => {
              _setRange({
                ..._range,
                min: parseInt(e.target.value),
              });
            }}
          />
          <label
            className="flex h-full w-full items-center justify-center text-nowrap border-l border-gray-400 px-2"
            htmlFor="min"
          >
            <p>
              {/* $ Min */}
              {labels.min}
            </p>
          </label>
        </div>
        {"-"}
        <div className="grid grid-cols-[10fr_6fr] items-center justify-items-center overflow-hidden rounded-full border border-gray-400">
          <input
            className="w-full border-none"
            id="max"
            type="number"
            min={(min ?? MIN_DEFAULT_VALUES) + 1}
            max={max ?? MAX_DEFAULT_VALUES}
            value={_range.max}
            onChange={(e) => {
              _setRange({
                ..._range,
                max: parseInt(e.target.value),
              });
            }}
          />
          <label
            className="flex h-full w-full items-center justify-center text-nowrap border-l border-gray-400 px-2"
            htmlFor="max"
          >
            <p>
              {/* $ Max */}
              {labels.max}
            </p>
          </label>
        </div>
      </div>

      <footer className="flex justify-between">
        <button className="font-bold text-grayDK hover:text-gray-400" type="button" onClick={handleReset}>
          {">"} Effacer
        </button>

        <button
          className="rounded-full border-2 border-pinkDK bg-pinkDK px-4 py-1 text-white hover:bg-white hover:text-pinkDK"
          type="submit"
        >
          Afficher les logements
        </button>
      </footer>
    </form>
  );
}
