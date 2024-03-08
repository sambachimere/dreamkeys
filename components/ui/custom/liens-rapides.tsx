import Link from 'next/link';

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
} from '@/components/ui/custom/svgs/svg-icons';

export const Logement = ({ onLogementIconClick }) => {
  return (
    <div
      onClick={onLogementIconClick}
      className="flex h-[90px] cursor-pointer flex-col items-center justify-between space-y-2 rounded-[8px] border border-blackDK p-4 hover:bg-[#F6F6F7]"
    >
      <div className="w-6 text-blackDK">
        <SVGLogement />
      </div>
      <div>
        <p className="flex flex-col text-sm font-medium leading-tight">
          Mes logements
        </p>
      </div>
    </div>
  );
};
export const Incident = ({ onIncidentIconClick }) => {
  return (
    <div
      onClick={onIncidentIconClick}
      className="flex h-[90px] cursor-pointer flex-col items-center justify-between space-y-2 rounded-[8px] border border-blackDK p-4 hover:bg-[#F6F6F7]"
    >
      <div className="w-9 text-blackDK">
        <SVGIncident />
      </div>
      <div>
        <p className="flex flex-col text-sm font-medium leading-tight">
          Incidents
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
      className="flex h-[90px] cursor-pointer flex-col items-center justify-between space-y-2 rounded-[8px] border border-blackDK p-4 hover:bg-[#F6F6F7]"
    >
      <div className="w-6 text-blackDK">
        <SVGVirement />
      </div>
      <div>
        <p className="flex flex-col text-sm font-medium leading-tight">
          Mes virements
        </p>
      </div>
    </div>
  );
};
export const Prelevement = ({ onPrelevementIconClick }) => {
  return (
    <div
      onClick={onPrelevementIconClick}
      className="flex h-[90px] cursor-pointer flex-col items-center justify-between space-y-2 rounded-[8px] border border-blackDK p-4 hover:bg-[#F6F6F7]"
    >
      <div className="w-6 text-blackDK">
        <SVGPrelevement />
      </div>
      <div>
        <p className="flex flex-col text-sm font-medium leading-tight">
          Mes prélèvements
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
      className="flex h-[90px] cursor-pointer flex-col items-center justify-between space-y-2 rounded-[8px] border border-blackDK p-4 hover:bg-[#F6F6F7]"
    >
      <div className="w-9 text-blackDK">
        <SVGParrainage />
      </div>
      <div>
        <p className="flex flex-col text-sm font-medium leading-tight">
          Parrainage
        </p>
      </div>
    </div>
  );
};
export const Partenaires = ({ onPartenairesIconClick }) => {
  return (
    <div
      onClick={onPartenairesIconClick}
      className="flex h-[90px] cursor-pointer flex-col items-center justify-between space-y-2 rounded-[8px] border border-blackDK p-4 hover:bg-[#F6F6F7]"
    >
      <div className="w-9 text-blackDK">
        <SVGPartenaires />
      </div>
      <div>
        <p className="flex flex-col text-sm leading-tight">Nos partenaires</p>
      </div>
    </div>
  );
};

// Outils
export const Support = ({ onSupportIconClick }) => {
  return (
    <div
      onClick={onSupportIconClick}
      className="flex h-[90px] cursor-pointer flex-col items-center justify-between space-y-2 rounded-[8px] border border-blackDK p-4 hover:bg-[#F6F6F7]"
    >
      <div className="w-7 text-blackDK">
        <SVGSupport />
      </div>
      <div>
        <p className="flex flex-col text-sm leading-tight">Centre d'aide</p>
      </div>
    </div>
  );
};
export const Ressources = ({ onRessourcesIconClick }) => {
  return (
    <div
      onClick={onRessourcesIconClick}
      className="flex h-[90px] cursor-pointer flex-col items-center justify-between space-y-2 rounded-[8px] border border-blackDK p-4 hover:bg-[#F6F6F7]"
    >
      <div className="w-7 text-blackDK">
        <SVGRessources />
      </div>
      <div>
        <p className="flex flex-col text-sm leading-tight">Mes ressources</p>
      </div>
    </div>
  );
};

