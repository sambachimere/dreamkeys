'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { PlusIcon } from 'lucide-react';

import { Input } from '@/components/ui/input';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/custom/tabs';
import Pencil from '@/public/icons/pencil.webp';

export function OwnerOnboardingProjectStepOne() {
  const inputRef = useRef(null);
  const [value, setValue] = useState(1000);
  const [showDetails, setShowDetails] = useState(false);

  function handleValueChange(e) {
    const newValue = e.target.value;
    setValue(newValue >= 1 ? newValue : 1);
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 pb-20 text-blackDK lg:min-h-[calc(100vh-1rem)] lg:py-10 2xl:px-0">
      <div className="space-y-5 text-center md:space-y-10">
        <h1 className="text-4xl font-semibold lg:text-5xl">Fixez votre prix</h1>
        <p className="mx-auto max-w-3xl space-y-4 text-lg md:text-xl lg:text-2xl">
          Vous pouvez le modifier à tout moment.
        </p>
      </div>
      <div className="relative ml-12 flex items-center text-center text-7xl font-semibold text-blackDK xl:text-[8rem]">
        <h2 className="absolute -left-12 font-semibold text-blackDK">€</h2>
        <Input
          className="h-fit max-w-[200px] border-0 bg-transparent text-center text-7xl font-semibold xl:max-w-[445px] xl:text-[8rem]"
          type="number"
          value={value}
          ref={inputRef}
          onChange={handleValueChange}
        />
        <Image
          src={Pencil}
          alt="Pencil icon"
          className="absolute -right-6 bottom-7 w-8 cursor-pointer xl:bottom-10 xl:right-5 xl:w-12"
          onClick={() => {
            inputRef.current.focus();
          }}
        />
      </div>
      {showDetails ? null : (
        <p className="text-xl">
          Selon nos analyses, un logement similaire est loué entre 977€ et 1221€
          cc
        </p>
      )}
      {showDetails ? null : (
        <button
          className="flex w-full cursor-pointer items-center justify-center gap-2 font-semibold text-blackDK"
          onClick={() => setShowDetails(!showDetails)}
        >
          <p className="text-xl underline">Voir détails</p>
          <div className="rounded-full border-2 border-blackDK p-1 hover:bg-[#F7F7F7]">
            <PlusIcon className="h-4 w-4" />
          </div>
        </button>
      )}
      {showDetails && (
        <Tabs
          defaultValue="firstRent"
          className="mx-auto flex h-full  w-full max-w-[800px] flex-col items-center"
        >
          <TabsList className="w-full rounded-none border-b bg-white p-0 sm:mx-5">
            <TabsTrigger
              value="firstRent"
              className="text-md w-full rounded-none border-b-[3px] border-transparent font-semibold text-blackDK data-[state=active]:border-b-[3px] data-[state=active]:border-blackDK data-[state=active]:text-blackDK lg:text-xl"
            >
              1er loyer
            </TabsTrigger>
            <TabsTrigger
              value="secondRent"
              className="text-md w-full rounded-none border-b-[3px] border-transparent font-semibold text-blackDK data-[state=active]:border-b-[3px] data-[state=active]:border-blackDK data-[state=active]:text-blackDK lg:text-xl"
            >
              2ème loyer
            </TabsTrigger>
            <TabsTrigger
              value="thirdRent"
              className="text-md w-full rounded-none border-b-[3px] border-transparent font-semibold text-blackDK data-[state=active]:border-b-[3px] data-[state=active]:border-blackDK data-[state=active]:text-blackDK lg:text-xl"
            >
              3ème loyer
            </TabsTrigger>
          </TabsList>
          <TabsContent value="firstRent" className="h-full w-full p-5">
            <RentTable />
          </TabsContent>
          <TabsContent value="secondRent" className="h-full w-full p-5">
            <RentTable />
          </TabsContent>
          <TabsContent value="thirdRent" className="h-full w-full p-5">
            <RentTable />
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}

function RentTable() {
  return (
    <>
      <div className="w-full space-y-5 rounded-[8px] border-[3px] border-blackDK p-5">
        <div className="text-md flex items-center justify-between sm:text-lg md:text-xl">
          <p>Prix de base</p>
          <p>1180€</p>
        </div>
        <div className="text-md flex items-center justify-between sm:text-lg md:text-xl">
          <p>Frais de gestion locative</p>
          <p>89€</p>
        </div>
        <div className="text-md flex items-center justify-between sm:text-lg md:text-xl">
          <p>Frais de recherche locataire</p>
          <p>460€</p>
        </div>
        <div className="text-md flex items-center justify-between sm:text-lg md:text-xl">
          <p>Assurance loyer impayés</p>
          <p>0€</p>
        </div>
      </div>
      <div className="text-md mt-5 space-y-5 rounded-[8px] border-[1px] border-[#848484] p-5 sm:text-lg md:text-xl">
        <div className="flex items-center justify-between text-xl font-semibold">
          <p>Vous gagnez</p>
          <p>640€</p>
        </div>
      </div>
    </>
  );
}
