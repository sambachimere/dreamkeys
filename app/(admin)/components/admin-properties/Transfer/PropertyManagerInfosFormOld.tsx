import { PropertyManagerTypes } from "@/lib/PropertyManagementTransferUtils";
import { SelectableCard } from "../../../../../components/UI/SelectableCard";
import { AgencyForm } from "./AgencyForm";

export function PropertyManagerInfosForm({
  propertyManagerTypes,
  currentPropertyManagementTransferForm,
  handleChange,
  handleOnSelectableCardClick,
}) {
  return (
    <div>
      <div className="py-10 space-y-5">
        <div className="flex items-center gap-3 text-xl sm:text-2xl text-greenDK">
          <div className="border border-greenDK h-10 sm:h-14 w-10 sm:w-14 rounded-full flex items-center justify-center">
            <p>1</p>
          </div>
          <p>Gestion actuelle de votre bien</p>
        </div>
        <p className="font-semibold sm:leading-none">
          Pour le bien que vous souhaitez confier à DreamKeys, est-ce que vous le gérez vous-même ou est-ce que vous passez par
          une agence ?
        </p>
        <div className="grid sm:grid-cols-2 gap-5 sm:gap-10">
          {propertyManagerTypes.map((propertyManagerType) => (
            <SelectableCard
              key={propertyManagerType.id}
              handleOnCardClick={() => handleOnSelectableCardClick("propertyManagerType", propertyManagerType.id)}
              name={propertyManagerType.name}
              selected={propertyManagerType.selected}
              SVGWidth={propertyManagerType.SVGWidth}
            >
              {propertyManagerType.selected ? propertyManagerType.selectedSVG : propertyManagerType.SVG}
            </SelectableCard>
          ))}
        </div>
      </div>

      {currentPropertyManagementTransferForm.property_manager_type === PropertyManagerTypes.AGENCY && (
        <div className="pb-10">
          <AgencyForm currentPropertyManagementTransferForm={currentPropertyManagementTransferForm} handleChange={handleChange} />
        </div>
      )}
    </div>
  );
}
