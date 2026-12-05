"use client";

import { useEffect, useState } from "react";
import { Minus, Plus } from "lucide-react";

import { GeoSearch } from "@/components/ui/custom/geo-search/geo-search";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/components/ui/use-toast";
import { AdminPropertyPhotos } from "@/components/views/properties/admin/admin-property-photos";
import { AdminPropertyVirtualVisit } from "@/components/views/properties/admin/admin-property-virtual-visit";
import { AdminPropertyPlans } from "@/components/views/properties/admin/admin-property-plans";
import { AdminPropertyVideo } from "@/components/views/properties/admin/admin-property-videos";

import { PropertyGeneralFeatures } from "@/types/database/Properties/PropertyGeneralFeatures";
import { PropertyChargesDetails } from "@/types/database/Properties/PropertyChargesDetails";
import { PropertyFurnitureAndEquipment } from "@/types/database/Properties/PropertyFurnitureAndEquipment";
import { PropertyEnergyExpenses } from "@/types/database/Properties/PropertyEnergyExpenses";
import { PropertyMeasures } from "@/types/database/Properties/PropertyMeasures";
import { PropertyNearbyTransports, PropertyTransportTypes } from "@/types/database/Properties/PropertyNearbyTransports";
import { PropertyStates } from "@/types/database/owner-onboarding/property-states";
import { Lookup } from "@/types/lib/HERE/lookup";

import { cn, generatePropertySlug } from "@/lib/utils";
import { trimPropertiesRelations } from "@/lib/properties/properties-utils";

import { PropertiesWithAllRelations } from "@/services/client/properties-service";

import { usePropertiesStore } from "@/stores/properties/properties-store";

