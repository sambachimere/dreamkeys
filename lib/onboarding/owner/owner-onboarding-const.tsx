import {
  Agency,
  DoubleRightArrow,
  DownArrow,
  EntrustHouseManagement,
  HousingRenting,
  OnboardingFurnishedProperty,
  OnboardingMultipleProperties,
  OnboardingNotFurnishedProperty,
  OnboardingOneProperty,
  OnboardingOwner,
  OnboardingTenant,
  PersonnePhysique,
  QuestionMark,
} from '@/components/ui/custom/svgs/svg-icons';
import { HomesManagers } from '@/types/database/owner-onboarding/home-managers';
import { HousingOrRoomRenting } from '@/types/database/owner-onboarding/housing-or-room-renting';
import { NumOfProperties } from '@/types/database/owner-onboarding/num-of-properties';
import { PropertyStates } from '@/types/database/owner-onboarding/property-states';
import { TenantSearch } from '@/types/database/owner-onboarding/TenantSearch';
import { HousingsEntirelyOrPartiallyRented } from '@/types/database/owner-onboarding/entirely-or-partially-rented';
import { HousingAvailability } from '@/types/database/owner-onboarding/housing-availability';
import { UserTypes } from '@/types/database/UserTypes';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

export const userTypesData = [
  {
    id: UserTypes.OWNER,
    name: {
      __html:
        '<p>Je suis propriétaire : <br /> je souhaite confier un bien en gestion locative à DreamKeys</p>',
    },
    selected: false,
    SVG: <OnboardingOwner color="#636373" />,
    selectedSVG: <OnboardingOwner color="#00b28e" />,
    SVGWidth: 'w-14',
  },
  {
    id: UserTypes.TENANT,
    name: {
      __html:
        '<p>Je suis locataire : <br /> je cherche à louer un logement chez DreamKeys</p>',
    },
    selected: false,
    SVG: <OnboardingTenant color="#636373" />,
    selectedSVG: <OnboardingTenant color="#00b28e" />,
    SVGWidth: 'w-12',
  },
];

export const numOfPropertiesData = [
  {
    id: NumOfProperties.ONE,
    name: NumOfProperties.ONE,
    selected: true,
    SVG: <OnboardingOneProperty color="#636373" />,
    selectedSVG: <OnboardingOneProperty color="#00b28e" />,
    SVGWidth: 'w-14',
    useTailwind: true,
  },
  {
    id: NumOfProperties.MULTIPLE,
    name: NumOfProperties.MULTIPLE,
    selected: false,
    SVG: <OnboardingMultipleProperties color="#636373" />,
    selectedSVG: <OnboardingMultipleProperties color="#00b28e" />,
    SVGWidth: '80px',
    useTailwind: false,
  },
];

export const propertyStatesData = [
  {
    id: PropertyStates.FURNISHED,
    name: PropertyStates.FURNISHED,
    selected: true,
    SVG: <OnboardingFurnishedProperty color="#636373" />,
    selectedSVG: <OnboardingFurnishedProperty color="#00b28e" />,
    SVGWidth: '80px',
    useTailwind: false,
  },
  {
    id: PropertyStates.NOT_FURNISHED,
    name: PropertyStates.NOT_FURNISHED,
    selected: false,
    SVG: <OnboardingNotFurnishedProperty color="#636373" />,
    selectedSVG: <OnboardingNotFurnishedProperty color="#00b28e" />,
    SVGWidth: '80px',
    useTailwind: false,
  },
  {
    id: PropertyStates.UNKNOWN,
    name: PropertyStates.UNKNOWN,
    selected: false,
    SVG: <QuestionMark color="#636373" />,
    selectedSVG: <QuestionMark color="#00b28e" />,
    SVGWidth: '80px',
    useTailwind: false,
  },
];

