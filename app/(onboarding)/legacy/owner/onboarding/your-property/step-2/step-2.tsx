'use client';

import { useState } from 'react';
import {
  Armchair,
  CircleOff,
  HelpCircle,
  PlusIcon,
  MinusIcon,
} from 'lucide-react';

import { Input } from '@/components/ui/input';
import { useTranslation } from 'react-i18next';

const PropertyStates = {
  FURNISHED: 'Meublé',
  NOT_FURNISHED: 'Non meublé',
  UNKNOWN: 'Je ne sais pas',
};

export function StepTwo() {
  const { t } = useTranslation()
  const [selectedState, setSelectedState] = useState(PropertyStates.FURNISHED);
  const [value, setValue] = useState(1);

  const propertyStates = [
    { id: PropertyStates.FURNISHED, SVG: Armchair },
    { id: PropertyStates.NOT_FURNISHED, SVG: CircleOff },
    { id: PropertyStates.UNKNOWN, SVG: HelpCircle },
  ];

  function handleValueChange(e) {
    const newValue = e.target.value;
    setValue(newValue >= 1 ? newValue : 1);
  }

  return (
    <div className="text-blackDK mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 pb-32 sm:pb-0 lg:min-h-[calc(100vh-5rem)] lg:gap-10 lg:py-10 2xl:px-0">
      <h1 className="mx-auto max-w-4xl text-center text-2xl font-semibold leading-tight sm:text-3xl md:text-4xl md:leading-tight lg:text-[3rem]">
        Donnez les informations principales concernant votre logement
      </h1>

      <div className="grid w-full max-w-[1000px] gap-5 sm:grid-cols-3 sm:gap-10">
        {propertyStates.map(({ id, SVG }) => (
          <SelectableCard
            key={id}
            onClick={() => setSelectedState(id)}
            name={id}
            isSelected={selectedState === id}
          >
            <SVG
              color={selectedState === id ? '#222222' : '#636373'}
              width="100%"
              height="100%"
            />
          </SelectableCard>
        ))}
      </div>

      <div className="mt-5 flex w-full max-w-[1000px] flex-col items-center justify-between gap-5 border-y-[2px] border-[#C2C2C2] p-5 sm:flex-row sm:p-10">
        <p className="text-xl md:text-2xl">Nombre de pièces</p>
        <div className="flex items-center gap-3">
          <div
            className="cursor-pointer rounded-full border border-[#A8A8A8] p-4 hover:bg-[#F7F7F7]"
            onClick={() =>
              setValue((prevValue) => (prevValue > 1 ? prevValue - 1 : 1))
            }
          >
            <MinusIcon />
          </div>
          <Input
            className="h-fit max-w-[70px] border-0 bg-transparent text-center text-3xl font-semibold md:text-4xl"
            type="number"
            value={value}
            onChange={handleValueChange}
          />
          <div
            className="cursor-pointer rounded-full border border-[#A8A8A8] p-4 hover:bg-[#F7F7F7] sm:-ml-2"
            onClick={() => setValue((prevValue) => prevValue + 1)}
          >
            <PlusIcon />
          </div>
        </div>
      </div>
    </div>
  );
}

function SelectableCard({ onClick, children, name, isSelected }) {
  return (
    <div
      onClick={onClick}
      className={`rounded-[24px] ${isSelected ? 'border-blackDK text-blackDK border-[2px] bg-[#F7F7F7]' : 'border-[2px] border-[#A8A8A8] text-[#A8A8A8]'} flex cursor-pointer flex-col items-center justify-between gap-3 p-5 text-center`}
    >
      <div className="h-[40px] w-[40px] lg:h-[50px] lg:w-[50px]">
        {children}
      </div>
      <p className="text-lg font-semibold xl:text-xl">{name}</p>
    </div>
  );
}
