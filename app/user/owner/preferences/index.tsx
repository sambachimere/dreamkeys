import type { NextPage } from "next";
import { useState } from "react";
import Slider from "@mui/material/Slider";

type Props = {};

const PreferencesPage: NextPage = (props: Props) => {
  const [interventionAmount, setInterventionAmount] = useState("");

  return (
    <div className="space-y-10 p-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl">Préférences</h1>

        <div className="flex items-center space-x-4 text-3xl">
          <button className="">Annuler</button>
          <button className="bg-orangeDK">Enregistrer</button>
        </div>
      </div>

      <div className="space-y-5">
        <h2 className="text-2xl">Mes alertes</h2>

        <div className="grid grid-cols-3 gap-5">
          <div className="flex flex-col items-center space-y-5 border p-10 text-center">
            <div className="h-5 w-5 bg-orangeDK" />
            <h3 className="text-2xl font-medium text-orangeDK">Versements</h3>
            <p>Je veux être alerté à chaque versement DreamKeys vers mon compte bancaire</p>

            <div className="text-3xl">
              <div className="flex space-x-2">
                <input type="checkbox" className="w-5" />
                <label>Par email</label>
              </div>
              <div className="flex space-x-2">
                <input type="checkbox" className="w-5" />
                <label>Par SMS</label>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center space-y-5 border p-10 text-center">
            <div className="h-5 w-5 bg-orangeDK" />
            <h3 className="text-2xl font-medium text-orangeDK">Retard de paiement</h3>
            <p>Je veux être alerté à chaque retard de paiement de mes locataires</p>

            <div className="text-3xl">
              <div className="flex space-x-2">
                <input type="checkbox" className="w-5" />
                <label>Par email</label>
              </div>
              <div className="flex space-x-2">
                <input type="checkbox" className="w-5" />
                <label>Par SMS</label>
              </div>
            </div>

            <div className="space-y-4">
              <p>En cas de retard de paiement, je souhaite être prévenu le</p>
              <select className="rounded-full border p-2 text-black" name="pets" id="pet-select">
                <option value="">5 du mois</option>
                <option value="">10 du mois</option>
                <option value="">15 du mois</option>
                <option value="">20 du mois</option>
              </select>
            </div>
          </div>
          <div className="flex flex-col items-center space-y-5 border p-10 text-center">
            <div className="h-5 w-5 bg-orangeDK" />
            <h3 className="text-2xl font-medium text-orangeDK">Interventions</h3>
            <p>Je veux être alerté dès qu'une intervention a lieu dans un de mes biens</p>

            <div className="text-3xl">
              <div className="flex space-x-2">
                <input type="checkbox" className="w-5" />
                <label>Par email</label>
              </div>
              <div className="flex space-x-2">
                <input type="checkbox" className="w-5" />
                <label>Par SMS</label>
              </div>
            </div>

            <div className="space-y-4">
              <p>En cas d'intervention, je souhaite être prévenu à partir d'un montant supérieur à</p>
              <div>
                <Slider
                  min={0}
                  max={1000}
                  defaultValue={500}
                  step={50}
                  aria-label="Default"
                  valueLabelDisplay="auto"
                  // onChange={(e) => setInterventionAmount(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
        <h2 className="text-2xl">Mes détails de paiement</h2>
        <h2 className="text-2xl">Mes coordonnées</h2>
      </div>
    </div>
  );
};

export default PreferencesPage;
