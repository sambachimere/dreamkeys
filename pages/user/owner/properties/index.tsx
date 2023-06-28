import { ReactElement, useEffect, useState } from "react";
import type { NextPage } from "next";

import { CreatePropertyForm } from "@/components/Properties/CreatePropertyForm";
import { CreatePropertyModal } from "@/components/UI/Modal/CreatePropertyModal";
import { PropertyCard } from "@/components/Properties/PropertyCard";
import { Loader } from "@/components/UI/Loader/Loader";
import { Modal } from "@/components/UI/Modal/Modal";
import { AuthGuard } from "@/layouts/AuthGuard";
import { usePropertiesStore } from "@/stores/PropertiesStore";
import { MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/24/outline";
import { useSession } from "@supabase/auth-helpers-react";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/20/solid";
import OwnerBaseLayout from "@/components/UI/OwnerBaseLayout";
import { NextPageWithLayout } from "@/pages/_app";

const PropertiesPage: NextPageWithLayout = () => {
  const session = useSession();
  const [userProperties, fetchUserProperties, isUserPropertiesLoading] = usePropertiesStore((state) => [
    state.userProperties,
    state.fetchUserProperties,
    state.isUserPropertiesLoading,
  ]);
  const [openCreatePropertyModal, setOpenCreatePropertyModal] = useState(false);
  const [status, setStatus] = useState([
    {
      id: "toComplete",
      name: "À compléter",
      checked: false,
    },
  ]);
  const [displayStatus, setDisplayStatus] = useState(false);

  function handleStatusChange(e) {
    setStatus((prev) => {
      return prev.map((s) => {
        if (e.target.id === s.id) {
          return { ...s, checked: !s.checked };
        } else if (e.target.id === s.id) {
          return { ...s, checked: !s.checked };
        } else {
          return s;
        }
      });
    });
  }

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
            <p className="text-left">Confier un logement en location ou gestion a Dreamkeys</p>
          </button>
        </div>

        {/* TODO: START -> Which one ? */}
        {/* <>
          <Modal
            showModal={openCreatePropertyModal}
            setShowModal={setOpenCreatePropertyModal}
            className="w-1/2 flex flex-col gap-8 p-4 bg-white shadow-shadowDK border rounded-md"
          >
            <CreatePropertyForm cancelCallback={() => setOpenCreatePropertyModal(false)} />
          </Modal>
        </> */}
        <CreatePropertyModal
          openModal={openCreatePropertyModal}
          setOpenModal={setOpenCreatePropertyModal}
          onXMarkIconClick={(e) => {
            setOpenCreatePropertyModal(false);
          }}
          cancelCallback={() => setOpenCreatePropertyModal(false)}
        />
        {/* TODO: END */}

        <div className="w-full grid sm:grid-cols-2 gap-3 sm:gap-8 items-center">
          {/* Search filter */}
          <div className="flex items-center border border-gray-500 rounded-full overflow-hidden">
            <input
              className="w-full border-none outline-none focus:outline-none"
              type="text"
              placeholder="Rechercher par ID, adresse, surface, prix..."
            />
            <button className="p-2 h-full">
              <MagnifyingGlassIcon className="w-6" />
            </button>
          </div>

          {/* Filter by property status */}
          <div className="relative">
            <button
              onClick={(e) => setDisplayStatus(!displayStatus)}
              className={`flex items-center py-2 px-4 border border-dashed border-grayDK rounded-full hover:bg-[#f0faf8] hover:text-greenDK hover:border-greenDK transition duration-300 ease-in-out ${
                displayStatus ? "bg-[#f0faf8] text-greenDK border-greenDK" : ""
              }`}
            >
              Statut
              {displayStatus ? (
                <ChevronUpIcon className="ml-1 h-5 w-5" aria-hidden="true" />
              ) : (
                <ChevronDownIcon className="ml-1 h-5 w-5" aria-hidden="true" />
              )}
            </button>
            {displayStatus && (
              <div className="p-4 rounded-[8px] shadow-shadowDK space-y-2 absolute bg-white ">
                {status.map((flat) => (
                  <div className="flex items-center space-x-2">
                    <input
                      id={flat.id}
                      type="checkbox"
                      checked={flat.checked}
                      onChange={(e) => handleStatusChange(e)}
                      style={{ appearance: "none" }}
                      className="p-1 text-greenDK border-2 border-greenDK outline-none cursor-pointer"
                    />
                    <label htmlFor={flat.id}>{flat.name}</label>
                  </div>
                ))}
              </div>
            )}
          </div>
          {/* Filter */}
          {/* <div className="flex items-center gap-2">
            <label>Filtrer</label> */}

          {/* TODO implement filter & remake custom div based generic select component for better styling control */}
          {/* <select className="border-none outline-none focus:outline-none cursor-pointer text-greenDK [&>*]:text-black [&>*]:p-4">
              <option value="all-user-properties">Tous mes biens</option>
              <option value="all-user-properties">Tous mes biens</option>
              <option value="all-user-properties">Tous mes biens</option>
              <option value="all-user-properties">Tous mes biens</option>
            </select>
          </div> */}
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

PropertiesPage.getLayout = function getLayout(page: ReactElement) {
  return <OwnerBaseLayout>{page}</OwnerBaseLayout>;
};

export default PropertiesPage;
