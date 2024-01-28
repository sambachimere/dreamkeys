"use client";

import { useState } from "react";
// import { useSession, useUser } from "@supabase/auth-helpers-react";

import { Payments, createPaymentAdmin, deletePaymentAdmin } from "@/services/client/payments-service";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/UI/table";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/UI/select";
import { PaymentTypes, PaymentStatus } from "@/types/database/Payment";
import { classNames } from "@/lib/classNames";
import { useToast } from "@/components/UI/use-toast";
import { formatDate } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { trimPropertiesRelations } from "@/lib/properties/properties-utils";
import { Properties } from "@/services/client/properties-service";

const INITIAL_PAYMENT = {
  date: new Date().toISOString(),
  amount: 0,
  beneficiary_account: null,
  type: PaymentTypes.MONTHLY_PAYMENT,
  note: "",
};

export function AdminPropertyFinances({ session, profile, property, payments, validatedApplication, mandate }) {
  const router = useRouter();
  const { toast } = useToast();

  const [paymentsStatus, setPaymentsStatus] = useState({
    status: PaymentStatus.DONE,
    note: property.monthly_payment_status.note || "",
  });
  const [beneficiary, setBeneficiary] = useState<"owner" | "dreamkeys">("owner");
  const [payment, setPayment] = useState<Payments["Row"]>(INITIAL_PAYMENT as Payments["Row"]);
  // const [paymentsData, setPaymentsData] = useState<Payments["Row"][]>(payments);
  const [paymentsData, setPaymentsData] = useState(payments);

  const handleDateChange = (event) => {
    const newDate = event.target.value;
    setPayment((prevPayment) => ({
      ...prevPayment,
      date: new Date(newDate).toISOString(),
    }));
  };

  async function handleCreatePayment() {
    try {
      const _payment = await createPaymentAdmin({
        payment: {
          ...payment,
          property_id: property.property_id,
          application_id: validatedApplication?.application_id,
          tenant_file_id: validatedApplication?.tenant_file_id,
          sender: beneficiary !== "owner" ? profile.profile_id : null,
          receiver: beneficiary === "owner" ? profile.profile_id : null,
          beneficiary_account:
            beneficiary === "owner"
              ? { account_owner: `${profile.first_name} ${profile.last_name}`, iban: mandate.iban }
              : { account_owner: "DreamKeys", iban: "FR7630004000031234567890143", bic: "BNPAFRPPXXX" },
        },
      });

      console.log("handleCreatePayment: ", _payment);

      setPaymentsData((prevPayments) => [...prevPayments, _payment as Payments["Row"]]);

      toast({
        title: "Paiement créé",
        description: "Le paiement a bien été créé",
      });

      setPayment(INITIAL_PAYMENT as Payments["Row"]);
    } catch (error) {
      console.error(error);
      toast({
        title: "Erreur",
        description: "Une erreur est survenue. Veuillez réessayer",
        variant: "orange",
      });
    }
  }

  async function handleDeletePayment(paymentId: number) {
    try {
      await deletePaymentAdmin({ paymentId });

      setPaymentsData((prevPayments) => prevPayments.filter((payment) => payment.payment_id !== paymentId));

      toast({
        title: "Paiement supprimé",
        description: "Le paiement a bien été supprimé",
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "Erreur",
        description: "Une erreur est survenue. Veuillez réessayer",
        variant: "orange",
      });
    }
  }

  async function updateProperty() {
    try {
      // setIsLoading(true);
      const _trimmedProperty: Properties["Update"] = {
        ...trimPropertiesRelations(property),
        monthly_payment_status: paymentsStatus,
      };

      // console.log("updateProperty", { _trimmedProperty });

      const res = await fetch("/api/admin/update-property", {
        method: "POST",
        headers: new Headers({ "Content-Type": "application/json" }),
        credentials: "same-origin",
        body: JSON.stringify({
          property: _trimmedProperty,
        }),
      });

      if (!res.ok) {
        console.log("Error in updateProperty", { res });
        throw Error(res.statusText);
      }

      const { updatedProperty } = await res.json();

      // console.log("updatedProperty", { updatedProperty });

      router.refresh();

      toast({
        title: "Statut des paiements mis à jour",
        description: "Le statut des paiements a bien été mis à jour",
      });
    } catch (error) {
      console.error("updateProperty error: ", error);
      return alert((error as Error)?.message);
    }
  }

  return (
    <div>
      <p className="text-md font-semibold mb-1">Statut des paiements mensuel:</p>
      <div className="flex items-center gap-4 text-sm pb-4 mb-4 border-b">
        {Object.values(PaymentStatus).map((status, i) => (
          <button
            key={`{status}-${i}`}
            className={classNames(
              "flex justify-center items-center gap-2 border hover:border-greenDK rounded-full px-4 py-2",
              paymentsStatus.status === status ? "border-greenDK text-greenDK" : "border-dashed border-gray-400"
            )}
            onClick={() => setPaymentsStatus((curr) => ({ ...curr, status }))}
          >
            {status}
          </button>
        ))}
        <input
          className="w-96 rounded-full border-grayDK px-5 text-sm"
          type="text"
          name="payment-status-note"
          placeholder="Appel effectué le 01/01/2023"
          value={paymentsStatus.note || ""}
          onChange={(e) => setPaymentsStatus((curr) => ({ ...curr, note: e.target.value }))}
        />
        <button
          onClick={updateProperty}
          className="text-greenDK font-bold border border-greenDK rounded-full px-4 py-2 hover:bg-greenDK hover:text-white  text-sm"
        >
          Mettre à jour le statut des paiements
        </button>
      </div>
      <p className="text-md font-semibold mb-1">Bénéficaire:</p>
      <div className="flex items-center gap-4 text-sm">
        <button
          className={classNames(
            "flex justify-center items-center gap-2 border hover:border-greenDK rounded-full px-4 py-2",
            beneficiary === "owner" ? "border-greenDK text-greenDK" : "border-dashed border-gray-400"
          )}
          onClick={() => setBeneficiary("owner")}
        >
          Propriétaire: {profile.first_name} {profile.last_name}
        </button>
        <button
          className={classNames(
            "flex justify-center items-center gap-2 border hover:border-greenDK rounded-full px-4 py-2",
            beneficiary === "dreamkeys" ? "border-greenDK text-greenDK" : "border-dashed border-gray-400"
          )}
          onClick={() => setBeneficiary("dreamkeys")}
        >
          DreamKeys
        </button>
      </div>
      <div className="font-medium flex flex-wrap items-end gap-4 md:gap-5 w-full border-b sm:border-b-0 sm:border-r my-4 md:my-5 text-md">
        <div className="space-y-2">
          <p className="">Date</p>
          <input type="date" value={payment.date.split("T")[0]} onChange={handleDateChange} className="rounded-full text-sm" />
        </div>
        <div className="space-y-2">
          <p>Montant</p>
          <div className="w-[100px] relative flex items-center">
            <input
              className="w-full rounded-full border-grayDK px-5 text-sm"
              min="0"
              type="number"
              name="amount"
              placeholder="1000"
              value={payment.amount || ""}
              onChange={(e) => setPayment((curr) => ({ ...curr, amount: Number(e.target.value) }))}
            />
            <p className="absolute left-[60px]">€</p>
          </div>
        </div>

        <div className="space-y-2">
          <p>Type</p>
          <Select value={payment.type} onValueChange={(value) => setPayment({ ...payment, type: value as PaymentTypes })}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Choisir un type" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {Object.values(PaymentTypes).map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <p>Note</p>
          <input
            className="w-72 rounded-full border-grayDK px-5 text-sm"
            type="text"
            name="note"
            placeholder="Note..."
            value={payment.note || ""}
            onChange={(e) => setPayment((curr) => ({ ...curr, note: e.target.value }))}
          />
        </div>

        <button
          onClick={handleCreatePayment}
          className="text-greenDK font-bold border border-greenDK rounded-full px-4 py-2 hover:bg-greenDK hover:text-white w-48 text-sm"
        >
          Ajouter un paiement
        </button>
      </div>
      <div className="w-full">
        {paymentsData.length === 0 ? (
          <p>Aucun paiement.</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow className="bg-[#E9ECEF] border border-grayDK">
                <TableHead className="text-sm font-semibold">Date</TableHead>
                <TableHead className="text-sm font-semibold">Montant</TableHead>
                <TableHead className="text-sm font-semibold">Compte bénéficiaire</TableHead>
                <TableHead className="text-sm font-semibold">Type</TableHead>
                <TableHead className="text-sm font-semibold">Note</TableHead>
                <TableHead className="text-sm font-semibold">Supprimer</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paymentsData.map((payment) => (
                <TableRow key={payment.payment_id}>
                  <TableCell>{formatDate(payment?.date)}</TableCell>
                  <TableCell>{payment?.amount}€</TableCell>
                  <TableCell>
                    {payment?.beneficiary_account?.account_owner === "DreamKeys"
                      ? "DreamKeys"
                      : payment?.beneficiary_account?.iban}
                  </TableCell>
                  <TableCell>{payment?.type}</TableCell>
                  <TableCell>{payment?.note}</TableCell>
                  <TableCell>
                    <button
                      onClick={() => handleDeletePayment(payment.payment_id)}
                      className="text-red-500 font-bold border border-red-500 rounded-full px-4 py-2 hover:bg-red-500 hover:text-white"
                    >
                      Supprimer
                    </button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
