import {
  SVGLocataireSeul,
  SVGCouple,
  SVGFamille,
  SVGColocation,
  DownArrow,
  DoubleRightArrow,
  HalfCircleArrow,
  HalfCircleArrowPlus,
  CalendarOne,
  CalendarTwo,
  CalendarThree,
  CalendarFour,
} from '@/components/ui/custom/svgs/svg-icons';
import { TenantFiles } from '@/services/client/tenant-files-service';
import { PreferedMoveInTimescopes } from '@/types/database/tenant-file/prefered-move-in-timescopes';
import { PreferedRentalDurations } from '@/types/database/tenant-file/prefered-rental-durations';
import { PreviousLessor } from '@/types/database/tenant-file/previous-lessor';
import { RentalCompositions } from '@/types/database/tenant-file/rental-compositions';

// export const INITIAL_TENANT_FILE_GENERAL_INFO_FORM: TenantFiles["Insert"] = {
export const INITIAL_TENANT_FILE_GENERAL_INFO_FORM = {
  number_of_adults: 0,
  number_of_children: 0,
  number_of_roommates: 0,
  prefered_move_in_timescope: '',
  prefered_rental_duration: '',
  previous_lessor_email: '',
  previous_lessor_firstname: '',
  previous_lessor_lastname: '',
  previous_lessor_phone_number: '',
  previous_lessor_type: '',
  rental_composition: '',
  tenant_file_id: 0,
  user_id: '',
  tenants: null,
};

export const rentalCompositionsData = [
  {
    id: RentalCompositions.SINGLE_TENANT,
    name: RentalCompositions.SINGLE_TENANT,
    selected: true,
    SVG: <SVGLocataireSeul color="#636373" />,
    selectedSVG: <SVGLocataireSeul color="#00b28e" />,
    SVGWidth: 'w-5',
  },
  {
    id: RentalCompositions.CHILDLESS_COUPLE,
    name: RentalCompositions.CHILDLESS_COUPLE,
    selected: false,
    SVG: <SVGCouple color="#636373" />,
    selectedSVG: <SVGCouple color="#00b28e" />,
    SVGWidth: 'w-9',
  },
  {
    id: RentalCompositions.FAMILY,
    name: RentalCompositions.FAMILY,
    selected: false,
    SVG: <SVGFamille color="#636373" />,
    selectedSVG: <SVGFamille color="#00b28e" />,
    SVGWidth: 'w-16',
    number_of_adults: 2,
    number_of_children: 3,
  },
  {
    id: RentalCompositions.APARTMENT_SHARING,
    name: RentalCompositions.APARTMENT_SHARING,
    selected: false,
    SVG: <SVGColocation color="#636373" />,
    selectedSVG: <SVGColocation color="#00b28e" />,
    SVGWidth: '5rem',
    number_of_roommates: 2,
    useTailwind: false,
  },
];

export const moveInPeriodsData = [
  {
    id: PreferedMoveInTimescopes.UNDER_A_WEEK,
    name: PreferedMoveInTimescopes.UNDER_A_WEEK,
    selected: true,
    SVG: <DownArrow color="#636373" />,
    selectedSVG: <DownArrow color="#00b28e" />,
    SVGWidth: 'w-10',
  },
  {
    id: PreferedMoveInTimescopes.ONE_OR_TWO_WEEKS,
    name: PreferedMoveInTimescopes.ONE_OR_TWO_WEEKS,
    selected: false,
    SVG: <DoubleRightArrow color="#636373" />,
    selectedSVG: <DoubleRightArrow color="#00b28e" />,
    SVGWidth: 'w-14',
  },
  {
    id: PreferedMoveInTimescopes.WITHIN_A_MONTH,
    name: PreferedMoveInTimescopes.WITHIN_A_MONTH,
    selected: false,
    SVG: <HalfCircleArrow color="#636373" />,
    selectedSVG: <HalfCircleArrow color="#00b28e" />,
    SVGWidth: '5rem',
    useTailwind: false,
  },
  {
    id: PreferedMoveInTimescopes.OVER_ONE_MONTH,
    name: PreferedMoveInTimescopes.OVER_ONE_MONTH,
    selected: false,
    SVG: <HalfCircleArrowPlus color="#636373" />,
    selectedSVG: <HalfCircleArrowPlus color="#00b28e" />,
    SVGWidth: '110px',
    useTailwind: false,
  },
];

export const leaseDurationsData = [
  {
    id: PreferedRentalDurations.UNDER_SIX_MONTHS,
    name: PreferedRentalDurations.UNDER_SIX_MONTHS,
    selected: true,
    SVG: <CalendarOne color="#636373" />,
    selectedSVG: <CalendarOne color="#00b28e" />,
    SVGWidth: 'w-12',
  },
  {
    id: PreferedRentalDurations.SIX_TO_TWELVE_MONTHS,
    name: PreferedRentalDurations.SIX_TO_TWELVE_MONTHS,
    selected: false,
    SVG: <CalendarTwo color="#636373" />,
    selectedSVG: <CalendarTwo color="#00b28e" />,
    SVGWidth: 'w-12',
  },
  {
    id: PreferedRentalDurations.TWELVE_TO_THIRTY_SIX_MONTHS,
    name: PreferedRentalDurations.TWELVE_TO_THIRTY_SIX_MONTHS,
    selected: false,
    SVG: <CalendarThree color="#636373" />,
    selectedSVG: <CalendarThree color="#00b28e" />,
    SVGWidth: 'w-14',
  },
  {
    id: PreferedRentalDurations.OVER_THREE_YEARS,
    name: PreferedRentalDurations.OVER_THREE_YEARS,
    selected: false,
    SVG: <CalendarFour color="#636373" />,
    selectedSVG: <CalendarFour color="#00b28e" />,
    SVGWidth: '80px',
    useTailwind: false,
  },
];

export const landlordTypesData = [
  {
    id: PreviousLessor.RELATIVE,
    name: PreviousLessor.RELATIVE,
    selected: true,
    SVG: <CalendarOne color="#636373" />,
    selectedSVG: <CalendarOne color="#00b28e" />,
    SVGWidth: 'w-12',
  },
  {
    id: PreviousLessor.AGENCY,
    name: PreviousLessor.AGENCY,
    selected: false,
    SVG: <CalendarTwo color="#636373" />,
    selectedSVG: <CalendarTwo color="#00b28e" />,
    SVGWidth: 'w-12',
  },
  {
    id: PreviousLessor.PRIVATE_OWNER,
    name: PreviousLessor.PRIVATE_OWNER,
    selected: false,
    SVG: <CalendarThree color="#636373" />,
    selectedSVG: <CalendarThree color="#00b28e" />,
    SVGWidth: 'w-14',
  },
];

export function trimTenantFile(tenantFile): TenantFiles['Row'] {
  const _tenantFile = structuredClone(tenantFile);

  delete _tenantFile.tenants;

  return _tenantFile;
}
