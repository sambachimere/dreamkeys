"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/components/ui/use-toast";

import { PaymentStatus, PaymentTypes } from "@/types/database/payment";

import { formatCurrency } from "@/lib/formatters";
import { trimPropertiesRelations } from "@/lib/properties/properties-utils";
import { cn, formatDate } from "@/lib/utils";

import { Payments, createPaymentAdmin, deletePaymentAdmin } from "@/services/client/payments-service";
import { Properties } from "@/services/client/properties-service";

const INITIAL_PAYMENT = {
  date: new Date().toISOString(),
  amount: 0,
  beneficiary_account: null,
  type: PaymentTypes.MONTHLY_PAYMENT,
  note: "",
};

function formatPaymentTypeLabel(type?: string | null) {
  if (!type) return "—";
  if (type === "Etat des lieux") return "État des lieux";
  return type;
}

export function AdminPropertyFinances({ profile, property, payments, validatedApplication, mandate }) {
  const router = useRouter();
  const { toast } = useToast();

  const [paymentsStatus, setPaymentsStatus] = useState({
    status: property?.monthly_payment_status?.status || PaymentStatus.DONE,
    note: property?.monthly_payment_status?.note || "",
  });
  const [beneficiary, setBeneficiary] = useState<"owner" | "dreamkeys">("owner");
  const [payment, setPayment] = useState<Payments["Row"]>(INITIAL_PAYMENT as Payments["Row"]);
  const [paymentsData, setPaymentsData] = useState<any[]>(Array.isArray(payments) ? payments : []);
  const [savingStatus, setSavingStatus] = useState(false);
  const [creatingPayment, setCreatingPayment] = useState(false);

  const handleDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = event.target.value;
    if (!newDate) return;
    setPayment((prevPayment) => ({
      ...prevPayment,
      date: new Date(newDate).toISOString(),
    }));
  };

  async function handleCreatePayment() {
    setCreatingPayment(true);
    try {
      const created = await createPaymentAdmin({
        payment: {
          ...payment,
          property_id: property.property_id,
          application_id: validatedApplication?.application_id,
          tenant_file_id: validatedApplication?.tenant_file_id,
          sender: beneficiary !== "owner" ? profile?.profile_id : null,
          receiver: beneficiary === "owner" ? profile?.profile_id : null,
          beneficiary_account:
            beneficiary === "owner"
              ? { account_owner: `${profile?.first_name || ""} ${profile?.last_name || ""}`.trim(), iban: mandate?.iban || "" }
              : { account_owner: "DreamKeys", iban: "FR7630004000031234567890143", bic: "BNPAFRPPXXX" },
        },
      });

      setPaymentsData((prevPayments) => [...prevPayments, created as Payments["Row"]]);
      toast({
        title: "Paiement enregistré",
        description: "Le mouvement financier a été ajouté au dossier.",
      });
      setPayment(INITIAL_PAYMENT as Payments["Row"]);
    } catch (error) {
      console.error(error);
      toast({
        title: "Erreur",
        description: "Impossible d'enregistrer ce paiement. Veuillez réessayer.",
        variant: "destructive",
      });
    } finally {
      setCreatingPayment(false);
    }
  }

  async function handleDeletePayment(paymentId: number) {
    try {
      await deletePaymentAdmin({ paymentId });
      setPaymentsData((prevPayments) => prevPayments.filter((item) => item.payment_id !== paymentId));
      toast({
        title: "Paiement supprimé",
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "Erreur",
        description: "Impossible de supprimer ce paiement. Veuillez réessayer.",
        variant: "destructive",
      });
    }
  }

  async function updateProperty() {
    setSavingStatus(true);
    try {
      const trimmedProperty: Properties["Update"] = {
        ...trimPropertiesRelations(property),
        monthly_payment_status: paymentsStatus,
      };

      const res = await fetch("/api/admin/update-property", {
        method: "POST",
        headers: new Headers({ "Content-Type": "application/json" }),
        credentials: "same-origin",
        body: JSON.stringify({ property: trimmedProperty }),
      });

      if (!res.ok) {
        throw new Error(res.statusText || "Erreur de mise à jour");
      }

      router.refresh();
      toast({
        title: "Statut des paiements mis à jour",
      });
    } catch (error) {
      console.error("updateProperty error:", error);
      toast({
        title: "Erreur lors de la mise à jour",
        description: (error as Error)?.message || "Veuillez réessayer.",
        variant: "destructive",
      });
    } finally {
      setSavingStatus(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Monthly payment status */}
      <section className="space-y-4 rounded-xl border border-slate-200/80 bg-white p-6 shadow-surface">
        <div>
          <h2 className="text-base font-semibold text-darkBlueDK">Statut des paiements mensuels</h2>
          <p className="text-xs text-slate-500">Suivi de l&apos;encaissement du loyer pour le mois en cours.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
            {Object.values(PaymentStatus).map((status) => {
              const active = paymentsStatus.status === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setPaymentsStatus((curr) => ({ ...curr, status }))}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                    active ? "bg-white text-darkBlueDK shadow-sm" : "text-slate-600 hover:text-darkBlueDK",
                  )}
                >
                  {status}
                </button>
              );
            })}
          </div>

          <label htmlFor="admin-payment-status-note" className="sr-only">
            Note de suivi
          </label>
          <input
            id="admin-payment-status-note"
            className="h-9 min-w-[240px] flex-1 rounded-lg border border-slate-200 bg-white px-3 text-base text-darkBlueDK focus:border-darkBlueDK focus:outline-none focus:ring-1 focus:ring-darkBlueDK md:text-sm"
            type="text"
            name="payment-status-note"
            placeholder="Note de suivi (ex. : virement reçu le 05/03)"
            value={paymentsStatus.note || ""}
            onChange={(e) => setPaymentsStatus((curr) => ({ ...curr, note: e.target.value }))}
          />

          <Button
            type="button"
            size="sm"
            disabled={savingStatus}
            onClick={updateProperty}
            className="h-9 rounded-lg bg-darkBlueDK px-4 text-xs font-medium text-white hover:bg-darkBlueDK/90"
          >
            {savingStatus ? "Enregistrement…" : "Mettre à jour"}
          </Button>
        </div>
      </section>

      {/* Create payment */}
      <section className="space-y-4 rounded-xl border border-slate-200/80 bg-white p-6 shadow-surface">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-darkBlueDK">Ajouter un mouvement</h2>
            <p className="text-xs text-slate-500">Enregistrez un versement propriétaire ou un prélèvement DreamKeys.</p>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setBeneficiary("owner")}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                beneficiary === "owner" ? "bg-white text-darkBlueDK shadow-sm" : "text-slate-600 hover:text-darkBlueDK",
              )}
            >
              Bénéficiaire : {profile?.first_name} {profile?.last_name}
            </button>
            <button
              type="button"
              onClick={() => setBeneficiary("dreamkeys")}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                beneficiary === "dreamkeys"
                  ? "bg-white text-darkBlueDK shadow-sm"
                  : "text-slate-600 hover:text-darkBlueDK",
              )}
            >
              Bénéficiaire : DreamKeys
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-2 lg:grid-cols-[150px_130px_190px_1fr_auto]">
          <div className="space-y-1.5">
            <label htmlFor="admin-payment-date" className="text-xs font-medium text-slate-600">
              Date
            </label>
            <input
              id="admin-payment-date"
              type="date"
              value={payment.date.split("T")[0]}
              onChange={handleDateChange}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-base text-darkBlueDK focus:border-darkBlueDK focus:outline-none focus:ring-1 focus:ring-darkBlueDK md:text-sm"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-payment-amount" className="text-xs font-medium text-slate-600">
              Montant (€)
            </label>
            <input
              id="admin-payment-amount"
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-base tabular-nums text-darkBlueDK focus:border-darkBlueDK focus:outline-none focus:ring-1 focus:ring-darkBlueDK md:text-sm"
              min="0"
              type="number"
              name="amount"
              placeholder="1200"
              value={payment.amount || ""}
              onChange={(e) => setPayment((curr) => ({ ...curr, amount: Number(e.target.value) }))}
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-600">Type</label>
            <Select
              value={payment.type}
              onValueChange={(value) => setPayment({ ...payment, type: value as PaymentTypes })}
            >
              <SelectTrigger className="h-10 w-full rounded-lg border-slate-200 bg-white text-sm">
                <SelectValue placeholder="Choisir un type" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {Object.values(PaymentTypes).map((type) => (
                    <SelectItem key={type} value={type}>
                      {formatPaymentTypeLabel(type)}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="admin-payment-note" className="text-xs font-medium text-slate-600">
              Note
            </label>
            <input
              id="admin-payment-note"
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-base text-darkBlueDK focus:border-darkBlueDK focus:outline-none focus:ring-1 focus:ring-darkBlueDK md:text-sm"
              type="text"
              name="note"
              placeholder="Libellé ou référence…"
              value={payment.note || ""}
              onChange={(e) => setPayment((curr) => ({ ...curr, note: e.target.value }))}
            />
          </div>

          <Button
            type="button"
            disabled={creatingPayment}
            onClick={handleCreatePayment}
            className="h-10 rounded-lg bg-darkBlueDK px-4 text-xs font-medium text-white hover:bg-darkBlueDK/90"
          >
            <Plus className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            {creatingPayment ? "Ajout…" : "Ajouter"}
          </Button>
        </div>
      </section>

      {/* Payment history table */}
      <section className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-surface">
        <div className="border-b border-slate-200/80 px-6 py-4">
          <h2 className="text-base font-semibold text-darkBlueDK">Historique des paiements</h2>
        </div>

        {paymentsData.length === 0 ? (
          <div className="px-6 py-10 text-center">
            <p className="text-sm font-medium text-darkBlueDK">Aucun paiement enregistré</p>
            <p className="mt-1 text-xs text-slate-500">
              Les versements de loyers et prélèvements de gestion apparaîtront ici.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50/70">
                  <TableHead className="text-xs font-semibold text-slate-600">Date</TableHead>
                  <TableHead className="text-xs font-semibold text-slate-600">Montant</TableHead>
                  <TableHead className="text-xs font-semibold text-slate-600">Bénéficiaire</TableHead>
                  <TableHead className="text-xs font-semibold text-slate-600">Type</TableHead>
                  <TableHead className="text-xs font-semibold text-slate-600">Note</TableHead>
                  <TableHead className="text-right text-xs font-semibold text-slate-600">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paymentsData.map((row) => (
                  <TableRow key={row.payment_id}>
                    <TableCell className="text-sm tabular-nums text-slate-600">{formatDate(row?.date)}</TableCell>
                    <TableCell className="text-sm font-semibold tabular-nums text-darkBlueDK">
                      {formatCurrency(row?.amount)}
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">
                      {row?.beneficiary_account?.account_owner === "DreamKeys"
                        ? "DreamKeys"
                        : row?.beneficiary_account?.iban || row?.beneficiary_account?.account_owner || "—"}
                    </TableCell>
                    <TableCell className="text-sm text-slate-600">{formatPaymentTypeLabel(row?.type)}</TableCell>
                    <TableCell className="text-sm text-slate-500">{row?.note || "—"}</TableCell>
                    <TableCell className="text-right">
                      <button
                        type="button"
                        onClick={() => handleDeletePayment(row.payment_id)}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Supprimer
                      </button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </section>
    </div>
  );
}

