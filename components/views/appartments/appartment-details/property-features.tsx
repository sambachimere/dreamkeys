import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import { Properties } from '@/services/client/properties-service';
import { PropertyGeneralFeatures } from '@/types/database/Properties/PropertyGeneralFeatures';

export type PropertyFeaturesProps = {
  property: Properties['Row'];
};
export function PropertyFeatures({ property }: PropertyFeaturesProps) {
  const generalFeatyres = property?.general_features as PropertyGeneralFeatures;

  return (
    <div className="property-features">
      <Table>
        <TableBody className="border">
          <TableRow className="flex flex-col items-center justify-between sm:flex-row">
            <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
              <p>Parking</p>
              <p className="font-semibold">{generalFeatyres?.parking ? 'Oui' : 'Non'}</p>
            </TableCell>
            <TableCell className="flex w-full items-center justify-between font-medium">
              <p>Colocation acceptée</p>
              <p className="font-semibold">{generalFeatyres?.roommate_accepted ? 'Oui' : 'Non'}</p>
            </TableCell>
          </TableRow>
          <TableRow className="flex flex-col items-center justify-between sm:flex-row">
            <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
              <p>Box / garage</p>
              <p className="font-semibold">{generalFeatyres?.garage ? 'Oui' : 'Non'}</p>
            </TableCell>
            <TableCell className="flex w-full items-center justify-between font-medium">
              <p>Étage</p>
              <p className="font-semibold">{generalFeatyres?.floor}</p>
            </TableCell>
          </TableRow>
          <TableRow className="flex flex-col items-center justify-between sm:flex-row">
            <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
              <p>Cave</p>
              <p className="font-semibold">{generalFeatyres?.cellar ? 'Oui' : 'Non'}</p>
            </TableCell>
            <TableCell className="flex w-full items-center justify-between font-medium">
              <p>Gardiennage</p>
              <p className="font-semibold">{generalFeatyres?.security ? 'Oui' : 'Non'}</p>
            </TableCell>
          </TableRow>
          <TableRow className="flex flex-col items-center justify-between sm:flex-row">
            <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
              <p>Honoraires de location</p>
              <p className="font-semibold">{generalFeatyres?.rental_fees} €</p>
            </TableCell>
            <TableCell className="flex w-full items-center justify-between font-medium">
              <p>Ascenseur</p>
              <p className="font-semibold">{generalFeatyres?.elevator ? 'Oui' : 'Non'}</p>
            </TableCell>
          </TableRow>
          <TableRow className="flex flex-col items-center justify-between sm:flex-row">
            <TableCell className="flex w-full items-center justify-between border-b font-medium sm:border-b-0 sm:border-r">
              <p>Durée du bail</p>
              <p className="font-semibold">{generalFeatyres?.lease_term} mois</p>
            </TableCell>
            <TableCell className="flex w-full items-center justify-between font-medium">
              <p>Dépôt de garantie</p>
              <p className="font-semibold">{generalFeatyres?.security_deposit} €</p>
            </TableCell>
          </TableRow>
          <TableRow className="flex flex-col items-center justify-between sm:flex-row">
            <TableCell className="flex w-full items-center justify-between font-medium sm:border-r">
              <p>Accessible PMR</p>
              <p className="font-semibold">{generalFeatyres?.PMR_accessible ? 'Oui' : 'Non'}</p>
            </TableCell>
            <TableCell className="hidden w-full items-center justify-between font-medium sm:flex">
              <p></p>
              <p className="font-semibold"></p>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
