"use client";

import Image from "next/image";

import { Card } from "@/components/UI/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/UI/shadcn-tabs";
import { StyledLink } from "@/components/UI/styled-link";
import { useAppartmentsMapStore } from "@/stores/AppartementsMapStore";
import { Lookup } from "@/types/lib/HERE/lookup";
import { GeoSearch } from "@/components/UI/geo-search";
import { Input } from "@/components/UI/input";
import { classNames } from "@/lib/classNames";
import { Button } from "@/components/UI/button";

import MagnifyingGlass from "@/public/icons/magnifying-glass.png";
import { MapPinIcon } from "@heroicons/react/24/solid";

export function HeroCard() {
  const [setLookupPosition] = useAppartmentsMapStore((state) => [state.setLookupPosition]);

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
            className="rounded-none rounded-tl-lg w-full border-b-2 border-b-[#F6F6F7] py-4 bg-[#F6F6F7] data-[state=active]:text-pinkDK data-[state=active]:border-b-pinkDK data-[state=active]:shadow-none text-md sm:text-lg md:text-xl font-semibold text-[#C2C2C2]"
          >
            Locataire
          </TabsTrigger>
          <TabsTrigger
            value="owner"
            className="rounded-none rounded-tr-lg w-full border-b-2 border-b-[#F6F6F7] py-4 bg-[#F6F6F7] data-[state=active]:text-pinkDK data-[state=active]:border-b-pinkDK data-[state=active]:shadow-none text-md sm:text-lg md:text-xl font-semibold text-[#C2C2C2]"
          >
            Propriétaire
          </TabsTrigger>
        </TabsList>
        <TabsContent value="tenant" className="mt-0 p-5 sm:p-10 space-y-5">
          <div className="relative">
            <MapPinIcon className="text-darkBlueDK w-7 absolute z-30 top-1/2 -translate-y-1/2 left-2" />
            <GeoSearch
              onLookupResult={handleLookupResult}
              className="h-12 sm:w-full"
              inputClassname="h-12 text-md pl-10"
              placeholder="Dans quelle ville souhaitez vous vivre?"
            />
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            <Input
              placeholder="Budget max"
              type="number"
              className="h-12 rounded-full border-[2px] border-[#172D45] focus-visible:ring-offset-0 focus-visible:ring-pinkDK/20 focus:border-pinkDK text-center text-md"
            />
            <Input
              placeholder="Surface m2 min"
              type="number"
              className="hidden sm:block h-12 rounded-full border-[2px] border-[#172D45] focus-visible:ring-offset-0 focus-visible:ring-pinkDK/20 focus:border-pinkDK text-center text-md"
            />
            <Button
              className={classNames(
                "hidden md:flex h-12 bg-pinkDK text-white font-semibold hover:bg-pinkDK hover:text-white rounded-full px-4 py-2 text-sm whitespace-nowrap text-center text-md items-center gap-2"
              )}
            >
              <Image src={MagnifyingGlass} alt="Magnifying glass icon" className="w-5 h-5 " />
              Trouver un logement
            </Button>
          </div>

          <Button
            className={classNames(
              "md:hidden w-full h-12 bg-pinkDK text-white font-semibold hover:bg-pinkDK hover:text-white rounded-full px-4 py-2 text-sm whitespace-nowrap text-center text-md"
            )}
          >
            <Image src={MagnifyingGlass} alt="Magnifying glass icon" className="w-5 h-5 mr-3" />
            Trouver un logement
          </Button>
        </TabsContent>
        <TabsContent value="owner" className="mt-0 p-5 sm:p-10 space-y-5">
          <div className="flex flex-col items-center gap-4 text-center">
            <h3 className="text-md md:text-lg">
              Mettez votre logement sur Dreamkeys et on s'occupe de vous trouver <br /> des locataires.{" "}
              <span className="text-pinkDK">Gagnez de l'argent en toute simplicité.</span>
            </h3>

            <StyledLink
              href="/gestion-locative"
              name="Estimer mon loyer"
              className="bg-pinkDK text-white px-4 rounded-[10px] w-full sm:w-1/2 text-center sm:text-md md:text-lg lg:text-xl py-3 font-semibold"
            />
          </div>
        </TabsContent>
      </Tabs>
    </Card>
  );
}
