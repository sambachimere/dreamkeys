import { useEffect, useState } from "react";

import { getOwnerSpendings } from "@/services/client/payments-service";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/utils";

type Props = {
  user: any;
  spendings: any[];
};

export function OwnerLevies({ user, spendings }: Props) {
  return (
    <div>
      <div className="space-y-3">
        <p className="">
          Vous pouvez trouver ci-dessous le détail des prélèvements qui ont été effectués sur votre compte bancaire.
        </p>
        <Table>
          <TableHeader className="text-md bg-gray-200">
            <TableRow className="hover:bg-gray-200">
              <TableHead className="font-semibold text-[#646464]">Date</TableHead>
              <TableHead className="font-semibold text-[#646464]">Montant</TableHead>
              <TableHead className="font-semibold text-[#646464]">Type</TableHead>
              <TableHead className="font-semibold text-[#646464]">Note</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {spendings.map((spending: any, i) => (
              <TableRow className="hover:bg-gray-50" key={`spending-${spending.type}-${spending.formattedDate}`}>
                <TableCell className="font-semibold">{formatDate(spending.date)}</TableCell>
                <TableCell>{spending.amount}€</TableCell>
                <TableCell>{spending.type}</TableCell>
                <TableCell>{spending.note}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {spendings.length === 0 && <p className="ml-4">Il n'y a pas encore eu de prélèvement sur votre compte</p>}
      </div>
    </div>
  );
}
