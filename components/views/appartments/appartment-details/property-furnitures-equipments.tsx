import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import { equipementKeyMapping, bedding, kitchen, furnishings } from '@/lib/utils';
import { Properties } from '@/services/client/properties-service';
import { useEffect, useState } from 'react';

export type PropertyFurnituresEquipmentsProps = {
  property: Properties['Row'];
};
export function PropertyFurnituresEquipments({ property }: PropertyFurnituresEquipmentsProps) {
  const [includedEquipement, setIncludedEquipement] = useState([]);
  const [nonIncludedEquipement, setNonIncludedEquipement] = useState([]);
  const [includedBedding, setIncludedBedding] = useState([]);
  const [nonIncludedBedding, setNonIncludedBedding] = useState([]);
  const [includedKitchen, setIncludedKitchen] = useState([]);
  const [nonIncludedKitchen, setNonIncludedKitchen] = useState([]);
  const [includedFurnishings, setIncludedFurnishings] = useState([]);
  const [nonIncludedFurnishings, setNonIncludedFurnishings] = useState([]);

  useEffect(() => {
    _initIncludedEquipement();
  }, [property]);

  async function _initIncludedEquipement() {
    const [_includedEquipement, _nonIncludedEquipement] = extractIncludedFurnitureAndEquipment('equipement');
    const [_includedBedding, _nonIncludedBedding] = extractIncludedFurnitureAndEquipment('bedding');
    const [_includedKitchen, _nonIncludedKitchen] = extractIncludedFurnitureAndEquipment('kitchen');
    const [_includedFurnishings, _nonIncludedFurnishings] = extractIncludedFurnitureAndEquipment('furnishings');

    setIncludedEquipement(_includedEquipement);
    setNonIncludedEquipement(_nonIncludedEquipement);
    setIncludedBedding(_includedBedding);
    setNonIncludedBedding(_nonIncludedBedding);
    setIncludedKitchen(_includedKitchen);
    setNonIncludedKitchen(_nonIncludedKitchen);
    setIncludedFurnishings(_includedFurnishings);
    setNonIncludedFurnishings(_nonIncludedFurnishings);
  }

  /**
   *
   * @param furnitureAndEquipmentKey key of the furniture and equipment
   * @returns [included, nonIncluded]
   */
  function extractIncludedFurnitureAndEquipment(
    furnitureAndEquipmentKey: string,
  ): [[string, boolean][], [string, boolean][]] {
    if (!property?.furniture_and_equipment?.[furnitureAndEquipmentKey]) {
      return [null, null];
    }

    const [included, nonIncluded] = Object.entries(
      property?.furniture_and_equipment?.[furnitureAndEquipmentKey],
    ).reduce(
      (acc, [key, value]) => {
        if (value === true) {
          acc[0].push([key, value]);
        } else {
          acc[1].push([key, value]);
        }
        return acc;
      },
      [[], []],
    );

    return [included, nonIncluded] as [[string, boolean][], [string, boolean][]];
  }

  return (
    <div className="property-furnitures-equipments">
      <Table>
        <TableBody className="border">
          <TableRow className="">
            <TableCell className="w-full space-y-3 border-b font-medium">
              <p>Équipement</p>
              <div className="flex flex-wrap items-center gap-3">
                {includedEquipement.map(([key, value]) => (
                  <p key={`includedEquipement-${key}`} className="font-semibold text-greenDK">
                    {equipementKeyMapping[key]}
                  </p>
                ))}
                {nonIncludedEquipement.map(([key, value]) => (
                  <p key={`nonIncludedEquipement-${key}`} className="font-semibold text-grayDK line-through">
                    {equipementKeyMapping[key]}
                  </p>
                ))}
              </div>
            </TableCell>
          </TableRow>
          <TableRow className="">
            <TableCell className="w-full space-y-3 border-b font-medium">
              <p>Couchage</p>
              <div className="flex flex-wrap items-center gap-3">
                {includedBedding.map(([key, value]) => (
                  <p key={`includedBedding-${key}`} className="font-semibold text-greenDK">
                    {bedding[key]}
                  </p>
                ))}
                {nonIncludedBedding.map(([key, value]) => (
                  <p key={`nonIncludedBedding-${key}`} className="font-semibold text-grayDK line-through">
                    {bedding[key]}
                  </p>
                ))}
              </div>
            </TableCell>
          </TableRow>
          <TableRow className="">
            <TableCell className="w-full space-y-3 border-b font-medium">
              <p>Cuisine</p>
              <div className="flex flex-wrap items-center gap-3">
                {includedKitchen.map(([key, value]) => (
                  <p key={`includedKitchen-${key}`} className="font-semibold text-greenDK">
                    {kitchen[key]}
                  </p>
                ))}
                {nonIncludedKitchen.map(([key, value]) => (
                  <p key={`nonIncludedKitchen-${key}`} className="font-semibold text-grayDK line-through">
                    {kitchen[key]}
                  </p>
                ))}
              </div>
            </TableCell>
          </TableRow>
          <TableRow className="">
            <TableCell className="w-full space-y-3 border-b font-medium">
              <p>Ameublement</p>
              <div className="flex flex-wrap items-center gap-3">
                {includedFurnishings.map(([key, value]) => (
                  <p key={`includedFurnishings-${key}`} className="font-semibold text-greenDK">
                    {furnishings[key]}
                  </p>
                ))}
                {nonIncludedFurnishings.map(([key, value]) => (
                  <p key={`nonIncludedFurnishings-${key}`} className="font-semibold text-grayDK line-through">
                    {furnishings[key]}
                  </p>
                ))}
              </div>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
