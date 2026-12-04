"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PropertyCard } from "@/components/views/properties/property-card";
import { usePropertiesStore } from "@/stores/properties/properties-store";
import { OwnerFooterNavigation } from "@/components/views/owner/owner-footer-navigation";

export const PropertiesPage = ({ session, profile, userProperties }) => {
  const [fetchUserProperties] = usePropertiesStore((state) => [state.fetchUserProperties]);

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }
    fetchUserProperties({ userId: session.user.id });
  }, [session, fetchUserProperties]);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      <header className="flex flex-col justify-between gap-4 border-b border-stone-200/80 pb-6 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">Patrimoine</p>
          <h1 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK sm:text-3xl">
            Mes logements sous gestion
          </h1>
          <p className="text-sm text-slate-600">
            Consultez vos biens confiés à DreamKeys, leurs documents officiels et leur statut locatif.
          </p>
        </div>

        <Button
          asChild
          className="rounded-full bg-darkBlueDK px-5 text-sm font-semibold text-white hover:bg-pinkDK"
        >
          <Link href="/user/owner/properties/create/your-property/step-1" className="inline-flex items-center gap-2">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Confier un nouveau logement</span>
          </Link>
        </Button>
      </header>

      <div className="flex flex-col gap-5 pb-8">
        {userProperties?.map((property) => (
          <PropertyCard key={property.property_id} property={property} profile={profile} />
        ))}
      </div>

      <div className="border-t border-stone-200/80 py-10">
        <OwnerFooterNavigation />
      </div>
    </div>
  );
};
