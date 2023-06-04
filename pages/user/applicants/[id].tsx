import { useState } from "react";
import type { NextPage } from "next";

import { AuthGuard } from "@/layouts/AuthGuard";
import { DocumentCard } from "@/components/TenantFiles/DocumentCard";

const ApplicantDetailsPage: NextPage = () => {
  return (
    <AuthGuard>
      <div className="mb-36 m-5 space-y-10">
        <header className="space-y-3">
          <h1 className="text-5xl font-semibold">Informations</h1>
          <p className="text-2xl text-greenDK">Mes informations complémentaires</p>
        </header>

        <ApplicationForm />

        <div className="border-l-8 border-orangeDK rounded-md shadow-shadowDK mb-8 p-4">
          <h2 className="text-lg text-orangeDK mb-1">Veuillez compléter votre dossier locatif</h2>
          <h3 className="text-md">Il vous reste 6 documents à nous fournir pour ce locataire.</h3>
          <p>Les fichiers doivent être au format JPG, PNG ou PDF et peser moins de 20 Mo.</p>
        </div>

        <div className="flex flex-col gap-4">
          <DocumentCard />
        </div>

        <footer className="z-50 fixed bottom-0 lg:left-72 bg-white border-t w-full h-20 flex items-center pl-10">
          <button onClick={() => {}} className="px-4 py-2 bg-greenDK text-white rounded-full">
            Enregistrer mes informations
          </button>
        </footer>
      </div>
    </AuthGuard>
  );
};

export default ApplicantDetailsPage;

function ApplicationForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    tel: "",
    placeOfBirth: "",
    dateOfBirth: "",
    currentJobStartingDate: "",
    netMonthlyIncome: 2000,
    jobTitle: "",
    companyName: "",
    moreInfos: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="shadow-shadowDK rounded-[8px]">
      <div className="p-10 space-y-5">
        <div className="flex item-center space-x-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Prénom</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Nom</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
        </div>
        <div className="flex item-center space-x-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Adresse e-mail</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Numéro de téléphone</label>
            <input
              type="tel"
              name="tel"
              value={formData.tel}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
        </div>
        <div className="flex item-center space-x-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Lieu de naissance</label>
            <input
              type="text"
              name="placeOfBirth"
              value={formData.placeOfBirth}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Date de naissance</label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
        </div>
      </div>
      <hr />
      <div className="p-10 space-y-5">
        <div className="flex item-center space-x-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Dans le poste actuel depuis le</label>
            <input
              type="date"
              name="currentJobStartingDate"
              value={formData.currentJobStartingDate}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Revenu net mensuel (€/mois)</label>
            <input
              type="number"
              name="netMonthlyIncome"
              value={formData.netMonthlyIncome}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
        </div>
        <div className="flex item-center space-x-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Intitulé du poste</label>
            <input
              type="text"
              name="jobTitle"
              value={formData.jobTitle}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Nom de la société</label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
        </div>
      </div>
      <hr />
      <div className="p-10 space-y-5">
        <div className="flex item-center space-x-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Informations supplémentaires</label>
            <textarea
              name="moreInfos"
              rows={5}
              value={formData.moreInfos}
              onChange={handleChange}
              className="rounded-[8px] w-full border border-grayDK"
              placeholder="Présentez-nous ce locataire et son projet de location ! (activité professionnelle, raisons de l’emménagement, etc.) Flatlooker accorde une grande importance au projet de vie de ses locataires."
            />
            {/* <input
              type="text"
              name="moreInfos"
              value={formData.moreInfos}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            /> */}
          </div>
        </div>
      </div>
    </form>
  );
}
