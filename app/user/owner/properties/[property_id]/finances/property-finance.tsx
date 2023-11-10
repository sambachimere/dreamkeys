import { format } from "date-fns";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/UI/table";

export function PropertyFinances({ allPaymentsByProperty }) {
  return (
    <div>
      <div className="w-full">
        {allPaymentsByProperty.length === 0 ? (
          <p className="mt-4">Vous n'avez pas encore reçu de paiement.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-[#E9ECEF] border border-grayDK">
                <TableHead className="text-sm font-semibold">Date</TableHead>
                <TableHead className="text-sm font-semibold">Montant</TableHead>
                <TableHead className="text-sm font-semibold">Compte bénéficiaire</TableHead>
                <TableHead className="text-sm font-semibold">Type</TableHead>
                <TableHead className="text-sm font-semibold">Note</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allPaymentsByProperty.map((payment) => (
                <TableRow key={payment.payment_id}>
                  <TableCell>{format(new Date(payment?.date), "yyyy/MM/dd")}</TableCell>
                  <TableCell>{payment?.amount}€</TableCell>
                  <TableCell>{payment?.beneficiary_account?.account_owner}</TableCell>
                  <TableCell>{payment?.type}</TableCell>
                  <TableCell>{payment?.note}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
