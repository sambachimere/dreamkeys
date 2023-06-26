import { useState, useEffect } from "react";
import { useUser, useSession } from "@supabase/auth-helpers-react";

import Avatar from "./Avatar";
import { getCurrentProfile, getProfileByUserId, updateUserProfileByUserId } from "@/services/ProfileService";
import { Database } from "@/types/database/schema";
import { supabase } from "@/utils/supabase";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";

type Profiles = Database["public"]["Tables"]["profiles"]["Row"];

export default function Account() {
  const session = useSession();

  const user = useUser();
  const [loading, setLoading] = useState(true);
  const [firstname, setFirstname] = useState<Profiles["first_name"]>(null);
  const [lastname, setLastname] = useState<Profiles["last_name"]>(null);
  const [avatar_url, setAvatarUrl] = useState<Profiles["avatar_url"]>(null);
  const [type, setType] = useState<Profiles["type"]>(null);
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone_number: "",
    type: "",
    avatar_url: "",
    newPassword: "",
    confirmNewPassword: "",
    currentPassword: "",
  });

  useEffect(() => {
    if (!session) {
      return;
    }

    getProfile();

    getCurrentProfile({ userId: user?.id });
  }, [session?.user?.id]);

  async function getProfile() {
    try {
      setLoading(true);
      if (!user) throw new Error("No user");

      const data = await getProfileByUserId({ userId: user.id });

      if (data) {
        setFirstname(data.first_name);
        setLastname(data.last_name);
        setType(data.type);
        setAvatarUrl(data.avatar_url);

        setFormData((prevFormData) => ({
          ...prevFormData,
          firstname: data.first_name,
          lastname: data.last_name,
          email: session?.user.email,
          type: data.type,
          avatar_url: data.avatar_url,
          // phone_number: data.phone_number,
        }));
      }
    } catch (error) {
      alert("Error loading user data!");
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  }

  // async function updateProfile({
  //   firstname,
  //   lastname,
  //   avatar_url,
  //   type,
  // }: {
  async function updateProfile(formData) {
    try {
      setLoading(true);
      if (!user) throw new Error("No user");

      await updateUserProfileByUserId({
        userId: user.id,
        updateParams: {
          first_name: formData.firstname,
          last_name: formData.lastname,
          type: formData.type,
          avatar_url: formData.avatar_url,
        },
      });

      alert("Profile updated!");
    } catch (error) {
      alert("Error updating the data!");
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    console.log(formData);
  }

  return (
    <div className="my-5 space-y-10">
      <div>
        <MyAccountForm formData={formData} handleChange={handleChange} handleSubmit={handleSubmit} />
        <div className="flex justify-end">
          <button onClick={() => updateProfile(formData)} className="px-4 py-2 bg-greenDK text-white rounded-full mt-5">
            Enregistrer les préférences
          </button>
        </div>
      </div>
    </div>
  );
}

function MyAccountForm({ formData, handleChange, handleSubmit }) {
  return (
    <form onSubmit={handleSubmit} className="shadow-shadowDK rounded-[8px]">
      <div className="p-10 space-y-5">
        <p className="text-greenDK text-xl leading-none">Changer mes informations</p>
        <div className="flex flex-col sm:flex-row item-center gap-2 sm:gap-10">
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
        <div className="flex flex-col sm:flex-row item-center gap-2 sm:gap-10">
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
        <div className="flex flex-col sm:flex-row item-center gap-2 sm:gap-10">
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
        <div className="flex flex-col sm:flex-row item-center gap-2">
          <p className="text-greenDK text-xl leading-none">Mot de passe actuel</p>
          <p>Obligatoire pour toute modification</p>
        </div>
        <div className="flex flex-col sm:flex-row item-center gap-2 sm:gap-10 sm:mr-10">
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

// function LegacyAccount() {
//   return (
//     <div className="form-widget p-4">
//       <Avatar
//         uid={user?.id ?? ""}
//         url={avatar_url}
//         size={150}
//         onUpload={(url) => {
//           setAvatarUrl(url);
//           updateProfile({ firstname, lastname, type, avatar_url: url });
//         }}
//       />
//       <div>
//         <label htmlFor="email">Email</label>
//         <input id="email" type="text" value={session?.user.email} disabled />
//       </div>
//       <div>
//         <label htmlFor="username">Firstname</label>
//         <input id="firstname" type="text" value={firstname || ""} onChange={(e) => setFirstname(e.target.value)} />
//       </div>
//       <div>
//         <label htmlFor="website">Lastname</label>
//         <input id="lastname" type="text" value={lastname || ""} onChange={(e) => setLastname(e.target.value)} />
//       </div>
//       <div>
//         <p>Type</p>
//         <div className="flex justify-start space-x-8">
//           <div className="flex space-x-2">
//             <label htmlFor="is_tenant_radio">Tenant</label>
//             <input id="is_tenant_radio" type="radio" checked={type === "tenant"} onChange={(e) => setType("tenant")} />
//           </div>
//           <div className="flex space-x-2">
//             <label htmlFor="is_owner_radio">Owner</label>
//             <input id="is_owner_radio" type="radio" checked={type === "owner"} onChange={(e) => setType("owner")} />
//           </div>
//           <div className="flex space-x-2">
//             <label htmlFor="is_manager_radio">Manager</label>
//             <input id="is_manager_radio" type="radio" checked={type === "manager"} onChange={(e) => setType("manager")} />
//           </div>
//           <div className="flex space-x-2">
//             <label htmlFor="is_root_radio">Root</label>
//             <input id="is_root_radio" type="radio" checked={type === "root"} onChange={(e) => setType("root")} />
//           </div>
//         </div>
//       </div>
//       <div>
//         <button
//           className="button primary block"
//           onClick={() => updateProfile({ firstname, lastname, avatar_url, type })}
//           disabled={loading}
//         >
//           {loading ? "Loading ..." : "Update"}
//         </button>
//       </div>
//       <div>
//         <button className="button block" onClick={() => supabase.auth.signOut()}>
//           Sign Out
//         </button>
//       </div>
//     </div>
//   );
// }
