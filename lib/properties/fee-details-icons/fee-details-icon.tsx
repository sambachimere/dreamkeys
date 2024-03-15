import { PropertyChargesDetails } from '@/types/database/Properties/PropertyChargesDetails';

const FEE_DETAILS_ICONS_PATH = '/icons/properties/fees-details';

export const FEE_DETAILS_ICON_PUBLIC_PATH_MAP: Record<keyof PropertyChargesDetails, string> = {
  garbage: `${FEE_DETAILS_ICONS_PATH}/garbage.svg`,
  maintenance_of_common_areas: `${FEE_DETAILS_ICONS_PATH}/maintenance_of_common_areas.webp`,
  janitor: `${FEE_DETAILS_ICONS_PATH}/janitor.svg`,
  elevator: `${FEE_DETAILS_ICONS_PATH}/elevator.webp`,
  heating: `${FEE_DETAILS_ICONS_PATH}/heating.png`,
  running_water: `${FEE_DETAILS_ICONS_PATH}/running_water.webp`,
  household: `${FEE_DETAILS_ICONS_PATH}/household.webp`,
  hot_water: `${FEE_DETAILS_ICONS_PATH}/hot_water.webp`,
  gas: `${FEE_DETAILS_ICONS_PATH}/gas.webp`,
  internet: `${FEE_DETAILS_ICONS_PATH}/internet.webp`,
  electricity: `${FEE_DETAILS_ICONS_PATH}/electricity.webp`,
  charges_types: `${FEE_DETAILS_ICONS_PATH}/`,
};
