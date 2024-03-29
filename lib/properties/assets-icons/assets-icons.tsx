import { PropertyAssets } from '@/types/core/properties/property-details/PropertyAssets';

export const ASSETS_ICON_PUBLIC_PATH_MAP: {
  [K in keyof PropertyAssets]: string;
} = {
  airConditioner: '/icons/properties/property-assets/air_conditioner.png',
  balcony: '/icons/properties/rooms/balcon-icon.svg',
  babyBed: '/icons/properties/property-assets/baby_bed.png',
  cellar: '/icons/properties/property-assets/cellar.png',
  elevator: '/icons/properties/fees-details/elevator.webp',
  equipedKitchen: '/icons/properties/rooms/kitchen-icon.svg',
  garage: '/icons/properties/property-assets/garage.png',
  janitor: '/icons/properties/fees-details/janitor.svg',
  parking: '/icons/properties/property-assets/parking.png',
  pmrAccessibility: '/icons/properties/property-assets/pmr_acess.png',
  seaView: '/icons/properties/property-assets/sea_view.png',
  waterHeating: '/icons/properties/property-assets/water_heating.png',
};
