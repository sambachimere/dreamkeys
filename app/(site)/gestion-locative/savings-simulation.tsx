"use client";

import { useState } from "react";
import Image from "next/image";

import { Slider } from "@/components/UI/slider";
import { Input } from "@/components/UI/input";

import LogoNoBG from "@/public/logo-no-bg.png";
import { formatNumber } from "@/lib/utils";

export function SavingsSimulation() {
  const [value, setValue] = useState(589);

  const agencyManagementFees = formatNumber(value * 0.2);
  const agencyGliFees = formatNumber(value * 0.1);
  const agencyTotalFees = formatNumber(agencyManagementFees + agencyGliFees);

  const dreamKeysManagementFees = formatNumber(value * 0.1);
  const dreamKeysGliFees = formatNumber(value * 0.05);
  const dreamKeysTotalFees = formatNumber(dreamKeysManagementFees + dreamKeysGliFees);

  function handleValueChange(e) {
    const newValue = e.target.value;
    setValue(Number(newValue));
  }

  function handleSliderChange(newValue) {
    setValue(newValue[0]);
  }

  return (
    <div className="bg-white rounded-2xl max-w-7xl mx-auto p-5 md:p-20 sm:pb-20 md:pb-28">
      <div className="space-y-3 text-xl sm:text-2xl md:text-4xl lg:text-5xl pb-5 md:pb-10 font-semibold text-center text-blackDK">
        <h1 className="font-semibold text-center">
          Simulez combien <br className="hidden sm:block" /> vous pourriez économiser par an.
        </h1>
      </div>
      <div className="flex flex-col gap-4 items-center justify-center">
        <div className="flex flex-col items-center">
          <div className="text-[#04A357] text-4xl sm:text-5xl md:text-7xl font-semibold text-center flex items-center relative">
            <Input
              className="text-[#04A357] font-semibold h-fit text-4xl sm:text-5xl md:text-7xl text-center border-0 max-w-[150px] md:max-w-[232px]"
              type="number"
              value={value}
              onChange={handleValueChange}
            />
            <h2 className="text-[#04A357] font-semibold text-4xl sm:text-5xl md:text-7xl absolute -right-9">€</h2>
          </div>
          <p className="text-blackDK text-lg sm:text-xl md:text-2xl text-center">
            Entrez votre loyer <span className="font-semibold underline">mensuel</span>
          </p>
        </div>
        <Slider value={[value]} max={5000} step={50} className="md:w-[50%] my-5 md:my-10" onValueChange={handleSliderChange} />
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
    <div className="bg-[#F7F7F7] rounded-2xl drop-shadow-2xl sm:grid grid-cols-2 max-w-3xl mx-auto p-1 mt-12 hidden">
      <div className="p-5 md:p-10 flex flex-col gap-4 relative text-blackDK">
        <h3 className="font-semibold absolute left-1/2 -translate-x-1/2 -top-12 text-lg md:text-xl">Agence</h3>
        <div className="text-center">
          <h3 className="font-semibold text-blackDK text-3xl md:text-5xl">0€</h3>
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
        <h3 className="font-semibold absolute left-1/2 -translate-x-1/2 -bottom-14 text-lg md:text-xl whitespace-nowrap text-center">
          Total des frais <span className="text-pinkDK">{agencyTotalFees}€</span>
        </h3>
      </div>
      <div className="p-5 md:p-10 text-white flex flex-col justify-center gap-4 bg-[#04A357] rounded-2xl relative">
        <Image src={LogoNoBG} alt="Logo DreamKeys" className="absolute left-1/2 -translate-x-1/2 -top-12 w-32 md:w-36" />
        <div className="text-center">
          <h3 className="text-3xl md:text-5xl font-semibold">{formatNumber(agencyTotalFees - dreamKeysTotalFees)}€</h3>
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
        <h3 className="font-semibold absolute left-1/2 -translate-x-1/2 -bottom-14 text-lg md:text-xl whitespace-nowrap text-center text-blackDK">
          Total des frais <span className="text-[#04A357]">{dreamKeysTotalFees}€</span>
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
    <div className="mt-5 md:mt-12 sm:hidden space-y-5">
      <div className="p-5 flex flex-col gap-4 text-blackDK bg-[#F7F7F7] rounded-2xl">
        <h3 className="font-semibold text-center text-lg">Agence</h3>
        <div className="text-center">
          <h3 className="font-semibold text-blackDK text-3xl">0€</h3>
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
        <h3 className="font-semibold text-lg whitespace-nowrap text-center mt-5 underline">
          Total des frais <span className="text-pinkDK">{agencyTotalFees}€</span>
        </h3>
      </div>
      <div className="p-5 text-white flex flex-col justify-center gap-4 bg-[#04A357] rounded-2xl">
        <Image src={LogoNoBG} alt="Logo DreamKeys" className="w-32 mx-auto" />
        <div className="text-center">
          <h3 className="text-3xl font-semibold">{formatNumber(agencyTotalFees - dreamKeysTotalFees)}€</h3>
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
        <h3 className="font-semibold text-lg whitespace-nowrap text-center mt-5 underline">
          Total des frais <span className="">{dreamKeysTotalFees}€</span>
        </h3>
      </div>
    </div>
  );
}
