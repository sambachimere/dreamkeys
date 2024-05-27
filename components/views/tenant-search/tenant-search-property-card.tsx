import { PropertiesWithAllRelations } from "@/services/client/properties-service";
import { TenantSearchPropertyDetails } from "@/components/views/tenant-search/tenant-search-property-details";
import { TenantSearchPropertyStatus } from "@/components/views/tenant-search/tenant-search-property-status";

type TenantSearchPropertyCardProps = {
  property: PropertiesWithAllRelations;
  showStatus?: boolean;
};
export function TenantSearchPropertyCard({ property, showStatus = true }: TenantSearchPropertyCardProps) {
  return (
    <div className="tenant-search-property-card grid grid-cols-1 rounded-xl bg-cardLightGrayDK p-4 sm:items-center md:grid-cols-[5fr_auto_2fr] xl:h-[255px]">
      <TenantSearchPropertyDetails property={property} />

      {showStatus && (
        <>
          <div className="separator h-[1px] w-full bg-black sm:my-4 md:mx-8 md:h-[90%] md:w-[1px]"></div>

          <div className="tenant-search-property-status flex h-full flex-col items-center justify-start md:py-4">
            <header className="mb-4 mt-4 sm:mb-4 sm:mt-0">
              <p className="property-address text-lg font-semibold">Statut du logement</p>
            </header>

            <div className="property-status-content h-full w-full">
              <TenantSearchPropertyStatus property={property} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
