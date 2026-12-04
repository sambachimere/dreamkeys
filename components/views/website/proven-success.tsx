"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type ProvenSuccessProps = {
  ctaHref?: string;
  ctaLabel?: string;
};

export function ProvenSuccess({
  ctaHref = "/gestion-locative",
  ctaLabel = "Découvrir les tarifs propriétaires",
}: ProvenSuccessProps) {
  return (
    <section className="bg-white px-5 py-20 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-pinkDK">
            Confiance &amp; conformité
          </p>
          <h2 className="mt-2 font-serif text-balance text-3xl font-medium tracking-tight text-darkBlueDK sm:text-4xl">
            Une agence immobilière agréée, pensée pour durer.
          </h2>
          <p className="mt-3 text-pretty text-sm leading-relaxed text-slate-600 sm:text-base">
            Déjà plébiscitée par des propriétaires bailleurs et locataires partout en France pour sa transparence et sa
            réactivité.
          </p>
          <div className="mt-7 flex justify-center">
            <Button
              asChild
              className="h-11 rounded-full bg-darkBlueDK px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-pinkDK"
            >
              <Link href={ctaHref} className="inline-flex items-center gap-2">
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-2">
          <div className="relative min-h-[280px] overflow-hidden rounded-3xl bg-stone-100">
            <Image
              src="/images/paris-facade-agency.jpg"
              alt="Façade résidentielle haussmannienne gérée par DreamKeys à Paris"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <Card className="flex flex-col justify-center rounded-3xl border-stone-200/80 bg-[#F7F5F2]/60 shadow-none">
            <CardContent className="space-y-6 p-7 sm:p-10">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-700 ring-1 ring-stone-200/80">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Carte pro. CPI &amp; garantie financière</span>
                </span>
                <h3 className="pt-1 font-serif text-2xl font-medium tracking-tight text-darkBlueDK">
                  Une agence immobilière agréée
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                DreamKeys est titulaire d&apos;une carte professionnelle de transaction et de gestion immobilière
                délivrée par la Chambre de Commerce et d&apos;Industrie de Paris Île-de-France, avec garanties
                financières assurées par Galian.
              </p>

              <div className="grid grid-cols-3 items-center gap-3.5 border-t border-stone-200/80 pt-6">
                <div className="flex h-16 items-center justify-center rounded-xl border border-stone-200/80 bg-white px-3">
                  <Image
                    src="/logos/galian.svg"
                    alt="Logo Galian"
                    width={120}
                    height={44}
                    className="max-h-9 w-auto object-contain"
                  />
                </div>
                <div className="flex h-16 items-center justify-center rounded-xl border border-stone-200/80 bg-white px-3">
                  <Image
                    src="/logos/cci.jpeg"
                    alt="Logo CCI Paris Île-de-France"
                    width={140}
                    height={44}
                    className="max-h-9 w-auto object-contain"
                  />
                </div>
                <div className="flex h-16 items-center justify-center rounded-xl border border-stone-200/80 bg-white px-3">
                  <Image
                    src="/logos/la-french-tech.webp"
                    alt="Logo La French Tech"
                    width={44}
                    height={44}
                    className="max-h-9 w-auto object-contain"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
