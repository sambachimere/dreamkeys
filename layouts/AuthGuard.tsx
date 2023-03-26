import { supabase } from "@/utils/supabase";
import { useSession } from "@supabase/auth-helpers-react";
import { Auth } from "@supabase/auth-ui-react";
import { ThemeSupa } from "@supabase/auth-ui-shared";
import { FC, PropsWithChildren } from "react";

export const AuthGuard: FC<PropsWithChildren> = ({ children }) => {
  const session = useSession();

  return !session ? (
    <div className="text-white">
      <Auth supabaseClient={supabase} appearance={{ theme: ThemeSupa }} />
    </div>
  ) : (
    <>{children}</>
  );
};
