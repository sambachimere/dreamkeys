import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import { Properties } from '@/services/client/properties-service';

export type PropertyMeasurementProps = {
  property: Properties['Row'];
};
export function PropertyMeasurement({ property }: PropertyMeasurementProps) {
  return (
    <div className="property-measurement flex flex-col gap-4">
      <Table>
        <TableBody className="border">
          <TableRow className="bg-gray-50">
            <TableCell className="w-full space-y-3 border-b font-semibold text-greenDK">Son</TableCell>
          </TableRow>
          <TableRow className="flex flex-col items-center justify-between sm:flex-row">
            <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
              <p>Double Vitrage</p>
              <p className="font-semibold">{property?.measures?.['double_glazing'] ? 'Oui' : 'Non'}</p>
            </TableCell>
            <TableCell className="flex w-full items-center justify-between font-medium">
              <p>Intensité sonore fenêtres ouvertes</p>
              <p className="font-semibold">{property?.measures?.['sound_intensity_with_windows_open']} dB</p>
            </TableCell>
          </TableRow>
          <TableRow className="flex flex-col items-center justify-between sm:flex-row">
            <TableCell className="flex w-full items-center justify-between font-medium sm:border-r">
              <p>Intensité sonore fenêtres fermées</p>
              <p className="font-semibold">{property?.measures?.['sound_intensity_with_windows_closed']} dB</p>
            </TableCell>
            <TableCell className="hidden w-full items-center justify-between font-medium sm:flex"></TableCell>
          </TableRow>
        </TableBody>
      </Table>

      <Table>
        <TableBody className="border">
          <TableRow className="bg-gray-50">
            <TableCell className="w-full space-y-3 border-b font-semibold text-greenDK">Luminosité</TableCell>
          </TableRow>
          <TableRow className="flex flex-col items-center justify-between sm:flex-row">
            <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
              <p>Orientation principale</p>
              <p className="font-semibold">{property?.measures?.['main_orientation']}</p>
            </TableCell>
            <TableCell className="flex w-full items-center justify-between font-medium">
              <p>Nombre de fenêtres</p>

              <p className="font-semibold">{property?.measures?.['num_of_windows']}</p>
            </TableCell>
          </TableRow>
          <TableRow className="flex flex-col items-center justify-between sm:flex-row">
            <TableCell className="flex w-full items-center justify-between font-medium sm:border-r">
              <p>Appartement traversant</p>
              <p className="font-semibold">{property?.measures?.['openplan_apartment'] ? 'Oui' : 'Non'}</p>
            </TableCell>
            <TableCell className="hidden w-full items-center justify-between font-medium sm:flex"></TableCell>
          </TableRow>
        </TableBody>
      </Table>

      <Table>
        <TableBody className="border">
          <TableRow className="bg-gray-50">
            <TableCell className="w-full space-y-3 border-b font-semibold text-greenDK">Caractéristiques</TableCell>
          </TableRow>
          <TableRow className="flex flex-col items-center justify-between sm:flex-row">
            <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
              <p>Nature du vis-à-vis</p>
              <p className="font-semibold">{property?.measures?.['opposite_side_nature']}</p>
            </TableCell>
            <TableCell className="flex w-full items-center justify-between font-medium">
              <p>Hauteur sous plafond</p>
              <p className="font-semibold">{property?.measures?.['ceiling_height']} cm</p>
            </TableCell>
          </TableRow>
          <TableRow className="flex flex-col items-center justify-between sm:flex-row">
            <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
              <p>Distance au vis-à-vis</p>
              <p className="font-semibold">{property?.measures?.['distance_from_opposite_side']} m</p>
            </TableCell>
            <TableCell className="flex w-full items-center justify-between font-medium">
              <p>Étage</p>
              <p className="font-semibold">{property?.general_features?.['floor']}</p>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>

      <Table>
        <TableBody className="border">
          <TableRow className="bg-gray-50">
            <TableCell className="w-full space-y-3 border-b font-semibold text-greenDK">Humidité</TableCell>
          </TableRow>
          <TableRow className="flex flex-col items-center justify-between sm:flex-row">
            <TableCell className="flex w-full items-center justify-between font-medium sm:border-r">
              <p>Taux d'humidité</p>
              <p className="font-semibold">{property?.measures?.['humidity_level']} %</p>
            </TableCell>
            <TableCell className="hidden w-full items-center justify-between font-medium sm:flex"></TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
