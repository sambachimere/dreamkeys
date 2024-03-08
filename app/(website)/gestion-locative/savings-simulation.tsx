'use client';

import { useState } from 'react';
import Image from 'next/image';

import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';

import LogoNoBG from '@/public/logos/logo-no-bg.png';
import { formatNumber } from '@/lib/utils';

export function SavingsSimulation() {
  const [value, setValue] = useState(589);

  const agencyManagementFees = formatNumber(value * 0.2);
  const agencyGliFees = formatNumber(value * 0.1);
  const agencyTotalFees = formatNumber(agencyManagementFees + agencyGliFees);

  const dreamKeysManagementFees = formatNumber(value * 0.1);
  const dreamKeysGliFees = formatNumber(value * 0.05);
  const dreamKeysTotalFees = formatNumber(
    dreamKeysManagementFees + dreamKeysGliFees,
  );

  function handleValueChange(e) {
    const newValue = e.target.value;
    setValue(Number(newValue));
  }

  function handleSliderChange(newValue) {
    setValue(newValue[0]);
  }

  return (
    <div className="mx-auto max-w-7xl rounded-2xl bg-white p-5 sm:pb-20 md:p-20 md:pb-28">
      <div className="space-y-3 pb-5 text-center text-xl font-semibold text-blackDK sm:text-2xl md:pb-10 md:text-4xl lg:text-5xl">
        <h1 className="text-center font-semibold">
          Simulez combien <br className="hidden sm:block" /> vous pourriez
          économiser par an.
        </h1>
      </div>
      <div className="flex flex-col items-center justify-center gap-4">
        <div className="flex flex-col items-center">
          <div className="relative flex items-center text-center text-4xl font-semibold text-[#04A357] sm:text-5xl md:text-7xl">
            <Input
              className="h-fit max-w-[150px] border-0 text-center text-4xl font-semibold text-[#04A357] sm:text-5xl md:max-w-[232px] md:text-7xl"
              type="number"
              value={value}
              onChange={handleValueChange}
            />
            <h2 className="absolute -right-9 text-4xl font-semibold text-[#04A357] sm:text-5xl md:text-7xl">
              €
            </h2>
          </div>
          <p className="text-center text-lg text-blackDK sm:text-xl md:text-2xl">
            Entrez votre loyer{' '}
            <span className="font-semibold underline">mensuel</span>
          </p>
        </div>
        <Slider
          value={[value]}
          max={5000}
          step={50}
          className="my-5 md:my-10 md:w-[50%]"
          onValueChange={handleSliderChange}
        />
      </div>
      <div>
        <ComparisonAgencyAndDreamkeys
          agencyManagementFees={agencyManagementFees}
          agencyGliFees={agencyGliFees}
          agencyTotalFees={agencyTotalFees}
          dreamKeysManagementFees={dreamKeysManagementFees}
          dreamKeysGliFees={dreamKeysGliFees}
          dreamKeysTotalFees={dreamKeysTotalFees}
        />
        <MobileComparisonAgencyAndDreamkeys
          agencyManagementFees={agencyManagementFees}
          agencyGliFees={agencyGliFees}
          agencyTotalFees={agencyTotalFees}
          dreamKeysManagementFees={dreamKeysManagementFees}
          dreamKeysGliFees={dreamKeysGliFees}
          dreamKeysTotalFees={dreamKeysTotalFees}
        />
      </div>
    </div>
  );
}

