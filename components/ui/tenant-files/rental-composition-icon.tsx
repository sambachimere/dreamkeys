import { SVGLocataireSeul, SVGCouple, SVGFamille, SVGColocation } from "@/components/ui/custom/svgs/svg-icons";
import { RentalCompositions } from "@/types/database/tenant-file/rental-compositions";

export type RentalCompositionIconProps = {
  rentalComposition: `${RentalCompositions}`;
  color: string;
};
export function RentalCompositionIcon(props: RentalCompositionIconProps) {
  switch (props.rentalComposition) {
    case RentalCompositions.SINGLE_TENANT:
      return <SVGLocataireSeul {...props} />;
    case RentalCompositions.CHILDLESS_COUPLE:
      return <SVGCouple {...props} />;
    case RentalCompositions.FAMILY:
      return <SVGFamille {...props} />;
    case RentalCompositions.APARTMENT_SHARING:
      return <SVGColocation {...props} />;
  }
}
