import { useEffect, useState } from "react";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/UI/table";

import { getOwnerGains } from "@/services/PaymentsService";

type Props = {
  user: any;
};

export function UserReceivedTransfers({ user }: Props) {
  const [gains, setGains] = useState<any[]>([]);

  useEffect(() => {
    if (!user) {
      return;
    }

    retrieveOwnerGains();
  }, [user]);

  async function retrieveOwnerGains() {
    const _gains: any = await getOwnerGains({ ownerId: user.id });

    if (!_gains) {
      return console.warn("No property retrieved");
    }

    for (let i = 0; i < _gains.length; i++) {
      const date = new Date(_gains[i].date.toString());
      const formattedDate = date.toLocaleDateString("fr-FR", { month: "2-digit", day: "2-digit", year: "numeric" });
      _gains[i].formattedDate = formattedDate;
    }

    setGains(_gains);
  }

  return (
    <div>
      <div className="space-y-3">
        <p className="">
          Vous pouvez trouver ci-dessous le détail des virements qui ont été effectués sur votre compte bancaire.
        </p>
        <Table>
          <TableHeader className="bg-gray-200 text-md">
            <TableRow className="hover:bg-gray-200">
              <TableHead className="font-semibold text-[#646464]">Date du virement</TableHead>
              <TableHead className="font-semibold text-[#646464]">Montant</TableHead>
              <TableHead className="font-semibold text-[#646464]">Type</TableHead>
              <TableHead className="font-semibold text-[#646464]">Compte bénéficiaire</TableHead>
              <TableHead className="font-semibold text-[#646464]">Description</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {gains.map((gain: any, i) => (
              <TableRow className="hover:bg-gray-50" key={`gain-${gain.type}-${gain.formattedDate}`}>
                <TableCell className="font-semibold">{gain.formattedDate}</TableCell>
                <TableCell>{gain.amount}€</TableCell>
                <TableCell>{gain.type}</TableCell>
                <TableCell>{gain.status}</TableCell>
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
