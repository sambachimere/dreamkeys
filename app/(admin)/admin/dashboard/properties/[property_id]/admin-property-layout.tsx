"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { Archive, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatCurrency, formatFurnished, formatRoomShort, formatSurface } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import { deleteProperties } from "@/services/client/properties-service";

export const AdminPropertyLayout = ({ children, property }) => {
  const pathname = usePathname();
  const router = useRouter();
  const propertyId = property?.property_id;

  if (!property || !propertyId) {
    return null;
  }

  async function handleDeleteProperty() {
    const response = confirm("Êtes-vous sûr de vouloir archiver ce bien ?");
    if (!response) {
      return;
    }

    try {
      await deleteProperties({ propertyId });
      toast.success("Le bien a bien été archivé");
      router.push("/admin/dashboard/properties");
    } catch (error) {
      console.error(error);
      toast.error("Une erreur est survenue lors de l'archivage du bien");
    }
  }

  const tabs = [
    { href: `/admin/dashboard/properties/${propertyId}`, label: "Général" },
    { href: `/admin/dashboard/properties/${propertyId}/supporting-documents`, label: "Justificatifs" },
    { href: `/admin/dashboard/properties/${propertyId}/webpage`, label: "Page internet" },
    { href: `/admin/dashboard/properties/${propertyId}/finances`, label: "Finances" },
    { href: `/admin/dashboard/properties/${propertyId}/documents`, label: "Documents" },
  ];

  return (
    <div className="p-4 sm:p-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            Administration · Détails de la propriété
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-1.5">
            <Link
              href="/admin/dashboard/properties"
              className="text-sm font-medium text-slate-500 transition-colors hover:text-darkBlueDK sm:text-base"
            >
              Toutes les propriétés
            </Link>
            <ChevronRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            <h1 className="font-serif text-xl font-medium tracking-tight text-darkBlueDK sm:text-2xl">
              {property.address}
            </h1>
          </div>
          <p className="mt-1 text-sm text-slate-600 tabular-nums sm:text-base">
            {formatSurface(property.surface)} · {formatRoomShort(property.number_of_rooms)} ·{" "}
            {formatFurnished(property.furnished)} · {formatCurrency(property.rent)} / mois
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={handleDeleteProperty}
          className="w-fit rounded-full border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
        >
          <Archive className="mr-2 h-4 w-4" aria-hidden="true" />
          Archiver la propriété
        </Button>
      </header>

      <nav aria-label="Onglets de la propriété" className="my-6 flex overflow-x-auto border-b border-slate-200">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "whitespace-nowrap border-b-2 px-3 py-2.5 text-sm font-medium transition-colors sm:px-5",
                isActive
                  ? "border-pinkDK text-pinkDK"
                  : "border-transparent text-slate-600 hover:border-slate-300 hover:text-darkBlueDK",
              )}
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>

      {children}
    </div>
  );
};
