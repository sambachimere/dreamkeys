import { useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

import { Modal } from '@/components/ui/custom/modals/modal';
import { SVGCompleteRentalManagementService } from '@/components/ui/custom/svgs/svg-icons';

export function ModalCompleteRentalManagementService({
  openServiceModal,
  setOpenServiceModal,
}) {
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
              <SVGCompleteRentalManagementService />
            </div>
          </div>
          <p className="text-lg text-greenDK">Gestion locative complète</p>
        </div>
        <div className="px-10 pb-10">
          <div className="flex flex-col gap-5">
            <h3 className="text-center text-lg">
              Gestion administrative et comptable
            </h3>
            <ul className="flex list-disc flex-col gap-5">
              <li>
                <span className="font-semibold">
                  Mise en place d’une relation de confiance
                </span>{' '}
                avec un interlocuteur DreamKeys dédié pour votre locataire.
                Contact par téléphone, WhatsApp et mail (temps médian de réponse
                par mail : 24h)
              </li>
              <li>
                <p className="font-semibold">
                  Avis d’échéance, quittance, révision des loyers et
                  régularisation des charges
                </p>
                <p className="">
                  Votre loyer peut être révisé à la hausse une fois par an selon
                  un indice publié par l’INSEE.
                </p>
              </li>
              <li>
                <span className="font-semibold">
                  Aide à la déclaration fiscale,
                </span>{' '}
                assistance pour les formalités administratives, mise à
                disposition d’un récapitulatif annuel des encaissements et des
                frais.
              </li>
              <li>
                <span className="font-semibold">
                  Encaissement et reversement mensuel des loyers en 7 jours
                  ouvrés
                </span>{' '}
                Contre 20 à 25 jours en agence classique.
              </li>
              <li>
                <span className="font-semibold">Espace en ligne</span> pour
                suivre vos flux financiers en temps réel
                <p className="">
                  Compte-rendus mensuels et alertes SMS (en cas de versement,
                  retard de paiement ou intervention nécessaire)
                </p>
                {/* <button className="text-greenDK underline">Voir un exemple</button> */}
              </li>
              <li>
                <span className="font-semibold">
                  Exportation de vos comptes, encaissements et décaissements au
                  format Excel{' '}
                </span>
                {/* <button className="text-greenDK underline">Voir un exemple</button> */}
              </li>
              <li>
                <span className="font-semibold">
                  Vérification de la conformité des différentes assurances
                  (propriétaires et locataires)
                </span>
              </li>
              <li>
                <span className="font-semibold">
                  Déclaration des nouveaux locataires au Trésor Public
                </span>
                <p>
                  La taxe d’habitation est à la charge du locataire s’il occupe
                  le logement au 1er janvier de l’année concernée. Si le
                  logement était loué à cette période, DreamKeys enverra une
                  attestation de location pour que vous puissiez être exonéré.e
                  de cette taxe.
                </p>
              </li>
              <li>
                <span className="font-semibold">
                  Traitement des dépôts de garantie
                </span>{' '}
                (reversés directement au propriétaire)
              </li>
              <li>
                <span className="font-semibold"> Relation avec le syndic</span>{' '}
                en cas d’incident dans le logement
              </li>
              <li>
                <span className="font-semibold">Gestion des avenants</span>
              </li>
              <li>
                <span className="bg-greenDK/[0.2] px-2 py-1 text-sm text-greenDK">
                  Premium
                </span>{' '}
                <span className="font-semibold">
                  Gestion et paiement des charges de copropriété
                </span>
                <p>
                  Indication des fonds travaux pris, modificatifs et réception
                  des décomptes annuels de charges.
                </p>
              </li>
              <li>
                <span className="bg-greenDK/[0.2] px-2 py-1 text-sm text-greenDK">
                  Premium
                </span>{' '}
                <span className="font-semibold">
                  Prise en compte de votre régime fiscal et création d'un
                  document d'aide à la déclaration d'impôt. Pour les régimes le
                  nécessitant, mise en relation avec un expert comptable à un
                  tarif préférentiel
                </span>
              </li>
            </ul>
          </div>
          <hr className="my-10" />
          <div className="flex flex-col gap-5">
            <h3 className="text-center text-lg">
              Maintenance et assistance technique
            </h3>
            <ul className="flex list-disc flex-col gap-5">
              <li>
                <p className="font-semibold">
                  Réseau d’artisans professionnels et sélectionnés par nos soins
                </p>
              </li>
              <li>
                <p className="font-semibold">
                  Gestion de la relation avec les compagnies d’assurance en cas
                  de sinistre
                </p>{' '}
                (dégât des eaux et suivi des travaux)
              </li>
              <li>
                <p className="font-semibold">
                  Gestion des travaux jusqu’à 2 000 € TTC avec votre accord
                </p>
                <p>
                  Au-delà, ces chantiers sont soumis à discussion avec le
                  propriétaire, et des frais s’appliqueront pour en assurer la
                  gestion.
                </p>
              </li>
              <li>
                <span className="bg-greenDK/[0.2] px-2 py-1 text-sm text-greenDK">
                  Premium
                </span>{' '}
                <span className="font-semibold">
                  Suivi et réception de chantiers supérieurs à 2 000 € TTC,
                </span>
                sans frais additionnels
              </li>
            </ul>
          </div>
          <hr className="my-10" />
          <div className="flex flex-col gap-5">
            <h3 className="text-center text-lg">En cas d’impayé de loyer</h3>
            <ul className="flex list-disc flex-col gap-5">
              <li>
                <p className="font-semibold">
                  {' '}
                  Relances simples (email et téléphone) puis relances par lettre
                  recommandée
                </p>
              </li>
              <li>
                <span className="font-semibold">
                  Gestion de la relation avec les assureurs (notamment Garantie
                  Loyers Impayés, garantie Visale et notre partenaire GarantMe)
                </span>{' '}
              </li>
              <li>
                <span className="bg-greenDK/[0.2] px-2 py-1 text-sm text-greenDK">
                  Premium
                </span>{' '}
                <span className="font-semibold">
                  Gestion intégrale des contentieux de loyer
                </span>{' '}
                : huissier, commandement de payer, assignation et présence au
                tribunal
              </li>
            </ul>
          </div>
          <hr className="my-10" />
          <div className="flex flex-col gap-5">
            <h3 className="text-center text-lg">Membre du Club DreamKeys</h3>
            <ul className="flex list-disc flex-col gap-5">
              <li>
                <span className="bg-greenDK/[0.2] px-2 py-1 text-sm text-greenDK">
                  Premium
                </span>{' '}
                <span className="font-semibold">
                  Bénéficiez de réductions dans notre réseau de partenaires
                </span>
                <p>
                  <span className="font-semibold">
                    Assurance Propriétaire Non Occupant :{' '}
                  </span>{' '}
                  - 10 %
                </p>
                <p>
                  <span className="font-semibold">Liasse fiscale : </span> 300 €
                  (accompagnement par un expert comptable pour votre fiscalité
                  immobilière)
                </p>
                <p>
                  <span className="font-semibold">Chasse immobilière : </span> -
                  10 % (accompagnement par un chasseur immobilier dans votre
                  projet d’investissement)
                </p>
                <p>
                  <span className="font-semibold">Ameublement : </span> - 10 %
                  (partenaires qualifiés qui vous seront présentés par votre
                  conseiller)
                </p>
              </li>
              <li>
                <span className="bg-greenDK/[0.2] px-2 py-1 text-sm text-greenDK">
                  Premium
                </span>{' '}
                <span className="font-semibold">
                  Accompagnement investisseur
                </span>{' '}
                : recevez en avant-première les annonces des membres vendant
                leur logement
              </li>
              <li>
                <span className="bg-greenDK/[0.2] px-2 py-1 text-sm text-greenDK">
                  Premium
                </span>{' '}
                <span className="font-semibold">
                  Faites bénéficier à votre locataire de réductions partenaires
                  (électricité, gaz, assurance MRH, …)
                </span>{' '}
              </li>
              <li>
                <span className="bg-greenDK/[0.2] px-2 py-1 text-sm text-greenDK">
                  Premium
                </span>{' '}
                <span className="font-semibold">
                  En cas de départ de votre locataire en moins de 3 mois
                </span>{' '}
                : nouvelle mise en location offerte
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Modal>
  );
}
