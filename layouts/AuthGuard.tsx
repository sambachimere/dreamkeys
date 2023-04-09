import { adminAuthSupabase, supabase } from "@/utils/supabase";
import { useSession } from "@supabase/auth-helpers-react";
import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { FC, PropsWithChildren, useState } from "react";

export const AuthGuard: FC<PropsWithChildren> = ({ children }) => {
  const session = useSession();
  const [showAdminForm, setShowAdminForm] = useState(false);
  const [userForm, setUserForm] = useState({
    email: "",
    password: "",
  });

  async function createAutoConfirmAccount(e: React.FormEvent) {
    e.preventDefault();

    console.log("createAutoConfirmAccount", userForm);

    const { data, error } = await adminAuthSupabase.createUser({
      email: userForm.email,
      password: userForm.password,
      email_confirm: true,
    });

    if (error) {
      console.warn(error);
      alert(error);
    }

    console.log("createAutoConfirmAccount done", { data, error });
    alert("user created ✅");
  }

  return !session ? (
    <div className="text-white p-4">
      <button onClick={() => setShowAdminForm((curr) => !curr)}>
        {showAdminForm ? "Hide" : "Show"} admin form
      </button>

      {!showAdminForm ? (
        <Auth supabaseClient={supabase} appearance={{ theme: ThemeSupa }} />
      ) : (
        <div className="text-white">
          <form className="flex flex-col space-y-2" onSubmit={createAutoConfirmAccount}>
            <div>
              <label htmlFor="custom-email">E-mail</label>
              <input
                type="email"
                name="custom-email"
                id="custom-email"
                value={userForm.email}
                onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="custom-password">Password</label>
              <input
                type="password"
                name="custom-password"
                id="custom-password"
                value={userForm.password}
                onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
              />
            </div>

            <button type="submit">Create auto-confirmed account</button>
          </form>
        </div>
      )}
    </div>
  ) : (
    <>{children}</>
  );
};