export const housingOrRoomRentingData = [
  {
    id: HousingOrRoomRenting.HOUSING,
    name: HousingOrRoomRenting.HOUSING,
    selected: true,
    SVG: <HousingRenting color="#636373" />,
    selectedSVG: <HousingRenting color="#00b28e" />,
    SVGWidth: '80px',
    useTailwind: false,
  },
  {
    id: HousingOrRoomRenting.ROOM,
    name: HousingOrRoomRenting.ROOM,
    selected: false,
    SVG: <OnboardingFurnishedProperty color="#636373" />,
    selectedSVG: <OnboardingFurnishedProperty color="#00b28e" />,
    SVGWidth: '80px',
    useTailwind: false,
  },
];

export const housingsEntirelyOrPartiallyRentedData = [
  {
    id: HousingsEntirelyOrPartiallyRented.ENTIRELY,
    name: HousingsEntirelyOrPartiallyRented.ENTIRELY,
    selected: true,
    SVG: <HousingRenting color="#636373" />,
    selectedSVG: <HousingRenting color="#00b28e" />,
    SVGWidth: '80px',
    useTailwind: false,
  },
  {
    id: HousingsEntirelyOrPartiallyRented.PARTIALLY,
    name: HousingsEntirelyOrPartiallyRented.PARTIALLY,
    selected: false,
    SVG: <OnboardingFurnishedProperty color="#636373" />,
    selectedSVG: <OnboardingFurnishedProperty color="#00b28e" />,
    SVGWidth: '80px',
    useTailwind: false,
  },
];

export const tenantSearchData = [
  {
    id: TenantSearch.RESEARCHED,
    name: TenantSearch.RESEARCHED,
    selected: true,
    SVG: <MagnifyingGlassIcon className="w-20 text-[#636373]" />,
    selectedSVG: <MagnifyingGlassIcon className="w-20 text-[#00b28e]" />,
    SVGWidth: '80px',
    useTailwind: false,
  },
  {
    id: TenantSearch.NOT_RESEARCHED,
    name: TenantSearch.NOT_RESEARCHED,
    selected: false,
    SVG: <OnboardingOwner color="#636373" />,
    selectedSVG: <OnboardingOwner color="#00b28e" />,
    SVGWidth: '80px',
    useTailwind: false,
  },
];

export const homesManagersData = [
  {
    id: HomesManagers.AGENCY,
    name: HomesManagers.AGENCY,
    selected: true,
    SVG: <Agency color="#636373" />,
    selectedSVG: <Agency color="#00b28e" />,
    SVGWidth: '80px',
    useTailwind: false,
  },
  {
    id: HomesManagers.SOMEONE,
    name: HomesManagers.SOMEONE,
    selected: false,
    SVG: <PersonnePhysique color="#636373" />,
    selectedSVG: <PersonnePhysique color="#00b28e" />,
    SVGWidth: '80px',
    useTailwind: false,
  },
  {
    id: HomesManagers.NOBODY,
    name: HomesManagers.NOBODY,
    selected: false,
    SVG: <EntrustHouseManagement color="#636373" />,
    selectedSVG: <EntrustHouseManagement color="#00b28e" />,
    SVGWidth: '80px',
    useTailwind: false,
  },
];

export const housingAvailabilityData = [
  {
    id: HousingAvailability.LESS_THAN_A_MONTH,
    name: HousingAvailability.LESS_THAN_A_MONTH,
    selected: false,
    SVG: <DownArrow color="#636373" />,
    selectedSVG: <DownArrow color="#00b28e" />,
    SVGWidth: '80px',
    useTailwind: false,
  },
  {
    id: HousingAvailability.IN_THREE_MONTHS,
    name: HousingAvailability.IN_THREE_MONTHS,
    selected: false,
    SVG: <DoubleRightArrow color="#636373" />,
    selectedSVG: <DoubleRightArrow color="#00b28e" />,
    SVGWidth: '80px',
    useTailwind: false,
  },
  {
    id: HousingAvailability.LATER,
    name: HousingAvailability.LATER,
    selected: false,
    SVG: <DoubleRightArrow color="#636373" />,
    selectedSVG: <DoubleRightArrow color="#00b28e" />,
    SVGWidth: '80px',
    useTailwind: false,
  },
];
