"use client";

import Image from "next/image";

import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { StyledLink } from "@/components/ui/custom/styled-link";
import { useAppartmentsMapStore } from "@/stores/AppartementsMapStore";
import { Lookup } from "@/types/lib/HERE/lookup";
import { GeoSearch } from "@/components/ui/custom/geo-search/geo-search";
import { Input } from "@/components/ui/input";
import { classNames } from "@/lib/classNames";
import { Button } from "@/components/ui/button";

import MagnifyingGlass from "@/public/icons/magnifying-glass.png";
import { MapPinIcon } from "@heroicons/react/24/solid";
import useQueryParams from "@/hooks/useQueryParams";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getAutoCompleteSuggestions, getLookupDetails } from "@/services/client/geo-encoder-service";

export function HomeHeroCard() {
  const { queryParamsObject, queryParamsString, updateQueryParams } = useQueryParams();
  const { filters, setLookupResult, setLookupPosition, setFilters } = useAppartmentsMapStore();

  useEffect(() => {
    async function initAppartmentsMapStoreFromQueryParams() {
      const rentMax = queryParamsObject["rentMax"];
      const surfaceMin = queryParamsObject["surfaceMin"];

      setFilters({
        ...filters,
        rent: {
          min: 0,
          max: Number(rentMax) || null,
        },
        surface: {
          min: Number(surfaceMin) || null,
          max: null,
        },
      });
    }
    initAppartmentsMapStoreFromQueryParams();
  }, [queryParamsObject]);

  function handleLookupResult(lookupResult: Lookup) {
    if (!lookupResult?.position) return;

    const { lat, lng } = lookupResult.position;

    setLookupResult(lookupResult);
    setLookupPosition({ lat, lng });
    updateQueryParams({ locationQuery: lookupResult.title });
  }

  function handleBudgetChange(value: number) {
    setFilters({
      ...filters,
      rent: {
        min: 0,
        max: value,
      },
    });
    updateQueryParams({ rentMax: String(value) });
  }

  function handleSurfaceChange(value: number) {
    setFilters({
      ...filters,
      surface: {
        min: value,
        max: null,
      },
    });
    updateQueryParams({ surfaceMin: String(value) });
  }

  return (
    <Card className="w-full lg:w-[800px]">
      <Tabs defaultValue="tenant" className="w-full">
        <TabsList className="h-full w-full bg-white p-0">
          <TabsTrigger
            className="text-md w-full rounded-none rounded-tl-lg border-b-2 border-b-[#F6F6F7] bg-[#F6F6F7] py-4 font-semibold text-[#C2C2C2] data-[state=active]:border-b-pinkDK data-[state=active]:text-pinkDK data-[state=active]:shadow-none sm:text-lg md:text-xl"
            value="tenant"
          >
            Locataire
          </TabsTrigger>
          <TabsTrigger
            className="text-md w-full rounded-none rounded-tr-lg border-b-2 border-b-[#F6F6F7] bg-[#F6F6F7] py-4 font-semibold text-[#C2C2C2] data-[state=active]:border-b-pinkDK data-[state=active]:text-pinkDK data-[state=active]:shadow-none sm:text-lg md:text-xl"
            value="owner"
          >
            Propriétaire
          </TabsTrigger>
        </TabsList>
        <TabsContent value="tenant" className="mt-0 space-y-5 p-5 sm:p-10">
          <div className="relative">
            <MapPinIcon className="absolute left-2 top-1/2 z-30 w-7 -translate-y-1/2 text-darkBlueDK" />
            <GeoSearch
              defaultValue={queryParamsObject["locationQuery"]}
              className="h-12 sm:w-full"
              inputClassName="h-12 text-md pl-10 border-[1px] border-borderGreyDK"
              placeholder="Dans quelle ville souhaitez vous vivre?"
              onLookupResult={handleLookupResult}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3">
            <Input
              className="text-md h-12 rounded-full border-[1px] border-borderGreyDK text-center focus:border-pinkDK focus-visible:ring-pinkDK/20 focus-visible:ring-offset-0"
              placeholder="Budget max"
              type="number"
              min={0}
              defaultValue={queryParamsObject["rentMax"]}
              onChange={(e) => handleBudgetChange(Number(e.target.value))}
            />
            <Input
              className="text-md hidden h-12 rounded-full border-[1px] border-borderGreyDK text-center focus:border-pinkDK focus-visible:ring-pinkDK/20 focus-visible:ring-offset-0 sm:block"
              placeholder="Surface m2 min"
              type="number"
              min={0}
              defaultValue={queryParamsObject["surfaceMin"]}
              onChange={(e) => handleSurfaceChange(Number(e.target.value))}
            />

            <Link href={"/appartements?" + queryParamsString}>
              <Button
                className={classNames(
                  "text-md hidden h-12 w-full items-center gap-2 whitespace-nowrap rounded-full bg-pinkDK px-4 py-2 text-center text-sm font-semibold text-white hover:bg-pinkDK hover:text-white md:flex",
                )}
              >
                <Image src={MagnifyingGlass} alt="Magnifying glass icon" className="h-5 w-5 " />
                Trouver un logement
              </Button>
            </Link>
          </div>

          <Link href={"/appartements?" + queryParamsString}>
            <Button
              className={classNames(
                "text-md h-12 w-full whitespace-nowrap rounded-full bg-pinkDK px-4 py-2 text-center text-sm font-semibold text-white hover:bg-pinkDK hover:text-white md:hidden",
              )}
            >
              <Image src={MagnifyingGlass} alt="Magnifying glass icon" className="mr-3 h-5 w-5" />
              Trouver un logement
            </Button>
          </Link>
        </TabsContent>
        <TabsContent value="owner" className="mt-0 space-y-5 p-5 sm:p-10">
          <div className="flex flex-col items-center gap-4 text-center">
            <h3 className="text-md md:text-lg">
              Mettez votre logement sur Dreamkeys et on s'occupe de vous trouver <br /> des locataires.{" "}
              <span className="text-pinkDK">Gagnez de l'argent en toute simplicité.</span>
            </h3>

            <StyledLink
              className="sm:text-md w-full rounded-[10px] bg-pinkDK px-4 py-3 text-center font-semibold text-white sm:w-1/2 md:text-lg lg:text-xl"
              href="/gestion-locative"
              name="Estimer mon loyer"
            />
          </div>
        </TabsContent>
      </Tabs>
    </Card>
  );
}
