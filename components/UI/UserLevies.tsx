import { useEffect, useState } from "react";

import { getOwnerSpendings } from "@/services/PaymentsService";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/UI/table";

type Props = {
  user: any;
};

export function UserLevies({ user }: Props) {
  const [spendings, setSpendings] = useState<any[]>([]);

  useEffect(() => {
    if (!user) {
      return;
    }

    // console.log("user id: ", user.id);

    retrieveOwnerSpendings();
  }, [user]);

  async function retrieveOwnerSpendings() {
    const _spendings: any = await getOwnerSpendings({ ownerId: user.id });

    if (!_spendings) {
      return console.warn("No property retrieved");
    }

    for (let i = 0; i < _spendings.length; i++) {
      const date = new Date(_spendings[i].date.toString());
      const formattedDate = date.toLocaleDateString("en-US", { month: "2-digit", day: "2-digit", year: "numeric" });
      _spendings[i].formattedDate = formattedDate;
    }

    setSpendings(_spendings);
  }

  return (
    <div>
      <div className="space-y-3">
        <p className="">
          Vous pouvez trouver ci-dessous le détail des prélèvements qui ont été effectués sur votre compte bancaire.
        </p>
        <Table>
          <TableHeader className="bg-gray-200 text-md">
            <TableRow className="hover:bg-gray-200">
              <TableHead className="font-semibold text-[#646464]">Date du prélèvement</TableHead>
              <TableHead className="font-semibold text-[#646464]">Montant</TableHead>
              <TableHead className="font-semibold text-[#646464]">Type</TableHead>
              <TableHead className="font-semibold text-[#646464]">Description</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {spendings.map((spending: any, i) => (
              <TableRow className="hover:bg-gray-50" key={`spending-${spending.type}-${spending.formattedDate}`}>
                <TableCell className="font-semibold">{spending.formattedDate}</TableCell>
                <TableCell>{spending.amount}€</TableCell>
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
