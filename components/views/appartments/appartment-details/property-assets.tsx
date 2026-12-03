import { ASSETS_ICON_PUBLIC_PATH_MAP } from "@/lib/properties/assets-icons/assets-icons";
import { Properties } from "@/services/client/properties-service";
import { PropertyAssets } from "@/types/core/properties/property-details/PropertyAssets";
import { PropertyFurnitureAndEquipment } from "@/types/database/Properties/PropertyFurnitureAndEquipment";
import { PropertyGeneralFeatures } from "@/types/database/Properties/PropertyGeneralFeatures";
import { useTranslation } from "react-i18next";

export type PropertyAssetsListProps = {
  property: Properties["Row"];
};
export function PropertyAssetsList({ property }: PropertyAssetsListProps) {
  const { t } = useTranslation();
  const propertyGeneralFeature = (property?.general_features || {}) as PropertyGeneralFeatures;
  const propertyFurnitureAndEquipment = (property?.furniture_and_equipment || {}) as PropertyFurnitureAndEquipment;

  const propertyAssets: PropertyAssets = {
    airConditioner: propertyGeneralFeature.air_conditioner,
    balcony: propertyGeneralFeature.balcony,
    babyBed: propertyGeneralFeature.baby_bed,
    cellar: propertyGeneralFeature.cellar,
    elevator: propertyGeneralFeature.elevator,
    equipedKitchen:
      propertyFurnitureAndEquipment?.kitchen?.plates || propertyFurnitureAndEquipment?.kitchen?.oven,
    garage: propertyGeneralFeature.garage,
    janitor: propertyGeneralFeature.security,
    parking: propertyGeneralFeature.parking,
    pmrAccessibility: propertyGeneralFeature.PMR_accessible,
    seaView: propertyGeneralFeature.sea_view,
    waterHeating: propertyGeneralFeature.water_heating,
  };

  return (
    <div className="property-assets flex h-fit flex-col gap-5 py-2">
      <h3 className="ml-8 text-xl font-bold text-black">Les atouts de ce logement</h3>
      <div className="flex flex-wrap items-center gap-5">
        {Object.entries(propertyAssets)
          .filter(([_, value]) => Boolean(value))
          .map(([key]) => (
            <div key={`includedChargesDetails-${key}`} className="flex h-fit w-[calc(50%-1.25rem)] items-center gap-2">
              <img
                src={ASSETS_ICON_PUBLIC_PATH_MAP[key]}
                alt={ASSETS_ICON_PUBLIC_PATH_MAP[key]}
                className="h-6 min-h-6 w-6 min-w-6 object-contain"
              />
              <p>{t(`_PROPERTY_ASSETS_${key}`)}</p>
            </div>
          ))}
      </div>
    </div>
  );
}
