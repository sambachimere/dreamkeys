import { classNames } from "@/utils/classNames";
import { Slider } from "@/components/UI/slider";
import { useEffect, useState } from "react";
import { Button } from "../button";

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
};
export function RangeForm({ labels, min, max, values, defaultValues, onValueSubmit }: RangeFormProps) {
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
    onValueSubmit?.([_range.min, _range.max]);
  }

  function handleReset() {
    _setRange({
      min: min ?? MIN_DEFAULT_VALUES,
      max: max ?? MAX_DEFAULT_VALUES,
    });

    onValueSubmit?.([null, null]);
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
            min: value[0],
            max: value[1],
          });
        }}
        value={[_range.min, _range.max]}
        min={min ?? MIN_DEFAULT_VALUES}
        max={max ?? MAX_DEFAULT_VALUES}
        step={1}
        className={classNames("w-full")}
      />

      <div className="flex items-center gap-2">
        <div className="grid grid-cols-[10fr_6fr] items-center justify-items-center border border-gray-400 rounded-full overflow-hidden">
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
          <label className="px-2 w-full h-full flex items-center justify-center border-l border-gray-400" htmlFor="min">
            <p>
              {/* $ Min */}
              {labels.min}
            </p>
          </label>
        </div>
        {"-"}
        <div className="grid grid-cols-[10fr_6fr] items-center justify-items-center border border-gray-400 rounded-full overflow-hidden">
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
          <label className="px-2 w-full h-full flex items-center justify-center border-l border-gray-400" htmlFor="max">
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
          className="px-4 py-1 rounded-full border-2 border-orange-600 bg-orange-600 hover:bg-white text-white hover:text-orange-600"
          type="submit"
        >
          Afficher les logements
        </button>
      </footer>
    </form>
  );
}