// Mes préférences
export const RIBEtOffre = ({ onRIBEtOffreIconClick }) => {
  return (
    <div
      onClick={onRIBEtOffreIconClick}
      className="flex h-[90px] cursor-pointer flex-col items-center justify-between space-y-2 rounded-[8px] border border-blackDK p-4 hover:bg-[#F6F6F7]"
    >
      <div className="w-7 text-blackDK">
        <SVGRIBEtOffre />
      </div>
      <div>
        <p className="flex flex-col text-sm leading-tight">RIB et offres</p>
      </div>
    </div>
  );
};
export const NotificationsSettings = ({ onNotificationsSettingsIconClick }) => {
  return (
    <div
      onClick={onNotificationsSettingsIconClick}
      className="flex h-[90px] cursor-pointer flex-col items-center justify-between space-y-2 rounded-[8px] border border-blackDK p-4 hover:bg-[#F6F6F7]"
    >
      <div className="w-7 text-blackDK">
        <SVGNotification />
      </div>
      <div>
        <p className="flex flex-col text-sm leading-tight">Notifications</p>
      </div>
    </div>
  );
};

export const Notification = ({ onNotificationIconClick }) => {
  return (
    <div
      onClick={onNotificationIconClick}
      className="flex h-[105px] w-[105px] cursor-pointer flex-col justify-between space-y-2 rounded-[8px] p-4"
    >
      <div className="w-6 text-blackDK">
        <SVGNotification />
      </div>
      <div>
        <p className="flex flex-col text-sm leading-tight">
          Mes <span>notifications</span>
        </p>
      </div>
    </div>
  );
};
export const Fiscalite = ({ onFiscaliteIconClick }) => {
  return (
    <div
      onClick={onFiscaliteIconClick}
      className="flex h-[105px] w-[105px] cursor-pointer flex-col justify-between space-y-2 rounded-[8px] p-4 shadow-[0_10px_20px_#0066511a]"
    >
      <div className="w-6 text-blackDK">
        <SVGFiscalite />
      </div>
      <div>
        <p className="flex flex-col text-sm leading-tight">
          Ma <span>fiscalité</span>
        </p>
      </div>
    </div>
  );
};

// Outils
export const EstimateurDeLoyer = ({ onEstimateurDeLoyerIconClick }) => {
  return (
    <div
      onClick={onEstimateurDeLoyerIconClick}
      className="flex h-[105px] w-[105px] cursor-pointer flex-col justify-between space-y-2 rounded-[8px] p-4 shadow-[0_10px_20px_#0066511a]"
    >
      <div className="w-7 text-blackDK">
        <SVGEstimateurDeLoyer />
      </div>
      <div>
        <p className="flex flex-col text-sm leading-tight">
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
      className="flex h-[105px] w-[105px] cursor-pointer flex-col justify-between space-y-2 rounded-[8px] p-4 shadow-[0_10px_20px_#0066511a]"
    >
      <div className="w-6 text-blackDK">
        <SVGRegulariserCharges />
      </div>
      <div>
        <p className="flex flex-col text-sm leading-tight">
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
      className="flex h-[105px] w-[105px] cursor-pointer flex-col justify-between space-y-2 rounded-[8px] p-4 shadow-[0_10px_20px_#0066511a]"
    >
      <div className="w-6 text-blackDK">
        <SVGRendementLocatif />
      </div>
      <div>
        <p className="flex flex-col text-sm leading-tight">
          Rendement <span>locatif</span>
        </p>
      </div>
    </div>
  );
};

export const Compte = ({ onCompteIconClick }) => {
  return (
    <div
      onClick={onCompteIconClick}
      className="flex h-[90px] cursor-pointer flex-col items-center justify-between space-y-2 rounded-[8px] border border-blackDK p-4 hover:bg-[#F6F6F7]"
    >
      <div className="w-7 text-blackDK">
        <SVGCompte />
      </div>
      <div>
        <p className="flex flex-col text-sm font-medium leading-tight">
          Mon compte
        </p>
      </div>
    </div>
  );
};
