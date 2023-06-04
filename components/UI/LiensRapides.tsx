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
} from "@/public/SVGIcons";

type Props = {};

// Logement

export const Logement = ({}: Props) => {
  return (
    <Link
      href="/user/owner/properties"
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between"
    >
      <div className="w-6 text-greenDK">
        <SVGLogement />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Mon <span>logement</span>
        </p>
      </div>
    </Link>
  );
};
export const Notification = ({}: Props) => {
  return (
    <Link
      href="#"
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between"
    >
      <div className="w-6 text-greenDK">
        <SVGNotification />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Mes <span>notifications</span>
        </p>
      </div>
    </Link>
  );
};
export const Incident = ({}: Props) => {
  return (
    <Link
      href="/user/owner/interventions"
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between"
    >
      <div className="w-9 text-greenDK">
        <SVGIncident />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Mes <span>incidents</span>
        </p>
      </div>
    </Link>
  );
};
export const Fiscalite = ({}: Props) => {
  return (
    <Link
      href="#"
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between"
    >
      <div className="w-6 text-greenDK">
        <SVGFiscalite />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Ma <span>fiscalité</span>
        </p>
      </div>
    </Link>
  );
};

// Finances

export const Virement = ({}: Props) => {
  return (
    <Link
      href="/user/owner/finances"
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between"
    >
      <div className="w-6 text-greenDK">
        <SVGVirement />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Mes <span>virements</span>
        </p>
      </div>
    </Link>
  );
};
export const Prelevement = ({}: Props) => {
  return (
    <Link
      href="/user/owner/finances"
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between"
    >
      <div className="w-6 text-greenDK">
        <SVGPrelevement />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Mes <span>prélèvements</span>
        </p>
      </div>
    </Link>
  );
};

// Avantages

export const Parrainage = ({}: Props) => {
  return (
    <Link
      href="#"
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between"
    >
      <div className="w-9 text-greenDK">
        <SVGParrainage />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Mon <span>parrainage</span>
        </p>
      </div>
    </Link>
  );
};
export const Partenaires = ({}: Props) => {
  return (
    <Link
      href="/user/partners"
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between"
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
    </Link>
  );
};

// Outils

export const Support = ({}: Props) => {
  return (
    <Link
      href="#"
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between"
    >
      <div className="w-7 text-greenDK">
        <SVGSupport />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Centre <span>d'aide</span>
        </p>
      </div>
    </Link>
  );
};
export const Ressources = ({}: Props) => {
  return (
    <Link
      href="#"
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between"
    >
      <div className="w-7 text-greenDK">
        <SVGRessources />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Mes <span>ressources</span>
        </p>
      </div>
    </Link>
  );
};
export const EstimateurDeLoyer = ({}: Props) => {
  return (
    <Link
      href="#"
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between"
    >
      <div className="w-7 text-greenDK">
        <SVGEstimateurDeLoyer />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Estimateur <span>de loyer</span>
        </p>
      </div>
    </Link>
  );
};
export const RegulariserLesCharges = ({}: Props) => {
  return (
    <Link
      href="#"
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between"
    >
      <div className="w-6 text-greenDK">
        <SVGRegulariserCharges />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Régulariser <span>les charges</span>
        </p>
      </div>
    </Link>
  );
};
export const RendementLocatif = ({}: Props) => {
  return (
    <Link
      href="#"
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between"
    >
      <div className="w-6 text-greenDK">
        <SVGRendementLocatif />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Rendement <span>locatif</span>
        </p>
      </div>
    </Link>
  );
};

// Mes préférences

export const RIBEtOffre = ({}: Props) => {
  return (
    <Link
      href="/user/owner/edit"
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between"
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
    </Link>
  );
};
export const NotificationsSettings = ({}: Props) => {
  return (
    <Link
      href="/user/owner/edit"
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between"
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
    </Link>
  );
};
export const Compte = ({}: Props) => {
  return (
    <Link
      href="/user/owner/edit"
      className="p-4 rounded-[8px] shadow-[0_10px_20px_#0066511a] space-y-2 w-[105px] h-[105px] flex flex-col justify-between"
    >
      <div className="w-7 text-greenDK">
        <SVGCompte />
      </div>
      <div>
        <p className="flex flex-col leading-tight text-sm">
          Mon <span>compte</span>
        </p>
      </div>
    </Link>
  );
};
