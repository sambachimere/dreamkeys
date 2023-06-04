import { CreatePropertyForm } from "@/components/Properties/CreatePropertyForm";
import { PropertyCard } from "@/components/Properties/PropertyCard";
import { Loader } from "@/components/UI/Loader/Loader";
import { Modal } from "@/components/UI/Modal/Modal";
import { AuthGuard } from "@/layouts/AuthGuard";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import { MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/24/outline";
import { useSession } from "@supabase/auth-helpers-react";
import type { NextPage } from "next";
import { useEffect, useState } from "react";

const PropertiesPage: NextPage = () => {
  const session = useSession();
  const [userProperties, fetchUserProperties, isUserPropertiesLoading] = usePropertiesStore((state) => [
    state.userProperties,
    state.fetchUserProperties,
    state.isUserPropertiesLoading,
  ]);
  const [openCreatePropertyModal, setOpenCreatePropertyModal] = useState(false);

  useEffect(() => {
    if (!session?.user?.id) {
      return;
    }

    retrieveUserProperties();
  }, [session]);

  async function retrieveUserProperties() {
    if (!session?.user?.id) {
      console.warn("No active session");
      return;
    }

    fetchUserProperties({ userId: session.user.id });
  }

  return (
    <AuthGuard>
      <div className="p-4">
        <header className="mb-8">
          <h2 className="text-4xl">Information sur mes logements</h2>
        </header>

        <div className="mb-6">
          <button className="flex items-center gap-2" onClick={() => setOpenCreatePropertyModal(true)}>
            <div className="w-fit p-1 bg-orange-500 rounded-full text-white">
              <PlusIcon className="w-6" />
            </div>
            <p>Confier un logement en location ou gestion a Dreamkeys</p>
          </button>
        </div>

        <>
          <Modal
            showModal={openCreatePropertyModal}
            setShowModal={setOpenCreatePropertyModal}
            className="w-1/2 flex flex-col gap-8 p-4 bg-white shadow-shadowDK border rounded-md"
          >
            <CreatePropertyForm cancelCallback={() => setOpenCreatePropertyModal(false)} />
          </Modal>
        </>

        <div className="w-full grid grid-cols-2 gap-8 items-center">
          {/* Search filter */}
          <div className="flex items-center border border-gray-500 rounded-full overflow-hidden">
            <input className="w-full border-none outline-none focus:outline-none" type="text" placeholder="Rechercher..." />
            <button className="p-2 h-full">
              <MagnifyingGlassIcon className="w-6" />
            </button>
          </div>

          {/* Filter */}
          <div className="flex items-center gap-2">
            <label>Filtrer</label>

            {/* TODO implement filter & remake custom div based generic select component for better styling control */}
            <select className="border-none outline-none focus:outline-none cursor-pointer text-greenDK [&>*]:text-black [&>*]:p-4">
              <option value="all-user-properties">Tous mes biens</option>
              <option value="all-user-properties">Tous mes biens</option>
              <option value="all-user-properties">Tous mes biens</option>
              <option value="all-user-properties">Tous mes biens</option>
            </select>
          </div>
        </div>

        {/* Properties list */}
        <div className="flex flex-col gap-4 py-8">
          {isUserPropertiesLoading ? (
            <Loader />
          ) : (
            userProperties.map((property) => <PropertyCard key={property.property_id} property={property} />)
          )}
        </div>
      </div>
    </AuthGuard>
  );
};

export default PropertiesPage;
