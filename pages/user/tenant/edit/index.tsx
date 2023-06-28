import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";

import { AuthGuard } from "@/layouts/AuthGuard";
import { ReactElement, useState } from "react";
import TenantBaseLayout from "@/components/UI/TenantBaseLayout";
import { NextPageWithLayout } from "@/pages/_app";

const UserEditProfilePage: NextPageWithLayout = () => {
  const [openDeleteAccordion, setOpenDeleteAccordion] = useState(false);

  return (
    <AuthGuard>
      <div className="m-5 space-y-10">
        <h1 className="text-3xl sm:text-5xl font-semibold">Mon compte</h1>

        <div>
          <MyAccountForm />
          <div className="flex justify-end">
            <button onClick={() => {}} className="px-4 py-2 bg-greenDK text-white rounded-full mt-5">
              Enregistrer les modifications
            </button>
          </div>
        </div>

        <div
          className="border-l-8 border-orange-600 rounded-md shadow-shadowDK cursor-pointer"
          onClick={() => setOpenDeleteAccordion(!openDeleteAccordion)}
        >
          <div className="flex items-center justify-between border-b p-4">
            <h2 className="text-lg font-medium text-orangeDK">Supprimer mon compte</h2>
            <div className="border border-orangeDK p-2 rounded-full">
              {openDeleteAccordion ? (
                <ChevronUpIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
              ) : (
                <ChevronDownIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
              )}
            </div>
          </div>

          {openDeleteAccordion ? (
            <div
              className="p-5"
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              <p>
                Vous n'êtes pas satisfait des services de DreamKeys ? Vous pouvez à tout moment supprimer votre compte. Attention,
                cette action est irréversible.
              </p>

              <button onClick={() => {}} className="px-4 py-2 bg-orangeDK text-white rounded-full mt-5">
                Supprimer mon compte
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </AuthGuard>
  );
};

UserEditProfilePage.getLayout = function getLayout(page: ReactElement) {
  return <TenantBaseLayout>{page}</TenantBaseLayout>;
};

export default UserEditProfilePage;

function MyAccountForm() {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone_number: "",
    newPassword: "",
    confirmNewPassword: "",
    currentPassword: "",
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
        <p className="text-greenDK text-xl leading-none">Changer mes informations</p>
        <div className="flex flex-col sm:flex-row item-center gap-5 sm:gap-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Prénom</label>
            <input
              type="text"
              name="firstname"
              value={formData.firstname}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Nom</label>
            <input
              type="text"
              name="lastname"
              value={formData.lastname}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row item-center gap-5 sm:gap-10">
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
              name="phone_number"
              value={formData.phone_number}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
        </div>
      </div>
      <hr />
      <div className="p-10 space-y-5">
        <p className="text-greenDK text-xl leading-none">Changer mon mot de passe</p>
        <div className="flex flex-col sm:flex-row item-center gap-5 sm:gap-10">
          <div className="w-full space-y-2">
            <label className="font-semibold">Nouveau mot de passe</label>
            <input
              type="password"
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
          <div className="w-full space-y-2">
            <label className="font-semibold">Confirmation du nouveau mot de passe</label>
            <input
              type="password"
              name="confirmNewPassword"
              value={formData.confirmNewPassword}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
        </div>
      </div>
      <hr />
      <div className="p-10 space-y-5">
        <div className="flex flex-col sm:flex-row item-center gap-2 ">
          <p className="text-greenDK text-xl leading-none">Mot de passe actuel</p>
          <p>Obligatoire pour toute modification</p>
        </div>
        <div className="flex flex-col sm:flex-row item-center gap-5 sm:gap-10 sm:mr-10">
          <div className="sm:w-1/2 space-y-2">
            <label className="font-semibold">Mot de passe</label>
            <input
              type="password"
              name="currentPassword"
              value={formData.currentPassword}
              onChange={handleChange}
              className="rounded-full w-full border border-grayDK"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
