import Link from "next/link";

import {
  SVGLogement,
  SVGNotification,
  SVGCompte,
  SVGIncident,
  SVGParrainage,
  SVGVirement,
  SVGFiscalite,
  SVGPrelevement,
  SVGPartenaires,
  SVGSupport,
  SVGRessources,
  SVGEstimateurDeLoyer,
  SVGRegulariserCharges,
  SVGRendementLocatif,
  SVGRIBEtOffre,
} from "@/public/svg-icons";

export const Logement = ({ onLogementIconClick }) => {
  return (
    <div
      onClick={onLogementIconClick}
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between cursor-pointer"
    >
      <div className="w-6 text-greenDK">
        <SVGLogement />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Mon <span>logement</span>
        </p>
      </div>
    </div>
  );
};
export const Notification = ({ onNotificationIconClick }) => {
  return (
    <div
      onClick={onNotificationIconClick}
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between cursor-pointer"
    >
      <div className="w-6 text-greenDK">
        <SVGNotification />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Mes <span>notifications</span>
        </p>
      </div>
    </div>
  );
};
export const Incident = ({ onIncidentIconClick }) => {
  return (
    <div
      onClick={onIncidentIconClick}
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between cursor-pointer"
    >
      <div className="w-9 text-greenDK">
        <SVGIncident />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Mes <span>incidents</span>
        </p>
      </div>
    </div>
  );
};
export const Fiscalite = ({ onFiscaliteIconClick }) => {
  return (
    <div
      onClick={onFiscaliteIconClick}
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between cursor-pointer"
    >
      <div className="w-6 text-greenDK">
        <SVGFiscalite />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Ma <span>fiscalité</span>
        </p>
      </div>
    </div>
  );
};

// Finances

export const Virement = ({ onVirementIconClick }) => {
  return (
    <div
      onClick={onVirementIconClick}
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between cursor-pointer"
    >
      <div className="w-6 text-greenDK">
        <SVGVirement />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Mes <span>virements</span>
        </p>
      </div>
    </div>
  );
};
export const Prelevement = ({ onPrelevementIconClick }) => {
  return (
    <div
      onClick={onPrelevementIconClick}
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between cursor-pointer"
    >
      <div className="w-6 text-greenDK">
        <SVGPrelevement />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Mes <span>prélèvements</span>
        </p>
      </div>
    </div>
  );
};

// Avantages

export const Parrainage = ({ onParrainageIconClick }) => {
  return (
    <div
      onClick={onParrainageIconClick}
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between cursor-pointer"
    >
      <div className="w-9 text-greenDK">
        <SVGParrainage />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Mon <span>parrainage</span>
        </p>
      </div>
    </div>
  );
};
export const Partenaires = ({ onPartenairesIconClick }) => {
  return (
    <div
      onClick={onPartenairesIconClick}
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between cursor-pointer"
    >
      <div className="w-9 text-greenDK">
        <SVGPartenaires />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          {" "}
          <span>Partenaires</span>
        </p>
      </div>
    </div>
  );
};

// Outils

export const Support = ({ onSupportIconClick }) => {
  return (
    <div
      onClick={onSupportIconClick}
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between cursor-pointer"
    >
      <div className="w-7 text-greenDK">
        <SVGSupport />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Centre <span>d'aide</span>
        </p>
      </div>
    </div>
  );
};
export const Ressources = ({ onRessourcesIconClick }) => {
  return (
    <div
      onClick={onRessourcesIconClick}
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between cursor-pointer"
    >
      <div className="w-7 text-greenDK">
        <SVGRessources />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Mes <span>ressources</span>
        </p>
      </div>
    </div>
  );
};
export const EstimateurDeLoyer = ({ onEstimateurDeLoyerIconClick }) => {
  return (
    <div
      onClick={onEstimateurDeLoyerIconClick}
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between cursor-pointer"
    >
      <div className="w-7 text-greenDK">
        <SVGEstimateurDeLoyer />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Estimateur <span>de loyer</span>
        </p>
      </div>
    </div>
  );
};
export const RegulariserLesCharges = ({ onRegulariserLesChargesIconClick }) => {
  return (
    <div
      onClick={onRegulariserLesChargesIconClick}
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between cursor-pointer"
    >
      <div className="w-6 text-greenDK">
        <SVGRegulariserCharges />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Régulariser <span>les charges</span>
        </p>
      </div>
    </div>
  );
};
export const RendementLocatif = ({ onRendementLocatifIconClick }) => {
  return (
    <div
      onClick={onRendementLocatifIconClick}
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between cursor-pointer"
    >
      <div className="w-6 text-greenDK">
        <SVGRendementLocatif />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Rendement <span>locatif</span>
        </p>
      </div>
    </div>
  );
};

// Mes préférences

export const RIBEtOffre = ({ onRIBEtOffreIconClick }) => {
  return (
    <div
      onClick={onRIBEtOffreIconClick}
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between cursor-pointer"
    >
      <div className="w-7 text-greenDK">
        <SVGRIBEtOffre />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          {" "}
          <span>RIB et offre</span>
        </p>
      </div>
    </div>
  );
};
export const NotificationsSettings = ({ onNotificationsSettingsIconClick }) => {
  return (
    <div
      onClick={onNotificationsSettingsIconClick}
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between cursor-pointer"
    >
      <div className="w-7 text-greenDK">
        <SVGNotification />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          {" "}
          <span>Notifications</span>
        </p>
      </div>
    </div>
  );
};
export const Compte = ({ onCompteIconClick }) => {
  return (
    <div
      onClick={onCompteIconClick}
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between cursor-pointer"
    >
      <div className="w-7 text-greenDK">
        <SVGCompte />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Mon <span>compte</span>
        </p>
      </div>
    </div>
  );
};
