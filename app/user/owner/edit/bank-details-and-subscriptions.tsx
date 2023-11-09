import { ChevronDownIcon, ChevronUpIcon, XMarkIcon } from "@heroicons/react/24/outline";

import { Toggler } from "@/components/UI/Toggler";
import { useEffect, useState } from "react";
import { updateUserProfileByUserId } from "@/services/client/ProfileService";
import { toast } from "../../../../components/UI/use-toast";
import { Modal } from "@/components/UI/Modal/Modal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/UI/accordion";
import { Label } from "@/components/UI/label";
import { RadioGroup, RadioGroupItem } from "@/components/UI/radio-group";

type Props = {
  session: any;
  profile: any;
};

export function BankDetailsAndSubscriptions({ session, profile }: Props) {
  const [userProfile, setUserProfile] = useState(profile);
  const [loading, setLoading] = useState(false);
  const [openUnpaidRentInsuranceModal, setOpenUnpaidRentInsuranceModal] = useState(false);

  // useEffect(() => {
  //   console.log(housingInformationAlerts);
  // }, [housingInformationAlerts]);

  async function updateProfile() {
    setLoading(true);

    try {
      updateUserProfileByUserId({
        userId: session?.user?.id,
        updateParams: {
          ...userProfile,
        },
      });

      toast({
        title: "Profil mis à jour",
      });
    } catch (error) {
      toast({
        title: "Erreur lors de la mise à jour du profil. Veuillez réessayer ou nous contacter.",
        variant: "orange",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="sm:flex justify-start items-start gap-5">
        <div className="w-full flex flex-col">
          <div className="flex items-center justify-between py-3 px-3 cursor-pointer border border-black">
            <div className="space-y-1">
              <p className="text-black">IBAN</p>
              <p className="text-sm">FRXX XXXX XXXX XXXX XXXX XXX0 143</p>
            </div>

            <button className="underline">Modifier</button>
          </div>
          <MandateInformations />
          <MandateInformations />
        </div>
        <div className="shadow-shadowDK rounded-[8px] sm:w-3/4">
          <div className="p-5 space-y-5">
            <div>
              <p className="text-greenDK text-xl">Notre devoir de conseil</p>
              <p className="text-greenDK text-xl">Situation économique et augmentation des impayés locataires</p>
            </div>
            <p>
              Dans cette période économique marquée par une forte inflation, le nombre d'impayés augmente rapidement, atteignant
              même 10% dans le parc social. Pour sécuriser vos revenus, nous vous conseillons de souscrire à notre assurance loyer
              impayé - également possible en cours de bail.
            </p>
            <button
              onClick={() => setOpenUnpaidRentInsuranceModal(true)}
              className="px-4 py-3 bg-greenDK text-white rounded-full mt-5 w-full"
            >
              Je me renseigne
            </button>
          </div>
        </div>
      </div>
      <div className="flex justify-end">
        <button onClick={updateProfile} className="px-4 py-2 bg-greenDK text-white rounded-full mt-5">
          {loading ? "Enregistrement en cours..." : "Enregistrer les préférences"}
        </button>
      </div>
      <ModalUnpaidRentInsurance
        openServiceModal={openUnpaidRentInsuranceModal}
        setOpenServiceModal={() => {
          setOpenUnpaidRentInsuranceModal(!openUnpaidRentInsuranceModal);
        }}
      />
    </>
  );
}

function MandateInformations({}) {
  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between py-3 px-3 cursor-pointer border-b border-grayDK">
        <div className="space-y-1">
          <p className="text-black">Mandat n°21915</p>
          <p className="text-sm">1 logement associé </p>
        </div>

        <button className="underline">Voir</button>
      </div>
      <div className="flex items-center justify-between py-3 px-3 cursor-pointer border-b border-grayDK bg-grayDK/20">
        <div className="space-y-1">
          <p className="text-black">Recherche de locataire</p>
          <p className="text-sm">Offre premium 100 % / location TTC</p>
        </div>

        <button className="underline">Modifier</button>
      </div>
      <div className="flex items-center justify-between py-3 px-3 cursor-pointer border-b border-grayDK bg-grayDK/20">
        <div className="space-y-1">
          <p className="text-black">Gestion locative</p>
          <p className="text-sm">Offre standard 3.9 % / mois TTC</p>
        </div>

        <button className="underline">Modifier</button>
      </div>
      <div className="flex items-center justify-between py-3 px-3 cursor-pointer border-b border-grayDK bg-grayDK/20">
        <div className="space-y-1">
          <p className="text-black">Assurance Loyers Impayés</p>
          <p className="text-sm">Offre standard 2.5 % / mois TTC</p>
        </div>

        <button className="underline">Modifier</button>
      </div>
    </div>
  );
}

function ModalUnpaidRentInsurance({ openServiceModal, setOpenServiceModal }) {
  return (
    <Modal
      showModal={openServiceModal}
      setShowModal={setOpenServiceModal}
      className="w-full sm:w-1/2 md:w-1/3 h-fit max-h-[calc(100%-100px)] flex flex-col gap-8  py-4 bg-white border overflow-y-scroll"
    >
      <div className="w-full h-full">
        <div className="flex justify-end px-5">
          <XMarkIcon
            onClick={setOpenServiceModal}
            className="cursor-pointer h-6 w-6 shrink-0 text-gray-400 group-hover:text-secondary"
            aria-hidden="true"
          />
        </div>
        <div className="text-center mb-10">
          <p className="text-xl font-semibold">Assurance Loyers Impayés</p>
        </div>
        <div className="px-5 md:px-10 pb-10 text-sm sm:text-base">
          <div className="flex flex-col gap-5">
            <div>
              <h3 className="text-xl font-semibold">Détail des offres</h3>
            </div>
            <p>Découvrez le détail de nos offres pour la gestion de votre logement</p>
            <div>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Assurance de votre bien</AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-disc list-inside flex flex-col gap-5">
                      <li className="font-semibold">Souscription d'un contrat avec notre partenaire Mila</li>
                      <li className="font-semibold">Présentation et validation des dossiers locatifs avec Mila</li>
                      <li className="font-semibold">
                        Remboursement dès la fin de premier mois constaté d'impayé et prise en charge du mois en cours
                      </li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Plafonds</AccordionTrigger>
                  <AccordionContent>
                    <ul className="list-disc list-inside flex flex-col gap-5">
                      <li>
                        <span className="font-semibold">Loyers impayés :</span> aucune limite de montant ni de durée (sans
                        franchise)
                      </li>
                      <li>
                        <span className="font-semibold">Détériorations immobilières :</span> 10 000€ par sinistre et par lot (sans
                        franchise)
                      </li>
                      <li>
                        <span className="font-semibold">Protection juridique :</span> 16 000€ TTC maximum (200€ de franchise)
                      </li>
                      <li>
                        <span className="font-semibold">Taux d’effort locatairea :</span> maximum 40%
                      </li>
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            <div className="flex flex-col gap-5">
              <div>
                <h3 className="text-xl font-semibold">Choix de l'offre</h3>
                <RadioGroup defaultValue="dont-subscribe" className="flex flex-col gap-5 mt-5">
                  <div className="flex items-center space-x-4">
                    <RadioGroupItem value="dont-subscribe" id="r1" className="w-5 h-5 border-grayDK" />
                    <Label
                      htmlFor="r1"
                      className="text-sm text-grayDK font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 px-2 py-1 border border-grayDK"
                    >
                      Ne pas souscrire
                    </Label>
                  </div>
                  <hr />
                  <div className="flex items-center space-x-4">
                    <RadioGroupItem value="sunscribe" id="r2" className="w-5 h-5 border-greenDK" />
                    <div className="flex flex-col gap-1">
                      <Label
                        htmlFor="r2"
                        className="text-sm text-greenDK font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 px-2 py-1 border border-greenDK w-fit"
                      >
                        Offre Standard
                      </Label>
                      <Label htmlFor="r2" className="text-sm text-muted-foreground">
                        2.5 % du loyer charges comprises TTC / mois
                      </Label>
                    </div>
                  </div>
                  <hr />
                </RadioGroup>
              </div>
            </div>
          </div>
        </div>
        <div className="px-4 w-full">
          <button onClick={() => {}} className="py-3 bg-greenDK text-white rounded-full w-full">
            Prévenir mon agent
          </button>
        </div>
      </div>
    </Modal>
  );
}
