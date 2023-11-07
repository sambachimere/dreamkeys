"use client";

import { useEffect, useState } from "react";
import { MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/24/outline";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/20/solid";

import Link from "next/link";
import { AdminSmallPropertyCard } from "@/app/(admin)/components/admin-small-property-card";

export const AdminPropertiesPage = ({ session, properties }) => {
  return (
    <div className="p-4">
      <header className="mb-8">
        <h2 className="text-4xl">Logements</h2>
      </header>

      {/* <div className="mb-6">
        <Link className="flex items-center gap-2" href="/admin/dashboard/properties/create">
          <div className="w-fit p-1 bg-orange-500 rounded-full text-white">
            <PlusIcon className="w-6" />
          </div>
          <p className="text-left">Ajouter un logement</p>
        </Link>
      </div> */}

      {/* Properties list */}
      {/* <div className="flex flex-col gap-4 py-8"> */}
      <div className="grid grid-cols-3 gap-4 py-8">
        {properties.map((property) => (
          <AdminSmallPropertyCard key={property.property_id} property={property} />
        ))}
      </div>
    </div>
  );
};
