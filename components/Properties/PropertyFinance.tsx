import { useEffect, useState } from "react";
// import { useSession, useUser } from "@supabase/auth-helpers-react";
import { format } from "date-fns";

import { Payments, getAllUserPayments } from "@/services/PaymentsService";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/UI/table";

export function PropertyFinances({ session }) {
  // const user = useUser();

  const [allUserPayments, setAllUserPayments] = useState<Payments["Row"][]>([]);

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }

    fetchAllUserPayments();
  }, [session]);

  async function fetchAllUserPayments() {
    if (!session.user) {
      console.log("No active user");
      return;
    }

    const _allUserPayments = (await getAllUserPayments({ userId: session.user.id })) || [];

    console.log(_allUserPayments);

    if (_allUserPayments) {
      setAllUserPayments(_allUserPayments);
    }
  }

  return (
    <div>
      <div className="w-full">
        {allUserPayments.length === 0 ? (
          <p>Vous n'avez pas encore reçu de paiement.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-[#E9ECEF] border border-grayDK">
                <TableHead className="text-sm font-semibold">Date</TableHead>
                <TableHead className="text-sm font-semibold">Montant</TableHead>
                <TableHead className="text-sm font-semibold">Status</TableHead>
                <TableHead className="text-sm font-semibold">Type</TableHead>
                <TableHead className="text-sm font-semibold">Note</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {allUserPayments.map((payment) => (
                <TableRow key={payment.payment_id}>
                  <TableCell>{format(new Date(payment?.date), "yyyy/MM/dd")}</TableCell>
                  <TableCell>{payment?.amount}€</TableCell>
                  <TableCell>{payment?.status}</TableCell>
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
