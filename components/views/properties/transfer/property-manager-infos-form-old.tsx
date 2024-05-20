import { PropertyManagerTypes } from '@/lib/property-management-transfer-utils';
import { SelectableCard } from '@/components/ui/custom/selectable-card-legacy';
import { AgencyForm } from './agency-form';

export function PropertyManagerInfosForm({
  propertyManagerTypes,
  currentPropertyManagementTransferForm,
  handleChange,
  handleOnSelectableCardClick,
}) {
  return (
    <div>
      <div className="space-y-5 py-10">
        <div className="text-greenDK flex items-center gap-3 text-xl sm:text-2xl">
          <div className="border-greenDK flex h-10 w-10 items-center justify-center rounded-full border sm:h-14 sm:w-14">
            <p>1</p>
          </div>
          <p>Gestion actuelle de votre bien</p>
        </div>
        <p className="font-semibold sm:leading-none">
          Pour le bien que vous souhaitez confier à DreamKeys, est-ce que vous
          le gérez vous-même ou est-ce que vous passez par une agence ?
        </p>
        <div className="grid gap-5 sm:grid-cols-2 sm:gap-10">
          {propertyManagerTypes.map((propertyManagerType) => (
            <SelectableCard
              key={propertyManagerType.id}
              handleOnCardClick={() =>
                handleOnSelectableCardClick(
                  'propertyManagerType',
                  propertyManagerType.id,
                )
              }
              name={propertyManagerType.name}
              selected={propertyManagerType.selected}
              SVGWidth={propertyManagerType.SVGWidth}
            >
              {propertyManagerType.selected
                ? propertyManagerType.selectedSVG
                : propertyManagerType.SVG}
            </SelectableCard>
          ))}
        </div>
      </div>

      {currentPropertyManagementTransferForm.property_manager_type ===
        PropertyManagerTypes.AGENCY && (
        <div className="pb-10">
          <AgencyForm
            currentPropertyManagementTransferForm={
              currentPropertyManagementTransferForm
            }
            handleChange={handleChange}
          />
        </div>
      )}
    </div>
  );
}
