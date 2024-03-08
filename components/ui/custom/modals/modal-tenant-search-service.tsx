import { useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

import { Modal } from '@/components/ui/custom/modals/modal';
import { Keys } from '@/components/ui/custom/svgs/svg-icons';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

const diagnostics = [
  {
    num: '1',
    t1: '150€',
    t2: '155€',
    t3: '160€',
    t4: '165€',
    t5: '170€',
  },
  {
    num: '2',
    t1: '190€',
    t2: '210€',
    t3: '210€',
    t4: '220€',
    t5: '230€',
  },
  {
    num: '3',
    t1: '200€',
    t2: '220€',
    t3: '250€',
    t4: '260€',
    t5: '270€',
  },
  {
    num: '4',
    t1: '210€',
    t2: '250€',
    t3: '270€',
    t4: '290€',
    t5: '300€',
  },
  {
    num: '5',
    t1: '240€',
    t2: '270€',
    t3: '300€',
    t4: '310€',
    t5: '330€',
  },
  {
    num: '6',
    t1: '260€',
    t2: '290€',
    t3: '320€',
    t4: '340€',
    t5: '370€',
  },
];

export function ModalTenantSearchService({
  openServiceModal,
  setOpenServiceModal,
}) {
  const [displayPriceList, setDisplayPriceList] = useState(false);

  return (
    <Modal
      showModal={openServiceModal}
      setShowModal={setOpenServiceModal}
      backdropClassnames=""
      className="flex h-[calc(100%-100px)] w-full flex-col gap-8 overflow-y-scroll border bg-white p-4 sm:w-1/2"
    >
      <div className="h-full w-full">
        <div className="flex justify-end px-5">
          <XMarkIcon
            onClick={setOpenServiceModal}
            className="h-6 w-6 shrink-0 cursor-pointer text-gray-400 group-hover:text-secondary"
            aria-hidden="true"
          />
        </div>
        <div className="mb-5 text-center">
          <div className="flex items-center justify-center">
            <div className="w-12">
              <Keys />
            </div>
          </div>
          <p className="text-lg text-greenDK">Recherche de locataire</p>
        </div>
        <div className="px-10 pb-10">
          <div className="flex flex-col gap-5">
            <h3 className="text-center text-lg">
              Mise en location de votre bien
            </h3>
            <ul className="flex list-disc flex-col gap-5">
              <li>
                <span className="font-semibold">
                  Définition de votre projet avec un expert
                </span>{' '}
                par mail et par rendez-vous téléphonique Estimation de votre
                loyer, choix du type de location et du régime fiscal optimal.
              </li>
              <li>
                <p className="font-semibold">
                  Réalisation des diagnostics obligatoires
                </p>
                <p className="">
                  Les diagnostics resteront à vos frais : la facture des
                  diagnostics sera déduite du premier loyer encaissé.
                </p>
                <button
                  className="text-greenDK underline"
                  onClick={() => {
                    setDisplayPriceList(!displayPriceList);
                  }}
                >
                  {displayPriceList
                    ? 'Masquer la grille tarifaire'
                    : 'Voir la grille tarifaire'}
                </button>
              </li>

              {displayPriceList && (
                <Table>
                  {/* <TableCaption>A list of your recent invoices.</TableCaption> */}
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nb. diagnostics</TableHead>
                      <TableHead>T1</TableHead>
                      <TableHead>T2</TableHead>
                      <TableHead>T3</TableHead>
                      <TableHead>T4</TableHead>
                      <TableHead>T5</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {diagnostics.map((diagnostic) => (
                      <TableRow key={diagnostic.num}>
                        <TableCell>{diagnostic.num}</TableCell>
                        <TableCell>{diagnostic.t1}</TableCell>
                        <TableCell>{diagnostic.t2}</TableCell>
                        <TableCell>{diagnostic.t3}</TableCell>
                        <TableCell>{diagnostic.t4}</TableCell>
                        <TableCell>{diagnostic.t5}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}

              <li>
                <p className="font-semibold">
                  Reportage professionnel de votre logement (photos, vidéos HD,
                  visite virtuelle)
                </p>
                <p className="">
                  Votre logement bénéficie d’une visite virtuelle à 360° et de
                  visuels de haute qualité qui augmentent l’intérêt des
                  candidats pour votre logement de plus de 70%. Cela permet
                  également d’accélérer la mise en location en faisant
                  pré-visiter votre bien en ligne.
                </p>
                {/* <button className="text-greenDK underline">Voir un exemple</button> */}
              </li>
              <li>
                <span className="font-semibold">
                  Diffusion de votre annonce
                </span>{' '}
                sur les plus grandes plateformes immobilières et à nos réseaux
                partenaires (expatriés, entreprises, universités). DreamKeys
                dispose d’emplacements premium sur SeLoger, Leboncoin,
                Logic-Immo, Bien ici, AvendreAlouer, Lacartedescolocs,…
              </li>
              <li>
                <span className="font-semibold">
                  Mise à disposition d’un point relais
                </span>{' '}
                pour déposer vos clés à proximité de votre domicile ou du
                logement
              </li>
              <li>
                <span className="bg-greenDK/[0.2] px-2 py-1 text-sm text-greenDK">
                  Premium
                </span>{' '}
                <span className="font-semibold">
                  Mise à disposition d’un coursier
                </span>{' '}
                pour nous remettre vos clés où vous le désirez
              </li>
              <li>
                <span className="bg-greenDK/[0.2] px-2 py-1 text-sm text-greenDK">
                  Premium
                </span>{' '}
                <span className="font-semibold">
                  Si votre bien n’est pas en état d’être loué,
                </span>{' '}
                DreamKeys peut se charger de sa remise en état (travaux et
                ameublement) avant votre première location. Des devis
                d’ameublement et/ou de travaux vous seront soumis, et DreamKeys
                suivra et réceptionnera le chantier sans frais additionnels. Les
                travaux resteront à vos frais.
              </li>
              <li>
                <span className="bg-greenDK/[0.2] px-2 py-1 text-sm text-greenDK">
                  Premium
                </span>{' '}
                <span className="font-semibold">
                  En cas de logement neuf en VEFA uniquement
                </span>{' '}
                : représentation du propriétaire à la livraison du bien.
              </li>
            </ul>
          </div>
          <hr className="my-10" />
          <div className="flex flex-col gap-5">
            <h3 className="text-center text-lg">Visibilité</h3>
            <ul className="flex list-disc flex-col gap-5">
              <li>
                <p className="font-semibold">
                  Un boost offert sur SeLoger, leader des plateformes
                  immobilières en ligne
                </p>
                <p className="">
                  Votre logement bénéficiera d’un emplacement en tête de page et
                  d’une présence dans la newsletter SeLoger, d’une valeur de
                  ~50€
                </p>
              </li>
              <li>
                <p className="font-semibold">
                  Annonce sur DreamKeys.com (~ 200 000 visites en ligne / mois)
                </p>
              </li>
              <li>
                <p className="font-semibold">
                  Réalisation des diagnostics obligatoires
                </p>
              </li>
              <li>
                <p className="font-semibold">
                  Reportage professionnel de votre logement (photos, vidéos HD,
                  visite virtuelle)
                </p>
              </li>
              <li>
                <span className="bg-greenDK/[0.2] px-2 py-1 text-sm text-greenDK">
                  Premium
                </span>{' '}
                <span className="font-semibold">
                  Diffusion de votre annonce sur les plus grandes plateformes
                  immobilières et à nos réseaux partenaires (expatriés,
                  entreprises, universités)
                </span>
              </li>
              <li>
                <span className="bg-greenDK/[0.2] px-2 py-1 text-sm text-greenDK">
                  Premium
                </span>{' '}
                <span className="font-semibold">
                  Mise en avant de votre annonce sur nos emplacements les plus
                  premiums sur dreamKeys.com
                </span>
              </li>
            </ul>
          </div>
          <hr className="my-10" />
          <div className="flex flex-col gap-5">
            <h3 className="text-center text-lg">
              Recherche de votre locataire
            </h3>
            <ul className="flex list-disc flex-col gap-5">
              <li>
                <p className="font-semibold">
                  {' '}
                  Dépôt des candidatures 7/7j et 24/24h
                </p>
                <p className="">
                  Les locataires peuvent visiter et déposer leur dossier en
                  ligne à toute heure, notre plateforme les guide.
                </p>
              </li>
              <li>
                <span className="font-semibold">
                  Vérification des dossiers des candidats
                </span>{' '}
                par nos équipes et nos algorithmes de certifications (ressources
                financières, garants, authenticité des documents, vérification
                des garanties financières)
              </li>
              <li>
                <span className="font-semibold">
                  Proposition du meilleur profil locataire, soumise à votre
                  validation finale
                </span>{' '}
                Vous pourrez suivre les candidatures que nous
                pré-sélectionnerons et faire part de vos préférences directement
                dans votre espace en ligne.
              </li>
            </ul>
          </div>
          <hr className="my-10" />
          <div className="flex flex-col gap-5">
            <h3 className="text-center text-lg">Location de votre bien</h3>
            <ul className="flex list-disc flex-col gap-5">
              <li>
                <p className="font-semibold">
                  Rédaction et signature des actes de caution solidaires et des
                  baux
                </p>
                <p className="">
                  Les locataires peuvent visiter et déposer leur dossier en
                  ligne à toute heure, notre plateforme les guide.
                </p>
              </li>
              <li>
                <span className="font-semibold">
                  Mise en place des garanties locataires
                </span>{' '}
                (cautions solidaires, Garantie Loyer Impayé, VISALE, …)
              </li>
              <li>
                <p className="font-semibold">
                  Réalisation d’un état des lieux d’entrée digital complet avec
                  photos
                </p>
                {/* <button className="text-greenDK underline">Voir un exemple</button> */}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Modal>
  );
}
