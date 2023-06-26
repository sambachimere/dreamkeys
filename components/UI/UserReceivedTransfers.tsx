import { useEffect, useState } from "react";

import { getOwnerGains } from "@/services/PaymentsService";

type Props = {
  session: any;
};

export function UserReceivedTransfers({ session }: Props) {
  const [gains, setGains] = useState([]);

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }

    console.log("user id: ", session.user.id);

    retrieveOwnerGains();
  }, [session]);

  async function retrieveOwnerGains() {
    const _gains: any[] = await getOwnerGains({ ownerId: session.user.id });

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
      {gains.length > 0 ? (
        <>
          {/* <div className="shadow-[0_10px_20px_#0066511a] w-full p-4"> */}
          <div className="w-full p-4">
            <div className="flex bg-[#E9ECEF] border border-grayDK font-semibold p-4 text-sm">
              <p className="w-full">Date</p>
              <p className="w-full">Montant</p>
              <p className="w-full">Status</p>
              <p className="w-full">Type</p>
              <p className="w-full">Note</p>
            </div>
          </div>
          <div className="w-full px-4">
            {gains.map((gain, i) => (
              <div className="flex gap-4 overflow-x-auto p-4 text-sm border-b" key={`${gain.date}-${i}`}>
                <p className="w-full">{gain.formattedDate}</p>
                <p className="w-full">{gain.amount}€</p>
                <p className="w-full">{gain.status}</p>
                <p className="w-full">{gain.type}</p>
                <p className="w-full">{gain.note}</p>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div>
          <p>Aucun virement reçu à ce jour.</p>
        </div>
      )}
    </div>
  );
}
