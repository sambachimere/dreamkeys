import { useState, useEffect, ReactElement } from "react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/router";
import { useSession, useUser } from "@supabase/auth-helpers-react";
import { deleteProperties } from "@/services/PropertiesService";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/20/solid";
import { PencilSquareIcon, TrashIcon } from "@heroicons/react/24/outline";
import { Modal } from "@/components/UI/Modal/Modal";
import { UpdatePropertyForm } from "@/components/Properties/UpdatePropertyForm";
import { Tabs } from "@/components/UI/Tabs";
import { PropertyGeneral } from "@/components/Properties/PropertyGeneral";
import { PropertyFinances } from "@/components/Properties/PropertyFinance";
import { PropertyDocuments } from "@/components/Properties/PropertyDocuments";
import { SupportingDocuments } from "@/components/Properties/SupportingDocuments";
import { NextPageWithLayout } from "@/pages/_app";
import OwnerBaseLayout from "@/components/UI/OwnerBaseLayout";

const PropertyDetails: NextPageWithLayout = () => {
  const user = useUser();

  const router = useRouter();
  const { property_id } = router.query;

  const [showUpdatePropertyModal, setShowUpdatePropertyModal] = useState(false);
  const [selectedProperty, fetchUserPropertyById] = usePropertiesStore((state) => [
    state.selectedProperty,
    state.fetchUserPropertyById,
  ]);

  useEffect(() => {
    if (!user?.id || !property_id) {
      return;
    }

    initialLoad();
  }, [user, router.query]);

  async function initialLoad() {
    await fetchUserPropertyById({ userId: user.id, propertyId: Number(property_id) });
  }

  async function handleDeleteProperty() {
    const response = confirm("Êtes-vous sûr de vouloir supprimer ce bien ?");

    if (!response) {
      return;
    }

    try {
      await deleteProperties({ propertyId: selectedProperty.property_id });
      toast.success("Le bien a bien été supprimé");
    } catch (error) {
      console.error(error);
      toast.error("Une erreur est survenue lors de la suppression du bien");
    }
  }

  const tabsData = [
    {
      label: "Général",
      content: <PropertyGeneral />,
    },
    {
      label: "Justificatifs",
      content: <SupportingDocuments />,
    },
    {
      label: "Finances",
      content: <PropertyFinances />,
    },
    {
      label: "Documents",
      content: <PropertyDocuments />,
    },
  ];

  return (
    <div className="m-4">
      <header className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <h2 className="text-4xl">Détails de ma propriété</h2>

        <div className="flex items-center gap-8">
          <button onClick={() => setShowUpdatePropertyModal(true)}>
            <PencilSquareIcon className="w-7 text-grayDK hover:text-greenDK" />
          </button>
          <button onClick={() => handleDeleteProperty()}>
            <TrashIcon className="w-7 text-grayDK hover:text-greenDK" />
          </button>
        </div>
      </header>

      {/* Document Update Modal */}
      <Modal
        showModal={showUpdatePropertyModal}
        setShowModal={setShowUpdatePropertyModal}
        className="sm:w-1/2 h-4/5 sm:h-fit overflow-y-auto flex flex-col gap-8 p-4 bg-white shadow-shadowDK border rounded-md"
      >
        <UpdatePropertyForm
          cancelCallback={() => setShowUpdatePropertyModal(false)}
          confirmCallback={async () => {
            await initialLoad();
            setShowUpdatePropertyModal(false);
          }}
        />
      </Modal>

      <div>
        <div className="flex flex-wrap items-center py-3">
          <Link href="/user/owner/properties">
            <p className="text-md sm:text-2xl text-[#24b47e] underline">Tous mes biens</p>
          </Link>
          <ChevronRightIcon className="w-7 h-7 text-[#24b47e]" />
          <h2 className="text-md sm:text-2xl text-greenDK">{selectedProperty?.address}</h2>
        </div>
        <h3 className="tex-md sm:text-xl">
          {selectedProperty?.surface} m² - {selectedProperty?.price}€ / mois
        </h3>
      </div>

      <div className="pt-4">
        <Tabs tabsData={tabsData} />
      </div>
    </div>
  );
};

PropertyDetails.getLayout = function getLayout(page: ReactElement) {
  return <OwnerBaseLayout>{page}</OwnerBaseLayout>;
};

export default PropertyDetails;
