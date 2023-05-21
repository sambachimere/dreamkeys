import { useSession } from "@supabase/auth-helpers-react";

export default function Home() {
  const session = useSession();

  console.log("current session", session);
  return <div></div>;
}
