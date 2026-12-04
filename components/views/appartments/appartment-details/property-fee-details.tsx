import { FEE_DETAILS_ICON_PUBLIC_PATH_MAP } from "@/lib/properties/fee-details-icons/fee-details-icon";
import { chargesDetailsKeyMapping } from "@/lib/utils";
import { Properties } from "@/services/client/properties-service";
import { PropertyChargesDetails } from "@/types/database/Properties/PropertyChargesDetails";

export type PropertyFeeDetailsProps = {
  property: Properties["Row"];
};

export function PropertyFeeDetails({ property }: PropertyFeeDetailsProps) {
  const propertyChargesDetails = (property?.charges_details || {}) as PropertyChargesDetails;
  const includedChargesDetails = Object.entries(propertyChargesDetails).filter(
    ([key, value]) => value === true && key !== "charges_types",
  );
  const nonIncludedChargesDetails = Object.entries(propertyChargesDetails).filter(
    ([key, value]) => (value === false || value === null) && key !== "charges_types",
  );

  return (
    <div className="property-fee-details space-y-8">
      <div className="space-y-4">
        <h2 className="font-serif text-2xl font-medium tracking-tight text-darkBlueDK">Inclus dans les charges</h2>
        {includedChargesDetails.length ? (
          <ul className="grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
            {includedChargesDetails.map(([key]) => (
              <li key={`includedChargesDetails-${key}`} className="flex items-center gap-3.5 text-[15px] text-darkBlueDK">
                <img
                  src={FEE_DETAILS_ICON_PUBLIC_PATH_MAP[key]}
                  alt=""
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 object-contain opacity-80"
                />
                <span className="font-medium">{chargesDetailsKeyMapping[key]}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-500">Aucune charge spécifique incluse.</p>
        )}
      </div>

      {nonIncludedChargesDetails.length ? (
        <div className="space-y-4">
          <h3 className="text-base font-semibold tracking-tight text-slate-600">Non inclus dans les charges</h3>
          <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
            {nonIncludedChargesDetails.map(([key]) => (
              <li key={`nonIncludedChargesDetails-${key}`} className="flex items-center gap-3.5 text-sm text-slate-400">
                <div className="relative flex h-5 w-5 shrink-0 items-center justify-center opacity-45">
                  <img
                    src={FEE_DETAILS_ICON_PUBLIC_PATH_MAP[key]}
                    alt=""
                    aria-hidden="true"
                    className="h-5 w-5 object-contain"
                  />
                  <span className="absolute h-[120%] rotate-45 border border-slate-400" />
                </div>
                <span className="line-through decoration-stone-300">{chargesDetailsKeyMapping[key]}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
