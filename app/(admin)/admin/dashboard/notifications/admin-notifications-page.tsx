"use client";

import { useState } from "react";
import Link from "next/link";

import { ChevronRightIcon, HomeModernIcon } from "@heroicons/react/24/outline";

export const AdminNotificationsPage = () => {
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
    // // console.log("e", e.target.id);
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
    <>
      <div className="m-4 space-y-5">
        <div className="text-3xl">Centre de notifications</div>

        <div>
          {[1, 2, 3].map((item) => (
            <Link href="#">
              <div className="flex flex-wrap items-center justify-between p-2">
                <div className="flex items-center gap-2">
                  <div className="border-greenDK hidden rounded-full border p-2 sm:block">
                    <HomeModernIcon className="text-greenDK h-5 w-5 shrink-0" aria-hidden="true" />
                  </div>
                  <div className="">
                    <p className="text-grayDK">
                      #37011 - 66 Avenue Des Champs-Élysées, 75008, Paris - 87 m² - 1 300 € - Étage non précisé
                    </p>
                    <p>Informations manquantes pour le transfert de gestion</p>
                  </div>
                </div>
                <div className="mt-2 flex items-center space-x-2">
                  <p>Il y a environ un mois</p>
                  <ChevronRightIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
                </div>
              </div>
              <hr />
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};
