"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";

import { PaymentTypes, PaymentStatus } from "@/types/database/payment";

import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/utils";
import { trimPropertiesRelations } from "@/lib/properties/properties-utils";

import { Properties } from "@/services/client/properties-service";
import { Payments, createPaymentAdmin, deletePaymentAdmin } from "@/services/client/payments-service";

const INITIAL_PAYMENT = {
  date: new Date().toISOString(),
  amount: 0,
  beneficiary_account: null,
  type: PaymentTypes.MONTHLY_PAYMENT,
  note: "",
};

export function AdminPropertyFinances({ profile, property, payments, validatedApplication, mandate }) {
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
      <p className="text-md mb-1 font-semibold">Statut des paiements mensuel:</p>
      <div className="mb-4 flex items-center gap-4 border-b pb-4 text-sm">
        {Object.values(PaymentStatus).map((status, i) => (
          <button
            key={`{status}-${i}`}
            className={cn(
              "flex items-center justify-center gap-2 rounded-full border px-4 py-2 hover:border-greenDK",
              paymentsStatus.status === status ? "border-greenDK text-greenDK" : "border-dashed border-gray-400",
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
          className="rounded-full border border-greenDK px-4 py-2 text-sm font-bold text-greenDK hover:bg-greenDK  hover:text-white"
        >
          Mettre à jour le statut des paiements
        </button>
      </div>
      <p className="text-md mb-1 font-semibold">Bénéficaire:</p>
      <div className="flex items-center gap-4 text-sm">
        <button
          className={cn(
            "flex items-center justify-center gap-2 rounded-full border px-4 py-2 hover:border-greenDK",
            beneficiary === "owner" ? "border-greenDK text-greenDK" : "border-dashed border-gray-400",
          )}
          onClick={() => setBeneficiary("owner")}
        >
          Propriétaire: {profile.first_name} {profile.last_name}
        </button>
        <button
          className={cn(
            "flex items-center justify-center gap-2 rounded-full border px-4 py-2 hover:border-greenDK",
            beneficiary === "dreamkeys" ? "border-greenDK text-greenDK" : "border-dashed border-gray-400",
          )}
          onClick={() => setBeneficiary("dreamkeys")}
        >
          DreamKeys
        </button>
      </div>
      <div className="text-md my-4 flex w-full flex-wrap items-end gap-4 border-b font-medium sm:border-b-0 sm:border-r md:my-5 md:gap-5">
        <div className="space-y-2">
          <p className="">Date</p>
          <input
            type="date"
            value={payment.date.split("T")[0]}
            onChange={handleDateChange}
            className="rounded-full text-sm"
          />
        </div>
        <div className="space-y-2">
          <p>Montant</p>
          <div className="relative flex w-[100px] items-center">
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
          <Select
            value={payment.type}
            onValueChange={(value) => setPayment({ ...payment, type: value as PaymentTypes })}
          >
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
          className="w-48 rounded-full border border-greenDK px-4 py-2 text-sm font-bold text-greenDK hover:bg-greenDK hover:text-white"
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
              <TableRow className="border border-grayDK bg-[#E9ECEF]">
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
                      className="rounded-full border border-red-500 px-4 py-2 font-bold text-red-500 hover:bg-red-500 hover:text-white"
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
