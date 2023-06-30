import { getAllUserPayments } from "@/services/PaymentsService";
import { useSession, useUser } from "@supabase/auth-helpers-react";
import { format } from "date-fns";
import { use, useEffect, useState } from "react";

export function PropertyFinances() {
  const user = useUser();

  const [allUserPayments, setAllUserPayments] = useState([]);

  useEffect(() => {
    if (!user?.id) {
      return;
    }

    fetchAllUserPayments();
  }, [user]);

  async function fetchAllUserPayments() {
    const _allUserPayments = await getAllUserPayments({ userId: user.id });

    // // console.log(_allUserPayments);
    setAllUserPayments(_allUserPayments);
  }

  return (
    <div>
      <div className="flex bg-[#E9ECEF] border border-grayDK font-semibold p-4 text-sm">
        <p className="w-full">Date</p>
        <p className="w-full">Montant</p>
        <p className="w-full">Status</p>
        <p className="w-full">Type</p>
        <p className="w-full">Note</p>
      </div>
      <div className="w-full">
        {allUserPayments.map((payment) => (
          <div className="flex gap-4 overflow-x-auto p-4 text-sm border-b">
            <p className="w-full">{format(new Date(payment.date), "yyyy/MM/dd")}</p>
            <p className="w-full">{payment.amount}€</p>
            <p className="w-full">{payment.status}</p>
            <p className="w-full">{payment.type}</p>
            <p className="w-full">{payment.note}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
