"use client";

import dynamic from "next/dynamic";

const PreviousCityPage = dynamic(() => import("./previous-city-page").then((m) => m.PreviousCityPage), {
  ssr: false,
});

export default function Page() {
  return <PreviousCityPage />;
}
