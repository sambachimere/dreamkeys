import { Modal } from '@/components/ui/custom/modals/modal';
import { SVGCompleteRentalManagementService } from '@/components/ui/custom/svgs/svg-icons';
import { XMarkIcon } from '@heroicons/react/24/outline';

export function ModalCompleteRentalManagementService({
  openServiceModal,
  setOpenServiceModal,
}) {
  return (
    <Modal
      showModal={openServiceModal}
      setShowModal={setOpenServiceModal}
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
          <p className="text-lg text-greenDK">Gestion locative Premium</p>
        </div>
        <div className="px-5 pb-10 text-sm sm:text-base md:px-10">
          <div className="flex flex-col gap-5">
            <h3 className="text-center text-lg">
              Gestion administrative et comptable
            </h3>
            <ul className="flex list-disc flex-col gap-5">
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
          <hr className="my-5 sm:my-10" />
          <div className="flex flex-col gap-5">
            <h3 className="text-center text-lg">
              Maintenance et assistance technique
            </h3>
            <ul className="flex list-disc flex-col gap-5">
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
