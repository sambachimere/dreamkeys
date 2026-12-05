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
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <header className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-darkBlueDK sm:text-3xl">
            Mes logements
          </h1>
          <p className="text-sm text-slate-500">
            Consultez vos biens confiés à DreamKeys, leurs pièces justificatives et leur statut locatif.
          </p>
        </div>

        <Button
          asChild
          className="h-9 w-fit rounded-lg bg-darkBlueDK px-4 text-sm font-medium text-white hover:bg-darkBlueDK/90"
        >
          <Link href="/user/owner/properties/create/your-property/step-1" className="inline-flex items-center gap-1.5">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Confier un logement</span>
          </Link>
        </Button>
      </header>

      <div className="flex flex-col gap-4">
        {userProperties?.map((property) => (
          <PropertyCard key={property.property_id} property={property} profile={profile} />
        ))}
      </div>

      <div className="border-t border-slate-200/80 pt-6">
        <OwnerFooterNavigation />
      </div>
    </div>
  );
};