export function AdminPropertyWebpage({ property }: { property: PropertiesWithAllRelations }) {
  const { toast } = useToast();
  const [selectedProperty, setSelectedProperty] = usePropertiesStore((state) => [
    state.selectedProperty,
    state.setSelectedProperty,
  ]);
  const [propertyData, setPropertyData] = useState(property);
  const [saving, setSaving] = useState(false);
  const [generalFeatures, setGeneralFeatures] = useState<PropertyGeneralFeatures>(
    property.general_features as PropertyGeneralFeatures,
  );
  const [chargesDetails, setChargesDetails] = useState<PropertyChargesDetails>(
    property.charges_details as PropertyChargesDetails,
  );
  const [furnitureAndEquipment, setFurnitureAndEquipment] = useState<PropertyFurnitureAndEquipment>(
    property.furniture_and_equipment as PropertyFurnitureAndEquipment,
  );
  const [energyExpenses, setEnergyExpenses] = useState<PropertyEnergyExpenses>(
    property.energy_expenses as PropertyEnergyExpenses,
  );
  const [measures, setMeasures] = useState<PropertyMeasures>(property.measures as PropertyMeasures);
  const [metro, setMetro] = useState<PropertyNearbyTransports>({} as PropertyNearbyTransports);
  const [bus, setBus] = useState<PropertyNearbyTransports>({} as PropertyNearbyTransports);
  const [train, setTrain] = useState<PropertyNearbyTransports>({} as PropertyNearbyTransports);
  const [nearbyTransports, setNearbyTransports] = useState<PropertyNearbyTransports[]>(
    property.nearby_transports as PropertyNearbyTransports[],
  );

  useEffect(() => {
    if (!property) return;
    setSelectedProperty(property);
  }, [property]);

  async function updatePropertyData(overrides = {}) {
    setSaving(true);
    try {
      const _webpage_slug =
        propertyData.webpage_slug === null || propertyData.webpage_slug.trim() === ""
          ? generatePropertySlug(propertyData.address, propertyData.furnished)
          : propertyData.webpage_slug;

      const updatedData = {
        ...trimPropertiesRelations(propertyData),
        general_features: generalFeatures,
        charges_details: chargesDetails,
        furniture_and_equipment: furnitureAndEquipment,
        energy_expenses: energyExpenses,
        measures: measures,
        nearby_transports: nearbyTransports,
        webpage_slug: _webpage_slug,
        ...overrides,
      };

      const response = await fetch("/api/admin/update-property", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ property: updatedData }),
      });

      if (!response.ok) {
        throw new Error("Failed to update property");
      }

      const { updatedProperty } = await response.json();
      setPropertyData(updatedProperty);
      toast({ title: "Annonce mise à jour avec succès." });
    } catch (error) {
      console.error("Error updating property:", error);
      toast({
        title: "Erreur lors de la mise à jour de l'annonce.",
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  }

  async function publishProperty() {
    await updatePropertyData({ published: !propertyData.published });
  }

  async function updateProperty() {
    await updatePropertyData();
  }

  function handleLookupResult(lookupResult: Lookup) {
    if (!lookupResult?.position) return;

    setPropertyData((curr) => ({
      ...curr,
      address: lookupResult.address.label,
      geo_coords: { ...lookupResult.position },
    }));
  }

  if (!selectedProperty) {
    return <p className="text-sm text-slate-500">Chargement…</p>;
  }

  const roomChoices = [
    { value: "1", label: "Studio" },
    { value: "2", label: "2 pièces" },
    { value: "3", label: "3 pièces" },
    { value: "4", label: "4 pièces" },
    { value: "5+", label: "5+ pièces" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <div className="min-w-0 flex-1 space-y-6">
          <section className="space-y-5 rounded-xl border border-slate-200/80 bg-white p-6 shadow-surface">
            <h2 className="text-base font-semibold text-darkBlueDK">Informations générales</h2>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="webpage-title" className="text-xs font-medium text-slate-600">
                    Titre de l&apos;annonce
                  </label>
                  <input
                    id="webpage-title"
                    type="text"
                    name="webpage_title"
                    value={propertyData?.webpage_title || ""}
                    onChange={(e) => {
                      setPropertyData((curr) => ({ ...curr, webpage_title: e.target.value }));
                    }}
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-base text-darkBlueDK focus:border-darkBlueDK focus:outline-none focus:ring-1 focus:ring-darkBlueDK md:text-sm"
                  />
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <p className="text-xs font-medium text-slate-500">Slug (URL de l&apos;annonce)</p>
                  <p className="font-mono text-xs text-slate-600">/appartements/{propertyData?.webpage_slug || "—"}</p>
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="webpage-description" className="text-xs font-medium text-slate-600">
                    Description
                  </label>
                  <textarea
                    id="webpage-description"
                    name="webpage_description"
                    value={propertyData?.webpage_description || ""}
                    onChange={(e) => {
                      setPropertyData((curr) => ({ ...curr, webpage_description: e.target.value }));
                    }}
                    className="w-full rounded-lg border border-slate-200 bg-white p-3 text-base text-darkBlueDK focus:border-darkBlueDK focus:outline-none focus:ring-1 focus:ring-darkBlueDK md:text-sm"
                    rows={5}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-slate-600">Typologie</p>
                  <div className="flex flex-wrap gap-1 rounded-lg bg-slate-100 p-1">
                    {roomChoices.map((choice) => {
                      const active = propertyData?.number_of_rooms === choice.value;
                      return (
                        <button
                          key={choice.value}
                          type="button"
                          onClick={() => setPropertyData((curr) => ({ ...curr, number_of_rooms: choice.value }))}
                          className={cn(
                            "rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors",
                            active ? "bg-white text-darkBlueDK shadow-sm" : "text-slate-600 hover:text-darkBlueDK",
                          )}
                        >
                          {choice.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-slate-600">Ameublement</p>
                  <div className="flex w-fit gap-1 rounded-lg bg-slate-100 p-1">
                    <button
                      type="button"
                      onClick={() => setPropertyData({ ...propertyData, furnished: PropertyStates.FURNISHED })}
                      className={cn(
                        "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                        propertyData.furnished === PropertyStates.FURNISHED
                          ? "bg-white text-darkBlueDK shadow-sm"
                          : "text-slate-600 hover:text-darkBlueDK",
                      )}
                    >
                      Meublé
                    </button>
                    <button
                      type="button"
                      onClick={() => setPropertyData({ ...propertyData, furnished: PropertyStates.NOT_FURNISHED })}
                      className={cn(
                        "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                        propertyData.furnished === PropertyStates.NOT_FURNISHED
                          ? "bg-white text-darkBlueDK shadow-sm"
                          : "text-slate-600 hover:text-darkBlueDK",
                      )}
                    >
                      Non meublé
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-600">Adresse</label>
                  <GeoSearch onLookupResult={handleLookupResult} propertyAddres={propertyData?.address} />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="webpage-surface" className="text-xs font-medium text-slate-600">
                    Surface habitable (m²)
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Diminuer la surface"
                      onClick={() =>
                        setPropertyData((curr) => ({ ...curr, surface: Math.max(0, Number(curr.surface) - 1) }))
                      }
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <div className="relative flex w-28 items-center">
                      <input
                        id="webpage-surface"
                        className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 pr-9 text-sm font-medium tabular-nums text-darkBlueDK focus:border-darkBlueDK focus:outline-none"
                        min="0"
                        type="number"
                        name="surface"
                        value={propertyData?.surface || ""}
                        onChange={(e) => {
                          setPropertyData((curr) => ({ ...curr, surface: Number(e.target.value) }));
                        }}
                      />
                      <span className="pointer-events-none absolute right-3 text-xs text-slate-500">m²</span>
                    </div>
                    <button
                      type="button"
                      aria-label="Augmenter la surface"
                      onClick={() => setPropertyData((curr) => ({ ...curr, surface: Number(curr.surface) + 1 }))}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="webpage-rent" className="text-xs font-medium text-slate-600">
                    Loyer hors charges (€)
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Diminuer le loyer"
                      onClick={() =>
                        setPropertyData((curr) => ({ ...curr, rent: Math.max(0, Number(curr.rent) - 10) }))
                      }
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <div className="relative flex w-28 items-center">
                      <input
                        id="webpage-rent"
                        className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 pr-8 text-sm font-medium tabular-nums text-darkBlueDK focus:border-darkBlueDK focus:outline-none"
                        min="0"
                        type="number"
                        name="rent"
                        value={propertyData?.rent || ""}
                        onChange={(e) => {
                          setPropertyData((curr) => ({ ...curr, rent: Number(e.target.value) }));
                        }}
                      />
                      <span className="pointer-events-none absolute right-3 text-xs text-slate-500">€</span>
                    </div>
                    <button
                      type="button"
                      aria-label="Augmenter le loyer"
                      onClick={() => setPropertyData((curr) => ({ ...curr, rent: Number(curr.rent) + 10 }))}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="webpage-charges" className="text-xs font-medium text-slate-600">
                    Montant des charges (€)
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Diminuer les charges"
                      onClick={() =>
                        setPropertyData((curr) => ({ ...curr, charges: Math.max(0, Number(curr.charges) - 5) }))
                      }
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <div className="relative flex w-28 items-center">
                      <input
                        id="webpage-charges"
                        className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 pr-8 text-sm font-medium tabular-nums text-darkBlueDK focus:border-darkBlueDK focus:outline-none"
                        min="0"
                        type="number"
                        name="charges"
                        value={propertyData?.charges || ""}
                        onChange={(e) => {
                          setPropertyData((curr) => ({ ...curr, charges: Number(e.target.value) }));
                        }}
                      />
                      <span className="pointer-events-none absolute right-3 text-xs text-slate-500">€</span>
                    </div>
                    <button
                      type="button"
                      aria-label="Augmenter les charges"
                      onClick={() => setPropertyData((curr) => ({ ...curr, charges: Number(curr.charges) + 5 }))}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="webpage-availability" className="text-xs font-medium text-slate-600">
                    Disponibilité
                  </label>
                  <input
                    id="webpage-availability"
                    type="text"
                    name="availability"
                    value={propertyData?.availability || ""}
                    onChange={(e) => {
                      setPropertyData((curr) => ({ ...curr, availability: e.target.value }));
                    }}
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-base text-darkBlueDK focus:border-darkBlueDK focus:outline-none focus:ring-1 focus:ring-darkBlueDK md:text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <p className="text-xs font-medium text-slate-600">Référence</p>
                  <p className="flex h-10 items-center font-mono text-sm font-medium text-darkBlueDK">
                    DK{propertyData?.reference}
                  </p>
                </div>
              </div>
            </form>
          </section>

          <section className="space-y-6">
            <AdminPropertyPhotos />
            <AdminPropertyVirtualVisit />
            <AdminPropertyVideo />
            <AdminPropertyPlans />
          </section>

          <section className="space-y-5 rounded-xl border border-slate-200/80 bg-white p-6 shadow-surface">
            <h2 className="text-base font-semibold text-darkBlueDK">Caractéristiques du bien</h2>
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Générales</p>
              <Table>
                <TableBody className="border">
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                      <p>Parking</p>

                      <Switch
                        checked={generalFeatures?.parking}
                        onCheckedChange={() => setGeneralFeatures((curr) => ({ ...curr, parking: !curr.parking }))}
                      />
                    </TableCell>
                    <TableCell className="flex w-full items-center justify-between font-medium">
                      <p>Colocation acceptée</p>
                      <Switch
                        checked={generalFeatures?.roommate_accepted}
                        onCheckedChange={() =>
                          setGeneralFeatures((curr) => ({ ...curr, roommate_accepted: !curr.roommate_accepted }))
                        }
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                      <p>Box / garage</p>
                      <Switch
                        checked={generalFeatures?.garage}
                        onCheckedChange={() => setGeneralFeatures((curr) => ({ ...curr, garage: !curr.garage }))}
                      />
                    </TableCell>
                    <TableCell className="flex w-full items-center justify-between font-medium">
                      <p>Étage</p>
                      <input
                        className="w-[100px] rounded-full border-grayDK px-5 text-center"
                        type="text"
                        name="floor"
                        placeholder="5 / 6"
                        value={generalFeatures?.floor || ""}
                        onChange={(e) => setGeneralFeatures((curr) => ({ ...curr, floor: e.target.value }))}
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                      <p>Cave</p>
                      <Switch
                        checked={generalFeatures?.cellar}
                        onCheckedChange={() => setGeneralFeatures((curr) => ({ ...curr, cellar: !curr.cellar }))}
                      />
                    </TableCell>
                    <TableCell className="flex w-full items-center justify-between font-medium">
                      <p>Gardiennage</p>
                      <Switch
                        checked={generalFeatures?.security}
                        onCheckedChange={() => setGeneralFeatures((curr) => ({ ...curr, security: !curr.security }))}
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                      <p>Honoraires de location</p>
                      <div className="relative flex w-[100px] items-center font-bold">
                        <input
                          className="w-full rounded-full border-grayDK px-5"
                          min="0"
                          type="number"
                          name="rental_fees"
                          value={generalFeatures?.rental_fees || 0}
                          onChange={(e) =>
                            setGeneralFeatures((curr) => ({ ...curr, rental_fees: Number(e.target.value) }))
                          }
                        />
                        <p className="absolute left-[70px]">€</p>
                      </div>
                    </TableCell>
                    <TableCell className="flex w-full items-center justify-between font-medium">
                      <p>Ascenseur</p>
                      <Switch
                        checked={generalFeatures?.elevator}
                        onCheckedChange={() => setGeneralFeatures((curr) => ({ ...curr, elevator: !curr.elevator }))}
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                      <p>Durée du bail</p>
                      <div className="relative flex w-[100px] items-center font-bold">
                        <input
                          className="w-full rounded-full border-grayDK px-5"
                          min="0"
                          type="number"
                          name="lease_term"
                          value={generalFeatures?.lease_term || 0}
                          onChange={(e) =>
                            setGeneralFeatures((curr) => ({ ...curr, lease_term: Number(e.target.value) }))
                          }
                        />
                        <p className="absolute left-[45px]">mois</p>
                      </div>
                    </TableCell>
                    <TableCell className="flex w-full items-center justify-between font-medium">
                      <p>Dépôt de garantie</p>
                      <div className="relative flex w-[100px] items-center font-bold">
                        <input
                          className="w-full rounded-full border-grayDK px-5"
                          min="0"
                          type="number"
                          name="security_deposit"
                          value={generalFeatures?.security_deposit || 0}
                          onChange={(e) =>
                            setGeneralFeatures((curr) => ({ ...curr, security_deposit: Number(e.target.value) }))
                          }
                        />
                        <p className="absolute left-[70px]">€</p>
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between font-medium sm:border-r">
                      <p>Accessible PMR</p>
                      <Switch
                        checked={generalFeatures?.PMR_accessible}
                        onCheckedChange={() =>
                          setGeneralFeatures((curr) => ({ ...curr, PMR_accessible: !curr.PMR_accessible }))
                        }
                      />
                    </TableCell>
                    <TableCell className="flex w-full items-center justify-between font-medium sm:border-r">
                      <p>Vue sur la mer</p>
                      <Switch
                        checked={generalFeatures?.sea_view}
                        onCheckedChange={() => setGeneralFeatures((curr) => ({ ...curr, sea_view: !curr.sea_view }))}
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between font-medium sm:border-r">
                      <p>Climatisation</p>
                      <Switch
                        checked={generalFeatures?.air_conditioner}
                        onCheckedChange={() =>
                          setGeneralFeatures((curr) => ({ ...curr, air_conditioner: !curr.air_conditioner }))
                        }
                      />
                    </TableCell>
                    <TableCell className="flex w-full items-center justify-between font-medium sm:border-r">
                      <p>Chauffe-eau</p>
                      <Switch
                        checked={generalFeatures?.water_heating}
                        onCheckedChange={() =>
                          setGeneralFeatures((curr) => ({ ...curr, water_heating: !curr.water_heating }))
                        }
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between font-medium sm:border-r">
                      <p>Balcon privé</p>
                      <Switch
                        checked={generalFeatures?.balcony}
                        onCheckedChange={() => setGeneralFeatures((curr) => ({ ...curr, balcony: !curr.balcony }))}
                      />
                    </TableCell>
                    <TableCell className="flex w-full items-center justify-between font-medium sm:border-r">
                      <p>Lit pour bébé</p>
                      <Switch
                        checked={generalFeatures?.baby_bed}
                        onCheckedChange={() => setGeneralFeatures((curr) => ({ ...curr, baby_bed: !curr.baby_bed }))}
                      />
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            <div className="space-y-3">
              <p className="text-lg leading-none">Détail des charges</p>
              <Table>
                <TableBody className="border">
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between font-medium">
                      <p>Type de charges</p>
                      <input
                        className="w-fit rounded-full border-grayDK px-5 text-center"
                        type="text"
                        name="charges_types"
                        placeholder="Provision"
                        value={chargesDetails?.charges_types || ""}
                        onChange={(e) => setChargesDetails((curr) => ({ ...curr, charges_types: e.target.value }))}
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                      <p>Ordures</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.garbage ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.garbage}
                          onCheckedChange={() => setChargesDetails((curr) => ({ ...curr, garbage: !curr.garbage }))}
                        />
                      </div>
                    </TableCell>
                    <TableCell className="flex w-full items-center justify-between font-medium">
                      <p>Entretien parties communes</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.maintenance_of_common_areas ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.maintenance_of_common_areas}
                          onCheckedChange={() =>
                            setChargesDetails((curr) => ({
                              ...curr,
                              maintenance_of_common_areas: !curr.maintenance_of_common_areas,
                            }))
                          }
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                      <p>Gardien</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.janitor ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.janitor}
                          onCheckedChange={() => setChargesDetails((curr) => ({ ...curr, janitor: !curr.janitor }))}
                        />
                      </div>
                    </TableCell>
                    <TableCell className="flex w-full items-center justify-between font-medium">
                      <p>Ascenseur</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.elevator ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.elevator}
                          onCheckedChange={() =>
                            setChargesDetails((curr) => ({
                              ...curr,
                              elevator: !curr.elevator,
                            }))
                          }
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                      <p>Chauffage</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.heating ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.heating}
                          onCheckedChange={() => setChargesDetails((curr) => ({ ...curr, heating: !curr.heating }))}
                        />
                      </div>
                    </TableCell>
                    <TableCell className="flex w-full items-center justify-between font-medium">
                      <p>Eau courante</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.running_water ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.running_water}
                          onCheckedChange={() =>
                            setChargesDetails((curr) => ({
                              ...curr,
                              running_water: !curr.running_water,
                            }))
                          }
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                      <p>Ménage</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.household ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.household}
                          onCheckedChange={() => setChargesDetails((curr) => ({ ...curr, household: !curr.household }))}
                        />
                      </div>
                    </TableCell>
                    <TableCell className="flex w-full items-center justify-between font-medium">
                      <p>Eau chaude</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.hot_water ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.hot_water}
                          onCheckedChange={() =>
                            setChargesDetails((curr) => ({
                              ...curr,
                              hot_water: !curr.hot_water,
                            }))
                          }
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                      <p>Gaz</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.gas ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.gas}
                          onCheckedChange={() => setChargesDetails((curr) => ({ ...curr, gas: !curr.gas }))}
                        />
                      </div>
                    </TableCell>
                    <TableCell className="flex w-full items-center justify-between font-medium">
                      <p>Internet</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.internet ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.internet}
                          onCheckedChange={() =>
                            setChargesDetails((curr) => ({
                              ...curr,
                              internet: !curr.internet,
                            }))
                          }
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                      <p>Électricité</p>

                      <div className="flex items-center gap-2">
                        <p>{chargesDetails.electricity ? "Inclus" : "Non inclus"}</p>
                        <Switch
                          checked={chargesDetails?.electricity}
                          onCheckedChange={() =>
                            setChargesDetails((curr) => ({ ...curr, electricity: !curr.electricity }))
                          }
                        />
                      </div>
                    </TableCell>

                    <TableCell className="flex w-full items-center justify-between font-medium"></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            <div className="space-y-3">
              <p className="text-lg leading-none">Mobilier et équipement</p>
              <Table>
                <TableBody className="border">
                  <TableRow className="">
                    <TableCell className="w-full space-y-3 border-b font-medium">
                      <p>Équipement</p>

                      <div className="border">
                        <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                          <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                            <p>Boîte aux lettres</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.equipement?.letter_box ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.equipement?.letter_box}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    equipement: {
                                      ...prevState?.equipement,
                                      letter_box: !prevState?.equipement?.letter_box,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="flex w-full items-center justify-between font-medium">
                            <p>Raccordement machine</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.equipement?.machine_connection ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.equipement?.machine_connection}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    equipement: {
                                      ...prevState?.equipement,
                                      machine_connection: !prevState?.equipement?.machine_connection,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                        <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                          <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                            <p>Interphone</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.equipement?.intercom ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.equipement?.intercom}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    equipement: {
                                      ...prevState?.equipement,
                                      intercom: !prevState?.equipement?.intercom,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="flex w-full items-center justify-between font-medium">
                            <p>Machine à laver</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.equipement?.washing_machine ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.equipement?.washing_machine}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    equipement: {
                                      ...prevState?.equipement,
                                      washing_machine: !prevState?.equipement?.washing_machine,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                        <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                          <TableCell className="flex w-full items-center justify-between font-medium sm:border-r">
                            <p>Toilettes séparées</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.equipement?.separate_toilet ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.equipement?.separate_toilet}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    equipement: {
                                      ...prevState?.equipement,
                                      separate_toilet: !prevState?.equipement?.separate_toilet,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="hidden w-full items-center justify-between font-medium sm:flex"></TableCell>
                        </TableRow>
                      </div>
                    </TableCell>
                  </TableRow>

                  <TableRow className="">
                    <TableCell className="w-full space-y-3 border-b font-medium">
                      <p>Couchage</p>
                      <div className="border">
                        <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                          <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                            <p>Lit double</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.bedding?.double_bed ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.bedding?.double_bed}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    bedding: {
                                      ...prevState?.bedding,
                                      double_bed: !prevState?.bedding?.double_bed,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="flex w-full items-center justify-between font-medium">
                            <p>Canapé lit</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.bedding?.sofa_bed ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.bedding?.sofa_bed}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    bedding: {
                                      ...prevState?.bedding,
                                      sofa_bed: !prevState?.bedding?.sofa_bed,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                        <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                          <TableCell className="flex w-full items-center justify-between font-medium sm:border-r">
                            <p>Lit simple</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.bedding?.single_bed ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.bedding?.single_bed}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    bedding: {
                                      ...prevState?.bedding,
                                      single_bed: !prevState?.bedding?.single_bed,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="hidden w-full items-center justify-between font-medium sm:flex"></TableCell>
                        </TableRow>
                      </div>
                    </TableCell>
                  </TableRow>

                  <TableRow className="">
                    <TableCell className="w-full space-y-3 border-b font-medium">
                      <p>Cuisine</p>
                      <div className="border">
                        <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                          <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                            <p>Congélateur</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.kitchen?.freezer ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.kitchen?.freezer}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    kitchen: {
                                      ...prevState?.kitchen,
                                      freezer: !prevState?.kitchen?.freezer,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="flex w-full items-center justify-between font-medium">
                            <p>Réfrigérateur</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.kitchen?.refrigerator ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.kitchen?.refrigerator}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    kitchen: {
                                      ...prevState?.kitchen,
                                      refrigerator: !prevState?.kitchen?.refrigerator,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                        <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                          <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                            <p>Lave vaisselle</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.kitchen?.dishwasher ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.kitchen?.dishwasher}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    kitchen: {
                                      ...prevState?.kitchen,
                                      dishwasher: !prevState?.kitchen?.dishwasher,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="flex w-full items-center justify-between font-medium">
                            <p>Plaques</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.kitchen?.plates ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.kitchen?.plates}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    kitchen: {
                                      ...prevState?.kitchen,
                                      plates: !prevState?.kitchen?.plates,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                        <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                          <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                            <p>Four</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.kitchen?.oven ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.kitchen?.oven}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    kitchen: { ...prevState?.kitchen, oven: !prevState?.kitchen?.oven },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="flex w-full items-center justify-between font-medium">
                            <p>Micro-ondes</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.kitchen?.microwave ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.kitchen?.microwave}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    kitchen: {
                                      ...prevState?.kitchen,
                                      microwave: !prevState?.kitchen?.microwave,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="">
                    <TableCell className="w-full space-y-3 border-b font-medium">
                      <p>Ameublement</p>
                      <div className="border">
                        <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                          <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                            <p>Chaises</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.furnishings?.chairs ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.furnishings?.chairs}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    furnishings: {
                                      ...prevState?.furnishings,
                                      chairs: !prevState?.furnishings?.chairs,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="flex w-full items-center justify-between font-medium">
                            <p>Dressing</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.furnishings?.dressing_room ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.furnishings?.dressing_room}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    furnishings: {
                                      ...prevState?.furnishings,
                                      dressing_room: !prevState?.furnishings?.dressing_room,
                                    },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                        <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                          <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                            <p>Bureau</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.furnishings?.desk ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.furnishings?.desk}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    furnishings: { ...prevState?.furnishings, desk: !prevState?.furnishings?.desk },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="flex w-full items-center justify-between font-medium">
                            <p>TV</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.furnishings?.tv ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.furnishings?.tv}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    furnishings: { ...prevState?.furnishings, tv: !prevState?.furnishings?.tv },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                        <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                          <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                            <p>Table</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.furnishings?.table ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.furnishings?.table}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    furnishings: { ...prevState?.furnishings, table: !prevState?.furnishings?.table },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                          <TableCell className="flex w-full items-center justify-between font-medium">
                            <p>Canapé</p>

                            <div className="flex items-center gap-2">
                              <p>{furnitureAndEquipment?.furnishings?.sofa ? "Inclus" : "Non inclus"}</p>
                              <Switch
                                checked={furnitureAndEquipment?.furnishings?.sofa}
                                onCheckedChange={() =>
                                  setFurnitureAndEquipment((prevState) => ({
                                    ...prevState,
                                    furnishings: { ...prevState?.furnishings, sofa: !prevState?.furnishings?.sofa },
                                  }))
                                }
                              />
                            </div>
                          </TableCell>
                        </TableRow>
                      </div>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            <div className="space-y-3">
              <p className="text-lg leading-none">Dépenses énergétiques</p>
              <Table>
                <TableBody className="border">
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                      <p>Nature du chauffage</p>
                      <input
                        className="w-fit rounded-full border-grayDK px-5 text-center"
                        type="text"
                        name="heating_system"
                        placeholder="Fioul"
                        value={energyExpenses?.heating_system || ""}
                        onChange={(e) => setEnergyExpenses((curr) => ({ ...curr, heating_system: e.target.value }))}
                      />
                    </TableCell>
                    <TableCell className="flex w-full items-center justify-between font-medium">
                      <p>Type de chauffage</p>
                      <input
                        className="w-fit rounded-full border-grayDK px-5 text-center"
                        type="text"
                        name="type_of_heating"
                        placeholder="Collectif"
                        value={energyExpenses?.type_of_heating || ""}
                        onChange={(e) => setEnergyExpenses((curr) => ({ ...curr, type_of_heating: e.target.value }))}
                      />
                    </TableCell>
                  </TableRow>
                  <TableRow className="">
                    <TableCell className="w-full space-y-3 border-b font-medium">
                      <p>Consommation</p>
                      <div className="border">
                        <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                          <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                            <p>Lettre</p>

                            <input
                              className="w-fit rounded-full border-grayDK px-5 text-center"
                              type="text"
                              name="consumption_letter"
                              placeholder="C"
                              value={energyExpenses?.consumption?.letter || ""}
                              onChange={(e) =>
                                setEnergyExpenses((curr) => ({
                                  ...curr,
                                  consumption: { ...curr.consumption, letter: e.target.value },
                                }))
                              }
                            />
                          </TableCell>
                          <TableCell className="flex w-full items-center justify-between font-medium">
                            <p>kWh/m²·an</p>

                            <input
                              className="h-9 w-24 rounded-lg border border-slate-200 px-3 text-center text-sm tabular-nums"
                              type="number"
                              name="consumption_number"
                              placeholder="230"
                              value={energyExpenses?.consumption?.number || ""}
                              onChange={(e) =>
                                setEnergyExpenses((curr) => ({
                                  ...curr,
                                  consumption: { ...curr?.consumption, number: Number(e.target.value) },
                                }))
                              }
                            />
                          </TableCell>
                        </TableRow>
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="">
                    <TableCell className="w-full space-y-3 border-b font-medium">
                      <p>Émissions</p>
                      <div className="border">
                        <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                          <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                            <p>Lettre</p>

                            <input
                              className="h-9 w-20 rounded-lg border border-slate-200 px-3 text-center text-sm"
                              type="text"
                              name="emission_letter"
                              placeholder="D"
                              value={energyExpenses?.emission?.letter || ""}
                              onChange={(e) =>
                                setEnergyExpenses((curr) => ({
                                  ...curr,
                                  emission: { ...curr.emission, letter: e.target.value },
                                }))
                              }
                            />
                          </TableCell>
                          <TableCell className="flex w-full items-center justify-between font-medium">
                            <p>kg CO₂/m²·an</p>

                            <input
                              className="h-9 w-24 rounded-lg border border-slate-200 px-3 text-center text-sm tabular-nums"
                              type="number"
                              name="emission_number"
                              placeholder="38"
                              value={energyExpenses?.emission?.number || ""}
                              onChange={(e) =>
                                setEnergyExpenses((curr) => ({
                                  ...curr,
                                  emission: { ...curr?.emission, number: Number(e.target.value) },
                                }))
                              }
                            />
                          </TableCell>
                        </TableRow>
                      </div>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            <div className="space-y-3">
              <p className="text-lg leading-none">Mesures</p>
              <Table>
                <TableBody className="border">
                  <TableRow className="bg-gray-50">
                    <TableCell className="w-full space-y-3 border-b font-semibold">Son</TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                      <p>Double Vitrage</p>
                      <Switch
                        checked={measures?.double_glazing}
                        onCheckedChange={() =>
                          setMeasures((curr) => ({ ...curr, double_glazing: !curr.double_glazing }))
                        }
                      />
                    </TableCell>
                    <TableCell className="flex w-full items-center justify-between font-medium">
                      <p>Intensité sonore fenêtres ouvertes</p>
                      <div className="relative flex w-[100px] items-center font-bold">
                        <input
                          className="w-full rounded-full border-grayDK px-5"
                          min="0"
                          type="number"
                          name="sound_intensity_with_windows_open"
                          placeholder="40"
                          value={measures?.sound_intensity_with_windows_open || ""}
                          onChange={(e) =>
                            setMeasures((curr) => ({
                              ...curr,
                              sound_intensity_with_windows_open: Number(e.target.value),
                            }))
                          }
                        />
                        <p className="absolute left-[50px]">dB</p>
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between font-medium sm:border-r">
                      <p>Intensité sonore fenêtres fermées</p>
                      <div className="relative flex w-[100px] items-center font-bold">
                        <input
                          className="w-full rounded-full border-grayDK px-5"
                          min="0"
                          type="number"
                          name="sound_intensity_with_windows_closed"
                          placeholder="36"
                          value={measures?.sound_intensity_with_windows_closed || ""}
                          onChange={(e) =>
                            setMeasures((curr) => ({
                              ...curr,
                              sound_intensity_with_windows_closed: Number(e.target.value),
                            }))
                          }
                        />
                        <p className="absolute left-[50px]">dB</p>
                      </div>
                    </TableCell>
                    <TableCell className="hidden w-full items-center justify-between font-medium sm:flex"></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              <Table>
                <TableBody className="border">
                  <TableRow className="bg-gray-50">
                    <TableCell className="w-full space-y-3 border-b font-semibold">Luminosité</TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                      <p>Orientation principale</p>
                      <input
                        className="w-fit rounded-full border-grayDK px-5 text-center"
                        type="text"
                        name="main_orientation"
                        placeholder="280° - Ouest"
                        value={measures?.main_orientation || ""}
                        onChange={(e) => setMeasures((curr) => ({ ...curr, main_orientation: e.target.value }))}
                      />
                    </TableCell>
                    <TableCell className="flex w-full items-center justify-between font-medium">
                      <p>Nombre de fenêtres</p>
                      <div className="relative flex w-[80px] items-center font-bold">
                        <input
                          className="w-full rounded-full border-grayDK px-5 text-center"
                          min="0"
                          type="number"
                          name="num_of_windows"
                          placeholder="4"
                          value={measures?.num_of_windows || ""}
                          onChange={(e) => setMeasures((curr) => ({ ...curr, num_of_windows: Number(e.target.value) }))}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between font-medium sm:border-r">
                      <p>Appartement traversant</p>
                      <Switch
                        checked={measures?.openplan_apartment}
                        onCheckedChange={() =>
                          setMeasures((curr) => ({ ...curr, openplan_apartment: !curr.openplan_apartment }))
                        }
                      />
                    </TableCell>
                    <TableCell className="hidden w-full items-center justify-between font-medium sm:flex"></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              <Table>
                <TableBody className="border">
                  <TableRow className="bg-gray-50">
                    <TableCell className="w-full space-y-3 border-b font-semibold">Caractéristiques</TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                      <p>Nature du vis-à-vis</p>
                      <input
                        className="w-fit rounded-full border-grayDK px-5 text-center"
                        type="text"
                        name="opposite_side_nature"
                        placeholder="Rue"
                        value={measures?.opposite_side_nature || ""}
                        onChange={(e) => setMeasures((curr) => ({ ...curr, opposite_side_nature: e.target.value }))}
                      />
                    </TableCell>
                    <TableCell className="flex w-full items-center justify-between font-medium">
                      <p>Hauteur sous plafond</p>
                      <div className="relative flex w-[100px] items-center">
                        <input
                          className="w-full rounded-full border-grayDK px-5"
                          min="0"
                          type="number"
                          name="ceiling_height"
                          placeholder="280"
                          value={measures?.ceiling_height || ""}
                          onChange={(e) => setMeasures((curr) => ({ ...curr, ceiling_height: Number(e.target.value) }))}
                        />
                        <p className="absolute left-[60px]">cm</p>
                      </div>
                    </TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                      <p>Distance au vis-à-vis</p>
                      <div className="relative flex w-[100px] items-center">
                        <input
                          className="w-full rounded-full border-grayDK px-5"
                          min="0"
                          type="number"
                          name="distance_from_opposite_side"
                          placeholder="10"
                          value={measures?.distance_from_opposite_side || ""}
                          onChange={(e) =>
                            setMeasures((curr) => ({ ...curr, distance_from_opposite_side: Number(e.target.value) }))
                          }
                        />
                        <p className="absolute left-[60px]">m</p>
                      </div>
                    </TableCell>
                    <TableCell className="flex w-full items-center justify-between font-medium">
                      <p>Étage</p>
                      <input
                        className="w-[100px] rounded-full border-grayDK px-5 text-center"
                        type="text"
                        name="floor"
                        placeholder="5 / 6"
                        value={generalFeatures?.floor || ""}
                        onChange={(e) => setGeneralFeatures((curr) => ({ ...curr, floor: e.target.value }))}
                      />
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              <Table>
                <TableBody className="border">
                  <TableRow className="bg-gray-50">
                    <TableCell className="w-full space-y-3 border-b font-semibold">Caractéristiques</TableCell>
                  </TableRow>
                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between font-medium">
                      <p>Taux d'humidité</p>
                      <div className="relative flex w-[100px] items-center">
                        <input
                          className="w-full rounded-full border-grayDK px-5"
                          min="0"
                          type="number"
                          name="Taux d'humidité"
                          placeholder="49"
                          value={measures?.humidity_level || ""}
                          onChange={(e) => setMeasures((curr) => ({ ...curr, humidity_level: Number(e.target.value) }))}
                        />
                        <p className="absolute left-[60px]">%</p>
                      </div>
                    </TableCell>
                    <TableCell className="flex w-full items-center justify-between font-medium"></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            <div className="space-y-3">
              <p className="text-lg leading-none">Transports à proximité</p>

              <Table>
                <TableBody className="border">
                  <TableRow className="bg-gray-50">
                    <TableCell className="w-full space-y-3 border-b font-semibold text-darkBlueDK">Métro</TableCell>
                  </TableRow>

                  {nearbyTransports?.map((transport, i) =>
                    transport?.type === PropertyTransportTypes.METRO ? (
                      <TableRow
                        className="flex flex-col items-center justify-between sm:flex-row"
                        key={`$metro-${transport?.line}-${i}`}
                      >
                        <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                          <div className="space-y-2">
                            <p className="font-semibold">Ligne</p>
                            <p>{transport?.line}</p>
                          </div>
                          <div className="space-y-2">
                            <p className="font-semibold">Station</p>
                            <p>{transport?.station}</p>
                          </div>
                          <div className="space-y-2">
                            <p className="font-semibold">Distance</p>
                            <p>{transport?.distance}m</p>
                          </div>
                          <button
                            className="mr-5 font-bold text-red-500"
                            onClick={() => setNearbyTransports((curr) => curr.filter((_, index) => index !== i))}
                          >
                            Supprimer
                          </button>
                        </TableCell>
                      </TableRow>
                    ) : null,
                  )}

                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                      <div className="space-y-2">
                        <p>Ligne</p>
                        <input
                          className="w-[70px] rounded-full border-grayDK px-5 text-center"
                          min="0"
                          type="text"
                          name="metro_line"
                          placeholder="1"
                          value={metro.line || ""}
                          onChange={(e) => setMetro((curr) => ({ ...curr, line: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <p>Station</p>
                        <input
                          className="w-fit rounded-full border-grayDK px-5"
                          type="text"
                          name="metro_station"
                          placeholder="Rambuteau"
                          value={metro.station || ""}
                          onChange={(e) => setMetro((curr) => ({ ...curr, station: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <p>Distance</p>
                        <div className="relative flex w-[100px] items-center">
                          <input
                            className="w-full rounded-full border-grayDK px-5"
                            min="0"
                            type="number"
                            name="metro_distance"
                            placeholder="100"
                            value={metro.distance || ""}
                            onChange={(e) => setMetro((curr) => ({ ...curr, distance: Number(e.target.value) }))}
                          />
                          <p className="absolute left-[60px]">m</p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setNearbyTransports((curr) => [...curr, { type: PropertyTransportTypes.METRO, ...metro }])
                        }
                        className="mr-5 text-xs font-semibold text-darkBlueDK hover:text-pinkDK"
                      >
                        Ajouter
                      </button>
                    </TableCell>
                  </TableRow>
                  <TableRow className="bg-slate-50/70">
                    <TableCell className="w-full space-y-3 border-b font-semibold text-darkBlueDK">Bus</TableCell>
                  </TableRow>
                  {nearbyTransports?.map((transport, i) =>
                    transport?.type === PropertyTransportTypes.BUS ? (
                      <TableRow
                        className="flex flex-col items-center justify-between sm:flex-row"
                        key={`$bus-${transport?.line}-${i}`}
                      >
                        <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                          <div className="space-y-1">
                            <p className="text-xs font-medium text-slate-500">Ligne</p>
                            <p className="text-sm text-darkBlueDK">{transport?.line}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-xs font-medium text-slate-500">Station</p>
                            <p className="text-sm text-darkBlueDK">{transport?.station}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-xs font-medium text-slate-500">Distance</p>
                            <p className="text-sm tabular-nums text-darkBlueDK">{transport?.distance}&nbsp;m</p>
                          </div>
                          <button
                            type="button"
                            className="mr-5 text-xs font-medium text-red-600 hover:text-red-700"
                            onClick={() => setNearbyTransports((curr) => curr.filter((_, index) => index !== i))}
                          >
                            Supprimer
                          </button>
                        </TableCell>
                      </TableRow>
                    ) : null,
                  )}

                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                      <div className="space-y-1.5">
                        <p className="text-xs font-medium text-slate-500">Ligne</p>
                        <input
                          className="h-9 w-[72px] rounded-lg border border-slate-200 px-2.5 text-center text-sm"
                          min="0"
                          type="text"
                          name="bus_line"
                          placeholder="1"
                          value={bus.line || ""}
                          onChange={(e) => setBus((curr) => ({ ...curr, line: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-xs font-medium text-slate-500">Station</p>
                        <input
                          className="h-9 w-fit rounded-lg border border-slate-200 px-3 text-sm"
                          type="text"
                          name="bus_station"
                          placeholder="Rambuteau"
                          value={bus.station || ""}
                          onChange={(e) => setBus((curr) => ({ ...curr, station: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-xs font-medium text-slate-500">Distance (m)</p>
                        <input
                          className="h-9 w-[96px] rounded-lg border border-slate-200 px-3 text-sm tabular-nums"
                          min="0"
                          type="number"
                          name="bus_distance"
                          placeholder="100"
                          value={bus.distance || ""}
                          onChange={(e) => setBus((curr) => ({ ...curr, distance: Number(e.target.value) }))}
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setNearbyTransports((curr) => [...curr, { type: PropertyTransportTypes.BUS, ...bus }])
                        }
                        className="mr-5 text-xs font-semibold text-darkBlueDK hover:text-pinkDK"
                      >
                        Ajouter
                      </button>
                    </TableCell>
                  </TableRow>
                  <TableRow className="bg-slate-50/70">
                    <TableCell className="w-full space-y-3 border-b font-semibold text-darkBlueDK">Train / RER</TableCell>
                  </TableRow>
                  {nearbyTransports?.map((transport, i) =>
                    transport?.type === PropertyTransportTypes.TRAIN ? (
                      <TableRow
                        className="flex flex-col items-center justify-between sm:flex-row"
                        key={`$train-${transport?.line}-${i}`}
                      >
                        <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                          <div className="space-y-1">
                            <p className="text-xs font-medium text-slate-500">Type</p>
                            <p className="text-sm text-darkBlueDK">{transport?.train_type}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-xs font-medium text-slate-500">Ligne</p>
                            <p className="text-sm text-darkBlueDK">{transport?.line}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-xs font-medium text-slate-500">Station</p>
                            <p className="text-sm text-darkBlueDK">{transport?.station}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-xs font-medium text-slate-500">Distance</p>
                            <p className="text-sm tabular-nums text-darkBlueDK">{transport?.distance}&nbsp;m</p>
                          </div>
                          <button
                            type="button"
                            className="mr-5 text-xs font-medium text-red-600 hover:text-red-700"
                            onClick={() => setNearbyTransports((curr) => curr.filter((_, index) => index !== i))}
                          >
                            Supprimer
                          </button>
                        </TableCell>
                      </TableRow>
                    ) : null,
                  )}

                  <TableRow className="flex flex-col items-center justify-between sm:flex-row">
                    <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
                      <div className="space-y-1.5">
                        <p className="text-xs font-medium text-slate-500">Type</p>
                        <input
                          className="h-9 w-[96px] rounded-lg border border-slate-200 px-3 text-center text-sm"
                          type="text"
                          name="train_type"
                          placeholder="RER"
                          value={train.train_type || ""}
                          onChange={(e) => setTrain((curr) => ({ ...curr, train_type: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-xs font-medium text-slate-500">Ligne</p>
                        <input
                          className="h-9 w-[72px] rounded-lg border border-slate-200 px-2.5 text-center text-sm"
                          min="0"
                          type="text"
                          name="train_line"
                          placeholder="A"
                          value={train.line || ""}
                          onChange={(e) => setTrain((curr) => ({ ...curr, line: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-xs font-medium text-slate-500">Station</p>
                        <input
                          className="h-9 w-fit rounded-lg border border-slate-200 px-3 text-sm"
                          type="text"
                          name="train_station"
                          placeholder="Châtelet–Les Halles"
                          value={train.station || ""}
                          onChange={(e) => setTrain((curr) => ({ ...curr, station: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-xs font-medium text-slate-500">Distance (m)</p>
                        <input
                          className="h-9 w-[96px] rounded-lg border border-slate-200 px-3 text-sm tabular-nums"
                          min="0"
                          type="number"
                          name="train_distance"
                          placeholder="100"
                          value={train.distance || ""}
                          onChange={(e) => setTrain((curr) => ({ ...curr, distance: Number(e.target.value) }))}
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setNearbyTransports((curr) => [...curr, { type: PropertyTransportTypes.TRAIN, ...train }])
                        }
                        className="mr-5 text-xs font-semibold text-darkBlueDK hover:text-pinkDK"
                      >
                        Ajouter
                      </button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </section>
        </div>

        <aside className="w-full shrink-0 lg:sticky lg:top-6 lg:w-[300px] lg:self-start">
          <Card className="space-y-4 rounded-xl border border-slate-200/80 bg-white p-5 shadow-surface">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-darkBlueDK">Publication</p>
              <span
                className={cn(
                  "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium",
                  propertyData?.published ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600",
                )}
              >
                {propertyData?.published ? "En ligne" : "Brouillon"}
              </span>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                disabled={saving}
                className="h-9 w-full rounded-lg bg-darkBlueDK px-4 text-xs font-medium text-white transition-colors hover:bg-darkBlueDK/90 disabled:opacity-60"
                onClick={updateProperty}
              >
                {saving ? "Enregistrement…" : "Enregistrer les modifications"}
              </button>

              <button
                type="button"
                disabled={saving}
                className={cn(
                  "h-9 w-full rounded-lg border px-4 text-xs font-medium transition-colors disabled:opacity-60",
                  propertyData?.published
                    ? "border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100"
                    : "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100",
                )}
                onClick={publishProperty}
              >
                {propertyData?.published ? "Dépublier l'annonce" : "Publier l'annonce"}
              </button>

              {propertyData?.published && propertyData?.webpage_slug ? (
                <a
                  href={`/appartements/${propertyData.webpage_slug}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex h-9 w-full items-center justify-center rounded-lg border border-slate-200 bg-white px-4 text-xs font-medium text-darkBlueDK transition-colors hover:bg-slate-50"
                >
                  Voir l&apos;annonce publique
                </a>
              ) : null}
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}

