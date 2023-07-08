import { ReactElement, useEffect, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

import { PropertyManagerInfosForm } from "@/components/Properties/Transfer/PropertyManagerInfosForm";
import {
  PropertyManagerTypes,
  fakeProperties,
  propertyManagerTypesData,
  agencyMandateCancellationStepsData,
  whenToContactPreviousAgencyData,
  INTIAL_PROPERTY_MANAGEMENT_TRANSFER_FORM_DATA,
  whenToTerminateCurrentMandateData,
  PropertyManagementTransferForm,
} from "@/utils/PropertyManagementTransferUtils";
import { MandatesTermination } from "@/components/Properties/Transfer/MandatesTermination";
import { SendingDocuments } from "@/components/Properties/Transfer/SendingDocuments";
import OwnerBaseLayout from "@/components/UI/OwnerBaseLayout";
import { NextPageWithLayout } from "@/pages/_app";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import { useSession } from "@supabase/auth-helpers-react";

type Props = {};

const TransferPage: NextPageWithLayout = ({}: Props) => {
  const [fetchUserPropertyById, propertyManagementTransferForm, setPropertyManagementTransferForm] = usePropertiesStore(
    (state) => [state.fetchUserPropertyById, state.propertyManagementTransferForm, state.setPropertyManagementTransferForm]
  );
  const router = useRouter();
  const session = useSession();

  useEffect(() => {
    if (!session) {
      return;
    }

    if (!router.query.property_id) return;

    fetchUserPropertyById({
      userId: session.user.id,
      propertyId: Number(router.query.property_id),
    });
  }, [session, router]);

  function handleSubmit(e) {
    e.preventDefault();
    console.log("propertyManagementTransferForm: ", propertyManagementTransferForm);
  }

  return (
    <div className="mb-36 space-y-10">
      <div className="space-y-3 m-5">
        <Link href={`/user/owner/properties/${router.query.property_id}`} className="text-grayDK">
          ← Revenir au détail de ma propriété
        </Link>
        <h1 className="text-3xl sm:text-5xl font-semibold">Transfert de gestion</h1>

        <PropertyManagerInfosForm />
        <hr />
        <MandatesTermination />
        <hr />
        <SendingDocuments />
      </div>

      <div className="z-50 fixed bottom-0 left-0 lg:left-72 bg-white border-t w-full h-20 sm:h-28 flex items-center pl-5 sm:pl-10">
        <button onClick={handleSubmit} className="px-4 py-2 bg-greenDK text-white rounded-full">
          Enregistrer mes informations
        </button>
      </div>
    </div>
  );
};

TransferPage.getLayout = function getLayout(page: ReactElement) {
  return <OwnerBaseLayout>{page}</OwnerBaseLayout>;
};

export default TransferPage;
