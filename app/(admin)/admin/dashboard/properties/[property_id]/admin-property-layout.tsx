"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { Archive, ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { formatCurrency, formatFurnished, formatRoomShort, formatSurface } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import { deleteProperties } from "@/services/client/properties-service";

export const AdminPropertyLayout = ({ children, property }) => {
  const pathname = usePathname();
  const router = useRouter();
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [archiving, setArchiving] = useState(false);
  const propertyId = property?.property_id;

  if (!property || !propertyId) {
    return null;
  }

  async function handleDeleteProperty() {
    setArchiving(true);
    try {
      await deleteProperties({ propertyId });
      toast.success("Le logement a été archivé.");
      setArchiveOpen(false);
      router.push("/admin/dashboard/properties");
    } catch {
      toast.error("Impossible d'archiver ce logement pour le moment.");
    } finally {
      setArchiving(false);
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
    <div className="mx-auto max-w-7xl px-4 py-6 text-darkBlueDK sm:px-6 lg:px-8 lg:py-8">
      <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2">
          <Link
            href="/admin/dashboard/properties"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-darkBlueDK"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Tous les logements</span>
          </Link>

          <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">{property.address}</h1>

          <p className="text-sm text-slate-500 tabular-nums">
            {formatRoomShort(property.number_of_rooms)} · {formatSurface(property.surface)} ·{" "}
            {formatFurnished(property.furnished)} · {formatCurrency(property.rent)} / mois HC
          </p>
        </div>

        <Dialog open={archiveOpen} onOpenChange={setArchiveOpen}>
          <DialogTrigger asChild>
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="h-9 w-fit rounded-lg border-slate-200 bg-white px-3.5 text-xs font-medium text-red-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700"
            >
              <Archive className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
              Archiver le bien
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Archiver ce logement&nbsp;?</DialogTitle>
              <DialogDescription>
                Le logement <span className="font-medium text-darkBlueDK">{property.address}</span> sera retiré du parc
                actif.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setArchiveOpen(false)} className="rounded-lg">
                Annuler
              </Button>
              <Button
                type="button"
                disabled={archiving}
                onClick={handleDeleteProperty}
                className="rounded-lg bg-red-600 text-white hover:bg-red-700"
              >
                {archiving ? "Archivage…" : "Confirmer l'archivage"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </header>

      <nav aria-label="Onglets de la propriété" className="my-6 flex overflow-x-auto border-b border-slate-200">
        {tabs.map((tab) => {
          const isActive = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "border-darkBlueDK text-darkBlueDK"
                  : "border-transparent text-slate-500 hover:border-slate-300 hover:text-darkBlueDK",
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
