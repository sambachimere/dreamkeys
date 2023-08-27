"use client";

import { ClientSideWrapper } from "@/components/utils/ClientSideWrapper";
// import "@/styles/globals.css";

import { Navbar } from "@/components/UI/navbar";

export default function AppartmentLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />

      <Navbar fullWidth />

      <div className="relative h-[calc(100vh-4rem)]">
        <ClientSideWrapper>{children}</ClientSideWrapper>
      </div>
    </div>
  );
}
