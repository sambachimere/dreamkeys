"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Tenants from "@/public/images/tenants.webp";
import CartPro from "@/public/logos/carte-pro.png";

export function ProvenSuccess() {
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
            Déjà plébiscitée par des milliers de locataires et propriétaires bailleurs partout en France pour sa
            transparence et sa réactivité.
          </p>
          <div className="mt-7 flex justify-center">
            <Button
              asChild
              className="h-11 rounded-full bg-darkBlueDK px-7 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-pinkDK"
            >
              <Link href="/gestion-locative" className="inline-flex items-center gap-2">
                <span>Découvrir les tarifs propriétaires</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border border-stone-200/80 bg-[#F7F5F2] p-3">
            <Image
              src={Tenants}
              alt="Locataires et propriétaires satisfaits par DreamKeys"
              className="h-full max-h-[380px] w-full rounded-2xl object-cover"
            />
          </div>

          <Card className="flex flex-col justify-center rounded-3xl border-stone-200/80 bg-white shadow-surface">
            <CardContent className="space-y-6 p-7 sm:p-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    Garantie financière &amp; carte pro.
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-medium tracking-tight text-darkBlueDK">
                    Une agence immobilière agréée
                  </h3>
                </div>
                <Image src={CartPro} alt="Badge carte professionnelle immobilière" className="w-20 shrink-0 sm:w-24" />
              </div>

              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                DreamKeys est titulaire d&apos;une carte professionnelle de transaction et de gestion immobilière
                délivrée par la Chambre de Commerce et d&apos;Industrie de Paris Île-de-France, avec garanties
                financières assurées par Galian.
              </p>

              <div className="grid grid-cols-3 items-center gap-4 border-t border-stone-100 pt-6">
                <div className="flex h-16 items-center justify-center rounded-xl border border-stone-200/80 bg-[#F7F5F2]/70 px-3">
                  <Image
                    src="/logos/galian.svg"
                    alt="Logo Galian"
                    width={120}
                    height={60}
                    className="max-h-10 w-auto object-contain"
                  />
                </div>
                <div className="flex h-16 items-center justify-center rounded-xl border border-stone-200/80 bg-[#F7F5F2]/70 px-3">
                  <Image
                    src="/logos/cci.jpeg"
                    alt="Logo CCI Paris Île-de-France"
                    width={160}
                    height={60}
                    className="max-h-10 w-auto object-contain"
                  />
                </div>
                <div className="flex h-16 items-center justify-center rounded-xl border border-stone-200/80 bg-[#F7F5F2]/70 px-3">
                  <Image
                    src="/logos/la-french-tech.webp"
                    alt="Logo La French Tech"
                    width={120}
                    height={60}
                    className="max-h-10 w-auto object-contain"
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
