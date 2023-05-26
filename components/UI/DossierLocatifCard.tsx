import Link from "next/link";

import { PencilIcon, TrashIcon, ExclamationCircleIcon } from "@heroicons/react/24/outline";
import { SVGAttestationEmploi, SVGAvisImpot, SVGBulletinPaie, SVGPasseport, SVGQuittanceLoyer } from "@/public/SVGIcons";
import { Tenants } from "@/services/TenantService";

type Props = {
  href: string;
  name: string;
  type: string;
  job: string;
};

export function DossierLocatifCard({ href, name, type, job }: Props) {
  return (
    <div className="shadow-shadowDK rounded-[8px]">
      <div className="p-5 space-y-3">
        <p className="text-greenDK">{name}</p>
        <div className="flex items-center space-x-2">
          <p>{type}</p>
          <div className="w-1 h-1 bg-greenDK rounded-full" />
          <p>{job}</p>
        </div>
        <div className="flex items-center space-x-5">
          <Link href="/user/applicants/490076/edit">
            <PencilIcon className="text-grayDK h-6 w-6" aria-hidden="true" />
          </Link>
          <Link href="/user/applicants/1">
            <TrashIcon className="text-grayDK h-6 w-6" aria-hidden="true" />
          </Link>
        </div>
      </div>
      <hr />
      <div className="py-5 space-y-3 mb-2">
        <div className="flex items-center justify-between">
          <div className="w-full flex flex-col items-center">
            <SVGPasseport />
            <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
          </div>
          <div className="w-full flex flex-col items-center">
            <SVGQuittanceLoyer />
            <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
          </div>
          <div className="w-full flex flex-col items-center">
            <SVGAttestationEmploi />
            <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
          </div>
          <div className="w-full flex flex-col items-center">
            <SVGBulletinPaie />
            <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
          </div>
          <div className="w-full flex flex-col items-center">
            <SVGAvisImpot />
            <ExclamationCircleIcon className="text-orangeDK h-6 w-6" aria-hidden="true" />
          </div>
        </div>
        <p className="text-orangeDK text-center">Fiche incomplète</p>

        <div className="text-center">
          {/* <Link href={"/user/applicants/1"} className="px-4 py-2 bg-orangeDK text-white rounded-full mt-5"> */}
          <Link href={href} className="px-4 py-2 bg-orangeDK text-white rounded-full mt-5">
            Compléter la fiche
          </Link>
        </div>
      </div>
    </div>
  );
}
