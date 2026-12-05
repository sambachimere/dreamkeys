"use client";

import { PropertiesWithAllRelations } from "@/services/client/properties-service";
import { TenantSearchPropertyDetails } from "@/components/views/tenant-search/tenant-search-property-details";
import { TenantSearchPropertyStatus } from "@/components/views/tenant-search/tenant-search-property-status";

type TenantSearchPropertyCardProps = {
  property: PropertiesWithAllRelations;
  showStatus?: boolean;
};

export function TenantSearchPropertyCard({ property, showStatus = true }: TenantSearchPropertyCardProps) {
  return (
    <article className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-surface">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className={showStatus ? "p-5 lg:col-span-8" : "p-5 lg:col-span-12"}>
          <TenantSearchPropertyDetails property={property} />
        </div>

        {showStatus ? (
          <div className="flex flex-col justify-between gap-4 border-t border-slate-200/80 bg-slate-50/50 p-5 lg:col-span-4 lg:border-l lg:border-t-0">
            <TenantSearchPropertyStatus property={property} />
          </div>
        ) : null}
      </div>
    </article>
  );
}