function ComparisonAgencyAndDreamkeys({
  agencyManagementFees,
  agencyGliFees,
  agencyTotalFees,
  dreamKeysManagementFees,
  dreamKeysGliFees,
  dreamKeysTotalFees,
}) {
  return (
    <div className="mx-auto mt-12 hidden max-w-3xl grid-cols-2 rounded-2xl bg-[#F7F7F7] p-1 drop-shadow-2xl sm:grid">
      <div className="relative flex flex-col gap-4 p-5 text-blackDK md:p-10">
        <h3 className="absolute -top-12 left-1/2 -translate-x-1/2 text-lg font-semibold md:text-xl">
          Agence
        </h3>
        <div className="text-center">
          <h3 className="text-3xl font-semibold text-blackDK md:text-5xl">
            0€
          </h3>
          <p className="text-md md:text-lg">économies par an</p>
        </div>
        <div className="flex items-center justify-between md:text-xl">
          <p className="font-semibold">Frais de gestion</p>
          <p>{agencyManagementFees}€</p>
        </div>
        <div className="flex items-center justify-between md:text-xl">
          <p className="font-semibold">Frais de GLI</p>
          <p>{agencyGliFees}€</p>
        </div>
        <h3 className="absolute -bottom-14 left-1/2 -translate-x-1/2 whitespace-nowrap text-center text-lg font-semibold md:text-xl">
          Total des frais{' '}
          <span className="text-pinkDK">{agencyTotalFees}€</span>
        </h3>
      </div>
      <div className="relative flex flex-col justify-center gap-4 rounded-2xl bg-[#04A357] p-5 text-white md:p-10">
        <Image
          src={LogoNoBG}
          alt="Logo DreamKeys"
          className="absolute -top-12 left-1/2 w-32 -translate-x-1/2 md:w-36"
        />
        <div className="text-center">
          <h3 className="text-3xl font-semibold md:text-5xl">
            {formatNumber(agencyTotalFees - dreamKeysTotalFees)}€
          </h3>
          <p className="text-md md:text-lg">économies par an</p>
        </div>
        <div className="flex items-center justify-between md:text-xl">
          <p className="font-semibold">Frais de gestion</p>
          <p>{dreamKeysManagementFees}€</p>
        </div>
        <div className="flex items-center justify-between md:text-xl">
          <p className="font-semibold">Frais de GLI</p>
          <p>{dreamKeysGliFees}€</p>
        </div>
        <h3 className="absolute -bottom-14 left-1/2 -translate-x-1/2 whitespace-nowrap text-center text-lg font-semibold text-blackDK md:text-xl">
          Total des frais{' '}
          <span className="text-[#04A357]">{dreamKeysTotalFees}€</span>
        </h3>
      </div>
    </div>
  );
}

function MobileComparisonAgencyAndDreamkeys({
  agencyManagementFees,
  agencyGliFees,
  agencyTotalFees,
  dreamKeysManagementFees,
  dreamKeysGliFees,
  dreamKeysTotalFees,
}) {
  return (
    // <div className="bg-[#F7F7F7] rounded-2xl drop-shadow-2xl sm:grid grid-cols-2 max-w-3xl mx-auto p-1 mt-12 hidden">
    <div className="mt-5 space-y-5 sm:hidden md:mt-12">
      <div className="flex flex-col gap-4 rounded-2xl bg-[#F7F7F7] p-5 text-blackDK">
        <h3 className="text-center text-lg font-semibold">Agence</h3>
        <div className="text-center">
          <h3 className="text-3xl font-semibold text-blackDK">0€</h3>
          <p className="text-md">économies par an</p>
        </div>
        <div className="flex items-center justify-between">
          <p className="font-semibold">Frais de gestion</p>
          <p>{agencyManagementFees}€</p>
        </div>
        <div className="flex items-center justify-between">
          <p className="font-semibold">Frais de GLI</p>
          <p>{agencyGliFees}€</p>
        </div>
        <h3 className="mt-5 whitespace-nowrap text-center text-lg font-semibold underline">
          Total des frais{' '}
          <span className="text-pinkDK">{agencyTotalFees}€</span>
        </h3>
      </div>
      <div className="flex flex-col justify-center gap-4 rounded-2xl bg-[#04A357] p-5 text-white">
        <Image src={LogoNoBG} alt="Logo DreamKeys" className="mx-auto w-32" />
        <div className="text-center">
          <h3 className="text-3xl font-semibold">
            {formatNumber(agencyTotalFees - dreamKeysTotalFees)}€
          </h3>
          <p className="text-md">économies par an</p>
        </div>
        <div className="flex items-center justify-between">
          <p className="font-semibold">Frais de gestion</p>
          <p>{dreamKeysManagementFees}€</p>
        </div>
        <div className="flex items-center justify-between">
          <p className="font-semibold">Frais de GLI</p>
          <p>{dreamKeysGliFees}€</p>
        </div>
        <h3 className="mt-5 whitespace-nowrap text-center text-lg font-semibold underline">
          Total des frais <span className="">{dreamKeysTotalFees}€</span>
        </h3>
      </div>
    </div>
  );
}
