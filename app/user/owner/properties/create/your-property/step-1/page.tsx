"use client";

import dynamic from "next/dynamic";

const Step1 = dynamic(() => import("./step-1").then((m) => m.Step1), {
  ssr: false,
});

export default function Page() {
  return <Step1 />;
}
