import { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/UI/table";

import { getOwnerGains } from "@/services/client/PaymentsService";
import { formatDate } from "@/lib/utils";

type Props = {
  user: any;
  gains: any[];
};

export function OwnerReceivedTransfers({ user, gains }: Props) {
  return (
    <div>
      <div className="space-y-3">
        <p className="">
          Vous pouvez trouver ci-dessous le détail des virements qui ont été effectués sur votre compte bancaire.
        </p>
        <Table>
          <TableHeader className="bg-gray-200 text-md">
            <TableRow className="hover:bg-gray-200">
              <TableHead className="font-semibold text-[#646464]">Date</TableHead>
              <TableHead className="font-semibold text-[#646464]">Montant</TableHead>
              <TableHead className="font-semibold text-[#646464]">Type</TableHead>
              <TableHead className="font-semibold text-[#646464]">Compte bénéficiaire</TableHead>
              <TableHead className="font-semibold text-[#646464]">Note</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {gains.map((gain: any, i) => (
              <TableRow className="hover:bg-gray-50" key={`gain-${gain.type}-${gain.formattedDate}`}>
                <TableCell className="font-semibold">{formatDate(gain.date)}</TableCell>
                <TableCell>{gain.amount}€</TableCell>
                <TableCell>{gain.type}</TableCell>
                <TableCell>{gain?.beneficiary_account?.account_owner}</TableCell>
                <TableCell>{gain.note}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {gains.length === 0 && <p className="ml-4">Il n'y a pas encore eu de virement sur votre compte</p>}
      </div>
    </div>
  );
}
