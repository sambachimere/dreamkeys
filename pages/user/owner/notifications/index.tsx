import { ReactElement, useState } from "react";

import { AuthGuard } from "@/layouts/AuthGuard";
import { ca, el } from "date-fns/locale";
import Link from "next/link";
import { ChevronRightIcon, HomeModernIcon, Cog6ToothIcon } from "@heroicons/react/24/outline";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/20/solid";
import { NextPageWithLayout } from "@/pages/_app";
import OwnerBaseLayout from "@/components/UI/OwnerBaseLayout";

type Props = {};

// export default function NotificationsPage({}: Props) {
const NotificationsPage: NextPageWithLayout = () => {
  const [categories, setCategories] = useState([
    { id: "housingInformations", name: "Informations logements", checked: false },
    { id: "preferences", name: "Préférences", checked: false },
  ]);
  const [flats, setFlats] = useState([
    {
      id: "flatOne",
      name: "#37011 - 66 Avenue Des Champs-Élysées, 75008, Paris - 87 m² - 1 300 € - Étage non précisé",
      checked: false,
    },
    {
      id: "flatTwo",
      name: "#37011 - 66 Avenue Des Champs-Élysées, 75008, Paris - 87 m² - 1 300 € - Étage non précisé",
      checked: false,
    },
  ]);
  const [displayCategories, setDisplayCategories] = useState(false);
  const [displayFlats, setDisplayFlats] = useState(false);
  const [notRead, setNotRead] = useState(false);

  function handleOnClick(e, stateToChange) {
    e.stopPropagation();

    if (stateToChange === "categories") {
      setDisplayCategories(!displayCategories);
      setDisplayFlats(false);
    } else if (stateToChange === "flats") {
      setDisplayFlats(!displayFlats);
      setDisplayCategories(false);
    }
  }

  function handleChange(e, stateToChange) {
    console.log("e", e.target.id);
    if (stateToChange === "categories") {
      setCategories((prev) => {
        return prev.map((category) => {
          if (e.target.id === category.id) {
            return { ...category, checked: !category.checked };
          } else if (e.target.id === category.id) {
            return { ...category, checked: !category.checked };
          } else {
            return category;
          }
        });
      });
    } else if (stateToChange === "flats") {
      setFlats((prev) => {
        return prev.map((flat) => {
          if (e.target.id === flat.id) {
            return { ...flat, checked: !flat.checked };
          } else if (e.target.id === flat.id) {
            return { ...flat, checked: !flat.checked };
          } else {
            return flat;
          }
        });
      });
    }
  }

  return (
    <AuthGuard>
      <div className="m-4 space-y-5">
        <div className="text-3xl">Centre de notifications</div>

        <div className="flex flex-wrap items-centers gap-3">
          <div>
            <div className="relative">
              <button
                onClick={(e) => handleOnClick(e, "categories")}
                className={`flex items-center py-2 px-4 border border-dashed border-grayDK rounded-full hover:bg-[#f0faf8] hover:text-greenDK hover:border-greenDK transition duration-300 ease-in-out ${
                  displayCategories ? "bg-[#f0faf8] text-greenDK border-greenDK" : ""
                }`}
              >
                Catégorie
                {displayCategories ? (
                  <ChevronUpIcon className="ml-1 h-5 w-5" aria-hidden="true" />
                ) : (
                  <ChevronDownIcon className="ml-1 h-5 w-5" aria-hidden="true" />
                )}
              </button>
              {displayCategories && (
                <div className="p-4 rounded-[8px] shadow-shadowDK space-y-2 absolute w-56 bg-white">
                  {categories.map((category) => (
                    <div className="flex items-center space-x-2">
                      <input
                        id={category.id}
                        type="checkbox"
                        checked={category.checked}
                        onChange={(e) => handleChange(e, "categories")}
                        style={{ appearance: "none" }}
                        className="p-1 text-greenDK border-2 border-greenDK outline-none cursor-pointer"
                      />
                      <label htmlFor={category.id}>{category.name}</label>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="relative">
            <button
              onClick={(e) => handleOnClick(e, "flats")}
              className={`flex items-center py-2 px-4 border border-dashed border-grayDK rounded-full hover:bg-[#f0faf8] hover:text-greenDK hover:border-greenDK transition duration-300 ease-in-out ${
                displayFlats ? "bg-[#f0faf8] text-greenDK border-greenDK" : ""
              }`}
            >
              Appartements
              {displayFlats ? (
                <ChevronUpIcon className="ml-1 h-5 w-5" aria-hidden="true" />
              ) : (
                <ChevronDownIcon className="ml-1 h-5 w-5" aria-hidden="true" />
              )}
            </button>
            {displayFlats && (
              <div className="p-4 rounded-[8px] shadow-shadowDK space-y-2 absolute bg-white w-[730px]">
                {flats.map((flat) => (
                  <div className="flex items-center space-x-2">
                    <input
                      id={flat.id}
                      type="checkbox"
                      checked={flat.checked}
                      onChange={(e) => handleChange(e, "flats")}
                      style={{ appearance: "none" }}
                      className="p-1 text-greenDK border-2 border-greenDK outline-none cursor-pointer"
                    />
                    <label htmlFor={flat.id}>{flat.name}</label>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <input
              id="notRead"
              type="checkbox"
              checked={notRead}
              onChange={() => setNotRead(!notRead)}
              style={{ appearance: "none" }}
              className="p-1 text-greenDK border-2 border-greenDK outline-none cursor-pointer"
            />
            <label htmlFor="notRead">Non lues uniquement</label>
          </div>
        </div>
        <div>
          {[1, 2, 3].map((item) => (
            <Link href="#">
              <div className="flex flex-wrap items-center justify-between p-2">
                <div className="flex items-center gap-2">
                  <div className="hidden sm:block border border-greenDK rounded-full p-2">
                    <HomeModernIcon className="h-5 w-5 shrink-0 text-greenDK" aria-hidden="true" />
                  </div>
                  <div className="">
                    <p className="text-grayDK">
                      #37011 - 66 Avenue Des Champs-Élysées, 75008, Paris - 87 m² - 1 300 € - Étage non précisé
                    </p>
                    <p>Informations manquantes pour le transfert de gestion</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 mt-2">
                  <p>Il y a environ un mois</p>
                  <ChevronRightIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
                </div>
              </div>
              <hr />
            </Link>
          ))}
        </div>
      </div>
    </AuthGuard>
  );
};

NotificationsPage.getLayout = function getLayout(page: ReactElement) {
  return <OwnerBaseLayout>{page}</OwnerBaseLayout>;
};

export default NotificationsPage;
