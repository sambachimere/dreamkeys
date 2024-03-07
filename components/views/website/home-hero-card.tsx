'use client';

import Image from 'next/image';

import { Card } from '@/components/UI/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/UI/shadcn-tabs';
import { StyledLink } from '@/components/UI/styled-link';
import { useAppartmentsMapStore } from '@/stores/AppartementsMapStore';
import { Lookup } from '@/types/lib/HERE/lookup';
import { GeoSearch } from '@/components/UI/geo-search';
import { Input } from '@/components/UI/input';
import { classNames } from '@/lib/classNames';
import { Button } from '@/components/UI/button';

import MagnifyingGlass from '@/public/icons/magnifying-glass.png';
import { MapPinIcon } from '@heroicons/react/24/solid';

export function HomeHeroCard() {
  const [setLookupPosition] = useAppartmentsMapStore((state) => [
    state.setLookupPosition,
  ]);

  function handleLookupResult(lookupResult: Lookup) {
    if (!lookupResult?.position) return;

    const { lat, lng } = lookupResult.position;
    setLookupPosition({ lat, lng });
  }

  return (
    <Card className="w-full lg:w-[800px]">
      <Tabs defaultValue="tenant" className="w-full">
        <TabsList className="h-full w-full bg-white p-0">
          <TabsTrigger
            value="tenant"
            className="text-md data-[state=active]:border-b-pinkDK data-[state=active]:text-pinkDK w-full rounded-none rounded-tl-lg border-b-2 border-b-[#F6F6F7] bg-[#F6F6F7] py-4 font-semibold text-[#C2C2C2] data-[state=active]:shadow-none sm:text-lg md:text-xl"
          >
            Locataire
          </TabsTrigger>
          <TabsTrigger
            value="owner"
            className="text-md data-[state=active]:border-b-pinkDK data-[state=active]:text-pinkDK w-full rounded-none rounded-tr-lg border-b-2 border-b-[#F6F6F7] bg-[#F6F6F7] py-4 font-semibold text-[#C2C2C2] data-[state=active]:shadow-none sm:text-lg md:text-xl"
          >
            Propriétaire
          </TabsTrigger>
        </TabsList>
        <TabsContent value="tenant" className="mt-0 space-y-5 p-5 sm:p-10">
          <div className="relative">
            <MapPinIcon className="text-darkBlueDK absolute left-2 top-1/2 z-30 w-7 -translate-y-1/2" />
            <GeoSearch
              onLookupResult={handleLookupResult}
              className="h-12 sm:w-full"
              inputClassname="h-12 text-md pl-10 border-[1px] border-borderGreyDK"
              placeholder="Dans quelle ville souhaitez vous vivre?"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
            <Input
              placeholder="Budget max"
              type="number"
              className="text-md focus:border-pinkDK focus-visible:ring-pinkDK/20 border-borderGreyDK h-12 rounded-full border-[1px] text-center focus-visible:ring-offset-0"
            />
            <Input
              placeholder="Surface m2 min"
              type="number"
              className="text-md focus:border-pinkDK focus-visible:ring-pinkDK/20 border-borderGreyDK hidden h-12 rounded-full border-[1px] text-center focus-visible:ring-offset-0 sm:block"
            />
            <Button
              className={classNames(
                'text-md bg-pinkDK hover:bg-pinkDK hidden h-12 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-center text-sm font-semibold text-white hover:text-white md:flex',
              )}
            >
              <Image
                src={MagnifyingGlass}
                alt="Magnifying glass icon"
                className="h-5 w-5 "
              />
              Trouver un logement
            </Button>
          </div>

          <Button
            className={classNames(
              'text-md bg-pinkDK hover:bg-pinkDK h-12 w-full whitespace-nowrap rounded-full px-4 py-2 text-center text-sm font-semibold text-white hover:text-white md:hidden',
            )}
          >
            <Image
              src={MagnifyingGlass}
              alt="Magnifying glass icon"
              className="mr-3 h-5 w-5"
            />
            Trouver un logement
          </Button>
        </TabsContent>
        <TabsContent value="owner" className="mt-0 space-y-5 p-5 sm:p-10">
          <div className="flex flex-col items-center gap-4 text-center">
            <h3 className="text-md md:text-lg">
              Mettez votre logement sur Dreamkeys et on s'occupe de vous trouver{' '}
              <br /> des locataires.{' '}
              <span className="text-pinkDK">
                Gagnez de l'argent en toute simplicité.
              </span>
            </h3>

            <StyledLink
              href="/gestion-locative"
              name="Estimer mon loyer"
              className="sm:text-md bg-pinkDK w-full rounded-[10px] px-4 py-3 text-center font-semibold text-white sm:w-1/2 md:text-lg lg:text-xl"
            />
          </div>
        </TabsContent>
      </Tabs>
    </Card>
  );
}
