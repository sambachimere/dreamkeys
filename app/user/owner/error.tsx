"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  const [openContactModal, setOpenContactModal] = useState(false);

  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="space-y-5 p-3">
      <h2 className="text-2xl md:text-4xl text-orangeDK">Veuillez nous excuser, une erreur est survenue.</h2>

      <div className="flex flex-wrap items-center justify-center gap-3 border border-greenDK p-5 w-fit">
        <button
          className="bg-greenDK text-white py-3 px-5 rounded-full"
          onClick={
            // Attempt to recover by trying to re-render the segment
            () => reset()
          }
        >
          Réessayer
        </button>
        <button className="bg-greenDK text-white py-3 px-5 rounded-full" onClick={() => router.push("/user/owner")}>
          Aller à l'accueil
        </button>
        <a href="tel:0184600606" className="bg-greenDK text-white py-3 px-5 rounded-full">
          +33 1 84 60 06 06
        </a>
      </div>
    </div>
  );
}
