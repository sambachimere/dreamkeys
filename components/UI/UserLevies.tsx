import { useEffect, useState } from "react";

import { getOwnerSpendings } from "@/services/PaymentsService";

type Props = {
  session: any;
};

export function UserLevies({ session }: Props) {
  const [spendings, setSpendings] = useState([]);

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }

    console.log("user id: ", session.user.id);

    retrieveOwnerSpendings();
  }, [session]);

  async function retrieveOwnerSpendings() {
    const _spendings: any[] = await getOwnerSpendings({ ownerId: session.user.id });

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
      {spendings.length > 0 ? (
        <>
          <div className="shadow-[0_10px_20px_#0066511a] w-full p-4">
            <div className="flex bg-[#E9ECEF] border border-grayDK font-semibold p-4 text-sm">
              <p className="w-full">Date</p>
              <p className="w-full">Montant</p>
              <p className="w-full">Status</p>
              <p className="w-full">Type</p>
              <p className="w-full">Note</p>
            </div>
          </div>
          <div className="w-full px-4">
            {spendings.map((spending, i) => (
              <div className="flex gap-4 overflow-x-auto p-4 text-sm border-b" key={`${spending.date}-${i}`}>
                <p className="w-full">{spending.formattedDate}</p>
                <p className="w-full">{spending.amount}€</p>
                <p className="w-full">{spending.status}</p>
                <p className="w-full">{spending.type}</p>
                <p className="w-full">{spending.note}</p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div>
          <p>Aucun prélèvement à ce jour.</p>
        </div>
      )}
    </div>
  );
}
