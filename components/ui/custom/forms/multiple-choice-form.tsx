import { classNames } from "@/lib/classNames";
import { useEffect, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";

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
  const _uuid = useRef<string>(uuidv4());
  const [_selectedValues, _setSelectedValues] = useState<string[]>([...defaultChoices] ?? []);

  useEffect(() => {
    _setSelectedValues(defaultChoices ? [...defaultChoices] : []);
  }, [defaultChoices]);

  function handleValuesSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    onValueSubmit?.(_selectedValues);
  }

  function handleReset() {
    _setSelectedValues([]);
    onValueSubmit?.([]);
    onReset?.([]);
  }

  return (
    <form className="flex flex-col gap-6" onSubmit={handleValuesSubmit}>
      <header>
        <h2 className="text-lg text-gray-600">
          {/* Combien de pièces ? */}
          {labels.title}
        </h2>
      </header>

      <div className="flex gap-2">
        {choices.map((choice) => {
          return (
            <button
              key={`${_uuid.current}-${choice.value}`}
              className={classNames(
                "flex items-center justify-center gap-2 rounded-full border px-4 py-2 hover:border-pinkDK",
                _selectedValues.includes(choice.value) ? "border-pinkDK text-pinkDK" : "border-dashed border-gray-400",
              )}
              onClick={() => {
                if (_selectedValues.includes(choice.value)) {
                  _setSelectedValues(_selectedValues.filter((value) => value !== choice.value));
                } else {
                  _setSelectedValues([..._selectedValues, choice.value]);
                }
              }}
              type="button"
            >
              <p>{choice.label ?? choice.value}</p>
            </button>
          );
        })}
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
