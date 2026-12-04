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

  const activeAssets = Object.entries(propertyAssets).filter(([, value]) => Boolean(value));

  return (
    <div className="property-assets space-y-5">
      <h2 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK">Les atouts de ce logement</h2>
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        {activeAssets.map(([key]) => (
          <div
            key={`propertyAsset-${key}`}
            className="flex items-center gap-3 rounded-xl border border-stone-200/70 bg-[#F7F5F2]/60 px-4 py-3 text-sm font-medium text-darkBlueDK"
          >
            <img
              src={ASSETS_ICON_PUBLIC_PATH_MAP[key]}
              alt=""
              aria-hidden="true"
              className="h-5 w-5 shrink-0 object-contain opacity-85"
            />
            <span>{t(`_PROPERTY_ASSETS_${key}`)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
