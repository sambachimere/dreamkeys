import { Suspense } from "react";
import { GestionLocativePage } from "./gestion-locative-page";

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F5F2]" />}>
      <GestionLocativePage />
    </Suspense>
  );
}
