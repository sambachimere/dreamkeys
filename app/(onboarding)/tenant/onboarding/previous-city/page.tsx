import Image from 'next/image';

import TempMapPlaceholder from '@/public/images/temp-map-placeholder.webp';

export default function Page() {
  return (
    <div className="text-blackDK mx-auto flex min-h-[calc(100vh-10rem)] max-w-7xl flex-col items-center justify-center gap-5 px-5 py-5 lg:min-h-[calc(100vh-5rem)] lg:gap-10 lg:py-10 2xl:px-0">
      <div className="space-y-5 text-center md:space-y-10">
        <h1 className="text-4xl font-semibold lg:text-5xl">
          Quelle est la ville de votre <br className="hidden sm:block" />
          <span className="text-pinkDK">précédent</span> logement ?
        </h1>
      </div>
      <Image
        src={TempMapPlaceholder}
        alt="Map - Onboarding owner"
        className="lg:w-1/2"
      />
    </div>
  );
}
