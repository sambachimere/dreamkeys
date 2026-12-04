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
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {includedChargesDetails.map(([key]) => (
              <div
                key={`includedChargesDetails-${key}`}
                className="flex items-center gap-3 rounded-xl border border-stone-200/70 bg-white px-4 py-3 text-sm font-medium text-darkBlueDK"
              >
                <img
                  src={FEE_DETAILS_ICON_PUBLIC_PATH_MAP[key]}
                  alt=""
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 object-contain opacity-85"
                />
                <span>{chargesDetailsKeyMapping[key]}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500">Aucune charge spécifique incluse.</p>
        )}
      </div>

      {nonIncludedChargesDetails.length ? (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold tracking-tight text-darkBlueDK">Non inclus dans les charges</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {nonIncludedChargesDetails.map(([key]) => (
              <div
                key={`nonIncludedChargesDetails-${key}`}
                className="flex items-center gap-3 rounded-xl border border-stone-200/60 bg-stone-50/70 px-4 py-3 text-sm text-slate-500"
              >
                <div className="relative flex h-5 w-5 shrink-0 items-center justify-center opacity-55">
                  <img
                    src={FEE_DETAILS_ICON_PUBLIC_PATH_MAP[key]}
                    alt=""
                    aria-hidden="true"
                    className="h-5 w-5 object-contain"
                  />
                  <span className="absolute h-[120%] rotate-45 border border-slate-500" />
                </div>
                <span>{chargesDetailsKeyMapping[key]}</span>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
