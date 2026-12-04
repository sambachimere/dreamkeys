"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Search } from "lucide-react";

import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAppartmentsMapStore } from "@/stores/appartements-map-store";
import { Lookup } from "@/types/lib/HERE/lookup";
import { GeoSearch } from "@/components/ui/custom/geo-search/geo-search";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import useQueryParams from "@/hooks/useQueryParams";

export function HomeHeroCard() {
  const { queryParamsObject, queryParamsString, updateQueryParams } = useQueryParams();
  const { filters, setLookupResult, setLookupPosition, setFilters } = useAppartmentsMapStore();

  useEffect(() => {
    const rentMax = queryParamsObject["rentMax"];
    const surfaceMin = queryParamsObject["surfaceMin"];

    setFilters({
      ...filters,
      rent: {
        min: rentMax ? 0 : null,
        max: Number(rentMax) || null,
      },
      surface: {
        min: Number(surfaceMin) || null,
        max: null,
      },
    });
  }, [queryParamsObject]);

  function handleLookupResult(lookupResult: Lookup) {
    if (!lookupResult?.position) return;

    const { lat, lng } = lookupResult.position;

    setLookupResult(lookupResult);
    setLookupPosition({ lat, lng });
    updateQueryParams({ locationQuery: lookupResult.title });
  }

  function handleBudgetChange(raw: string) {
    const value = Number(raw);
    if (!raw || Number.isNaN(value) || value <= 0) {
      setFilters({ ...filters, rent: { min: null, max: null } });
      updateQueryParams({ rentMax: null });
      return;
    }
    setFilters({ ...filters, rent: { min: 0, max: value } });
    updateQueryParams({ rentMax: String(value) });
  }

  function handleSurfaceChange(raw: string) {
    const value = Number(raw);
    if (!raw || Number.isNaN(value) || value <= 0) {
      setFilters({ ...filters, surface: { min: null, max: null } });
      updateQueryParams({ surfaceMin: null });
      return;
    }
    setFilters({ ...filters, surface: { min: value, max: null } });
    updateQueryParams({ surfaceMin: String(value) });
  }

  const searchHref = queryParamsString ? `/appartements?${queryParamsString}` : "/appartements";

  return (
    <Card className="mx-auto w-full max-w-[820px] rounded-2xl border border-white/20 bg-white shadow-elevated">
      <Tabs defaultValue="tenant" className="w-full">
        <TabsList className="grid h-auto w-full grid-cols-2 rounded-b-none rounded-t-2xl border-b border-slate-200/80 bg-slate-50/90 p-1.5">
          <TabsTrigger
            value="tenant"
            className="rounded-xl py-2.5 text-sm font-semibold text-slate-600 transition-colors data-[state=active]:bg-white data-[state=active]:text-darkBlueDK data-[state=active]:shadow-sm sm:text-base"
          >
            Je cherche un logement
          </TabsTrigger>
          <TabsTrigger
            value="owner"
            className="rounded-xl py-2.5 text-sm font-semibold text-slate-600 transition-colors data-[state=active]:bg-white data-[state=active]:text-darkBlueDK data-[state=active]:shadow-sm sm:text-base"
          >
            Je suis propriétaire
          </TabsTrigger>
        </TabsList>

        <TabsContent value="tenant" className="mt-0 space-y-4 p-5 sm:p-6">
          <div className="space-y-1.5">
            <Label htmlFor="hero-location" className="sr-only">
              Ville ou quartier souhaité
            </Label>
            <div className="relative">
              <MapPin
                className="pointer-events-none absolute left-3.5 top-1/2 z-30 h-4 w-4 -translate-y-1/2 text-pinkDK"
                aria-hidden="true"
              />
              <GeoSearch
                id="hero-location"
                defaultValue={queryParamsObject["locationQuery"]}
                className="h-12 w-full"
                inputClassName="h-12 rounded-xl border-slate-200 bg-slate-50/60 pl-10 text-base md:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white"
                placeholder="Indiquez une ville ou un quartier (ex : Paris, Lyon, Bordeaux…)"
                onLookupResult={handleLookupResult}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <Label htmlFor="hero-budget" className="sr-only">
                Budget maximum par mois
              </Label>
              <Input
                id="hero-budget"
                className="tabular-nums h-11 rounded-xl border-slate-200 bg-slate-50/60 px-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:bg-white md:text-sm"
                placeholder="Budget max (€/mois)…"
                type="number"
                inputMode="numeric"
                min={0}
                defaultValue={queryParamsObject["rentMax"]}
                onChange={(e) => handleBudgetChange(e.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="hero-surface" className="sr-only">
                Surface minimum en m²
              </Label>
              <Input
                id="hero-surface"
                className="tabular-nums h-11 rounded-xl border-slate-200 bg-slate-50/60 px-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:bg-white md:text-sm"
                placeholder="Surface min (m²)…"
                type="number"
                inputMode="numeric"
                min={0}
                defaultValue={queryParamsObject["surfaceMin"]}
                onChange={(e) => handleSurfaceChange(e.target.value)}
              />
            </div>

            <Button
              asChild
              className="h-11 w-full rounded-xl bg-pinkDK px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-pinkDK/90"
            >
              <Link href={searchHref} className="inline-flex items-center justify-center gap-2">
                <Search className="h-4 w-4" aria-hidden="true" />
                <span>Trouver un logement</span>
              </Link>
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="owner" className="mt-0 p-5 sm:p-7">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="space-y-1.5">
              <h2 className="text-lg font-bold tracking-tight text-darkBlueDK sm:text-xl">
                Confiez votre bien à DreamKeys et louez en moins de 15&nbsp;jours.
              </h2>
              <p className="mx-auto max-w-xl text-sm text-slate-600">
                Estimation gratuite, sélection rigoureuse des dossiers, bail électronique et gestion locative complète
                dès 3,9&nbsp;% TTC.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Button
                asChild
                className="h-11 rounded-xl bg-pinkDK px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-pinkDK/90"
              >
                <Link href="/gestion-locative" className="inline-flex items-center gap-2">
                  <span>Estimer mon loyer</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-xl border-slate-200 px-5 text-sm font-semibold text-darkBlueDK hover:bg-slate-50"
              >
                <Link href="/sign-in">Accéder à mon espace</Link>
              </Button>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </Card>
  );
}
