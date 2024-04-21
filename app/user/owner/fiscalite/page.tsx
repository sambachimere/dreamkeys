"use client";

import globalsStyles from "@/styles/globals.module.css";
import Link from "next/link";
import Card from "@/components/ui/custom/card/card";
import Image from "next/image";
import { DiscoverPremiumModal } from "@/components/ui/custom/modals/discover-premium-modal";
import DiscussContactModal from "@/components/ui/custom/modals/discuss-contact-modal";

export default function Page() {
  return (
    <div className={"relative h-screen bg-[#efeff2]"}>
      <div className="mx-6 space-y-5 pt-12 xl:mx-12">
        <div>
          <p className="mb-2 text-xl font-normal md:mb-5">Fiscalité</p>
          <div className="items-center justify-between gap-x-4 sm:flex">
            <h1 className="mb-2 text-[1.5rem] font-semibold sm:text-5xl sm:text-[2.5rem] md:mb-0">
              Fiscalité et comptabilité
            </h1>
            <Link className={globalsStyles.ButtonPrimary} href={"https://www.impots.gouv.fr/accueil"} target={"_blank"}>
              Déclarer ma fiscalité
            </Link>
          </div>
        </div>

        <Card title={"Offre de gestion locative"}>
          <p className={"text-md my-3 text-start"}>
            {
              "Passez à notre nouvelle offre de gestion locative premium pour bénéficier d’une aide à la déclaration d’impôts et du dossier comptable de l’année, en moins de 5 minutes."
            }
          </p>

          <div className={"gap-x-4 space-y-2 md:flex md:space-y-0"}>
            <DiscussContactModal>
              <button className={globalsStyles.ButtonSecondary}>{"Découvrir l’offre premium"}</button>
            </DiscussContactModal>

            <DiscoverPremiumModal>
              <button className={globalsStyles.ButtonPrimary}>
                <Image
                  className={"hidden sm:block"}
                  src={"/images/advise.png"}
                  alt={"advise-img"}
                  height={25}
                  width={25}
                />
                {"Discuter avec un conseiller"}
              </button>
            </DiscoverPremiumModal>
          </div>
        </Card>
      </div>
    </div>
  );
}
