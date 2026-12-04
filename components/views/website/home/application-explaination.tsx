import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { OwnerApplicationFeatures } from "@/components/views/website/owner-application-features";
import { TenantApplicationFeatures } from "@/components/views/website/tenant-application-features";

export type ApplicationExplainationProps = {
  ownerTabIsActive: boolean;
  setOwnerTabIsActive: (value: boolean) => void;
};

export function ApplicationExplaination({ ownerTabIsActive, setOwnerTabIsActive }: ApplicationExplainationProps) {
  return (
    <section className="bg-white px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">Plateforme dédiée</p>
          <h2 className="mt-2 font-serif text-balance text-3xl font-medium tracking-tight text-darkBlueDK sm:text-4xl">
            Tout votre suivi locatif réuni au même endroit.
          </h2>

          <div
            role="tablist"
            aria-label="Choisir l'espace à découvrir"
            className="mt-7 inline-flex rounded-full border border-stone-200 bg-[#F7F5F2] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={ownerTabIsActive}
              onClick={() => setOwnerTabIsActive(true)}
              className={`rounded-full px-6 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK ${
                ownerTabIsActive ? "bg-darkBlueDK text-white shadow-sm" : "text-slate-600 hover:text-darkBlueDK"
              }`}
            >
              Propriétaire
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!ownerTabIsActive}
              onClick={() => setOwnerTabIsActive(false)}
              className={`rounded-full px-6 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-darkBlueDK ${
                !ownerTabIsActive ? "bg-darkBlueDK text-white shadow-sm" : "text-slate-600 hover:text-darkBlueDK"
              }`}
            >
              Locataire
            </button>
          </div>
        </div>

        {ownerTabIsActive ? <OwnerApplicationFeatures /> : <TenantApplicationFeatures />}

        <div className="flex justify-center pt-4">
          {ownerTabIsActive ? (
            <Button
              asChild
              className="h-11 rounded-full bg-darkBlueDK px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-pinkDK"
            >
              <Link href="/gestion-locative" className="inline-flex items-center gap-2">
                <span>Mettre mon logement en ligne</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          ) : (
            <Button
              asChild
              className="h-11 rounded-full bg-darkBlueDK px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-pinkDK"
            >
              <Link href="/appartements" className="inline-flex items-center gap-2">
                <span>Parcourir les logements</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
