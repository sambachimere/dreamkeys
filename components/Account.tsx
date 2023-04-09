import { useState, useEffect } from "react";
import { useUser, useSession } from "@supabase/auth-helpers-react";

import Avatar from "./Avatar";
import { getCurrentProfile, getProfileByUserId, updateUserProfileByUserId } from "@/services/ProfileService";
import { Database } from "@/types/database/schema";
import { supabase } from "@/utils/supabase";

type Profiles = Database["public"]["Tables"]["profiles"]["Row"];

export default function Account() {
  const session = useSession();

  const user = useUser();
  const [loading, setLoading] = useState(true);
  const [firstname, setFirstname] = useState<Profiles["first_name"]>(null);
  const [lastname, setLastname] = useState<Profiles["last_name"]>(null);
  const [avatar_url, setAvatarUrl] = useState<Profiles["avatar_url"]>(null);
  const [type, setType] = useState<Profiles["type"]>(null);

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
      }
    } catch (error) {
      alert("Error loading user data!");
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  async function updateProfile({
    firstname,
    lastname,
    avatar_url,
    type,
  }: {
    firstname: Profiles["first_name"];
    lastname: Profiles["last_name"];
    avatar_url: Profiles["avatar_url"];
    type: Profiles["type"];
  }) {
    try {
      setLoading(true);
      if (!user) throw new Error("No user");

      await updateUserProfileByUserId({
        userId: user.id,
        updateParams: {
          first_name: firstname,
          last_name: lastname,
          type: type,
          avatar_url: avatar_url,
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

  return (
    <div className="form-widget p-4">
      <Avatar
        uid={user?.id ?? ""}
        url={avatar_url}
        size={150}
        onUpload={(url) => {
          setAvatarUrl(url);
          updateProfile({ firstname, lastname, type, avatar_url: url });
        }}
      />
      <div>
        <label htmlFor="email">Email</label>
        <input id="email" type="text" value={session?.user.email} disabled />
      </div>
      <div>
        <label htmlFor="username">Firstname</label>
        <input
          id="firstname"
          type="text"
          value={firstname || ""}
          onChange={(e) => setFirstname(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="website">Lastname</label>
        <input
          id="lastname"
          type="text"
          value={lastname || ""}
          onChange={(e) => setLastname(e.target.value)}
        />
      </div>
      <div>
        <p>Type</p>
        <div className="flex justify-start space-x-8">
          <div className="flex space-x-2">
            <label htmlFor="is_tenant_radio">Tenant</label>
            <input
              id="is_tenant_radio"
              type="radio"
              checked={type === "tenant"}
              onChange={(e) => setType("tenant")}
            />
          </div>
          <div className="flex space-x-2">
            <label htmlFor="is_owner_radio">Owner</label>
            <input
              id="is_owner_radio"
              type="radio"
              checked={type === "owner"}
              onChange={(e) => setType("owner")}
            />
          </div>
          <div className="flex space-x-2">
            <label htmlFor="is_manager_radio">Manager</label>
            <input
              id="is_manager_radio"
              type="radio"
              checked={type === "manager"}
              onChange={(e) => setType("manager")}
            />
          </div>
          <div className="flex space-x-2">
            <label htmlFor="is_root_radio">Root</label>
            <input
              id="is_root_radio"
              type="radio"
              checked={type === "root"}
              onChange={(e) => setType("root")}
            />
          </div>
        </div>
      </div>
      <div>
        <button
          className="button primary block"
          onClick={() => updateProfile({ firstname, lastname, avatar_url, type })}
          disabled={loading}
        >
          {loading ? "Loading ..." : "Update"}
        </button>
      </div>
      <div>
        <button className="button block" onClick={() => supabase.auth.signOut()}>
          Sign Out
        </button>
      </div>
    </div>
  );
}
