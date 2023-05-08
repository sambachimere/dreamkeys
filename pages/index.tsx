import { useSession } from "@supabase/auth-helpers-react";
import Link from "next/link";

import OwnerBaseLayout from "../components/UI/OwnerBaseLayout";

export default function Home() {
  const session = useSession();

  console.log("current session", session);
  return <div></div>;
}
