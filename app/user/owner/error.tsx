'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  const [openContactModal, setOpenContactModal] = useState(false);

  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="space-y-5 p-3 text-blackDK">
      <h2 className="text-2xl font-medium md:text-4xl">Veuillez nous excuser, une erreur est survenue.</h2>

      <div className="flex w-fit flex-wrap items-center justify-center gap-3">
        <button
          className="rounded-full bg-[#21B86E] px-5 py-3 text-white"
          onClick={
            // Attempt to recover by trying to re-render the segment
            () => reset()
          }
        >
          Réessayer
        </button>
        <button className="rounded-full bg-greenDK px-5 py-3 text-white" onClick={() => router.push('/user/owner')}>
          Aller à l'accueil
        </button>
        <a href="tel:0184600606" className="rounded-full bg-[#21B86E] px-5 py-3 text-white">
          +33 1 84 60 06 06
        </a>
      </div>
    </div>
  );
}
