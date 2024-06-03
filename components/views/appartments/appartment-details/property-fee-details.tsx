import { FEE_DETAILS_ICON_PUBLIC_PATH_MAP } from "@/lib/properties/fee-details-icons/fee-details-icon";
import { chargesDetailsKeyMapping } from "@/lib/utils";
import { Properties } from "@/services/client/properties-service";
import { PropertyChargesDetails } from "@/types/database/Properties/PropertyChargesDetails";

export type PropertyFeeDetailsProps = {
  property: Properties["Row"];
};
export function PropertyFeeDetails({ property }: PropertyFeeDetailsProps) {
  const propertyChargesDetails = property?.charges_details as PropertyChargesDetails;
  const includedChargesDetails = Object.entries(propertyChargesDetails).filter(
    ([_, value]) => value === true, //
  );
  const nonIncludedChargesDetails = Object.entries(propertyChargesDetails).filter(
    ([_, value]) => value === false || value === null,
  );

  return (
    <div className="property-fee-details">
      <div className="mb-8">
        <h3 className="mb-5 ml-8 text-xl font-bold text-black">Inclus dans les charges</h3>
        {/* <div className="grid h-fit min-h-fit grid-cols-2 flex-col flex-wrap gap-5 py-2 sm:flex sm:max-h-[32vh]"> */}
        <div className="flex flex-wrap gap-5">
          {includedChargesDetails.length ? (
            includedChargesDetails.map(([key]) => (
              <div key={`includedChargesDetails-${key}`} className="flex w-[calc(50%-1.25rem)] items-center gap-2">
                <img
                  src={FEE_DETAILS_ICON_PUBLIC_PATH_MAP[key]}
                  alt={FEE_DETAILS_ICON_PUBLIC_PATH_MAP[key]}
                  className="h-6 min-h-6 w-6 min-w-6 object-contain"
                />
                <p>{chargesDetailsKeyMapping[key]}</p>
              </div>
            ))
          ) : (
            <p className="ml-8 text-gray-500">Aucune charge incluse</p>
          )}
        </div>
      </div>

      {nonIncludedChargesDetails.length ? (
        <div className="mb-8">
          <h3 className="mb-5 ml-8 text-xl font-bold text-black">Non inclus dans les charges</h3>
          {/* <div className="grid h-fit min-h-fit grid-cols-2 flex-col flex-wrap gap-5 py-2 sm:flex sm:max-h-[32vh]"> */}
          <div className="flex flex-wrap gap-5">
            {nonIncludedChargesDetails.map(([key]) => (
              <div key={`nonIncludedChargesDetails-${key}`} className="flex w-[calc(50%-1.25rem)] items-center gap-2">
                <div className="relative flex h-6 min-h-6 w-6 min-w-6 items-center justify-center">
                  <img
                    src={FEE_DETAILS_ICON_PUBLIC_PATH_MAP[key]}
                    alt={FEE_DETAILS_ICON_PUBLIC_PATH_MAP[key]}
                    className="absolute left-0 top-0 h-6 min-h-6 w-6 min-w-6 object-contain"
                  />
                  <span className="z-10 h-[130%] rotate-45 border border-[rgb(47,46,45)]"></span>
                </div>
                <p>{chargesDetailsKeyMapping[key]}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
