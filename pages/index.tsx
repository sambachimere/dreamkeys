import { useSession } from "@supabase/auth-helpers-react";

import Link from "next/link";

export default function Home() {
  const session = useSession();

  console.log("current session", session);
  return (
    <div className="container" style={{ padding: "50px 0 100px 0" }}>
      <h1>Home</h1>
    </div>
  );
}
