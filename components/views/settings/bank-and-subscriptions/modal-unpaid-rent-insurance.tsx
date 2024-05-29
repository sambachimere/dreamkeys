import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ScrollArea } from "@radix-ui/react-scroll-area";

export function ModalUnpaidRentInsurance() {
  return (
    <div className="h-full w-full">
      <div className="text-center">
        <p className="mb-3 text-xl font-semibold">Assurance Loyers Impayés</p>
      </div>
      <div className="px-3 py-5 text-sm sm:text-base">
        <div className="flex flex-col gap-5">
          <div>
            <h3 className="text-xl font-semibold">Détail des offres</h3>
            <p className="text-sm">Découvrez le détail de nos offres pour la gestion de votre logement</p>
            <div>
              <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Assurance de votre bien</AccordionTrigger>
                  <AccordionContent>
                    <ScrollArea className="">
                      <div className="flex flex-col gap-5">
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>Souscription d'un contrat avec notre partenaire Mila</strong>
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>Présentation et validation des dossiers locatifs avec Mila</strong>
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>
                                Remboursement dès la fin de premier mois constaté d'impayé et prise en charge du mois en
                                cours
                              </strong>
                            </p>
                          </div>
                        </div>
                      </div>
                    </ScrollArea>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Plafonds</AccordionTrigger>
                  <AccordionContent>
                    <ScrollArea className="">
                      <div className="flex flex-col gap-5">
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>Loyers impayés :</strong> aucune limite de montant ni de durée (sans franchise)
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>Détériorations immobilières :</strong> 10 000€ par sinistre et par lot (sans
                              franchise)
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>Protection juridique :</strong> 16 000€ TTC maximum (200€ de franchise)
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="mt-[9px] min-h-[5px] min-w-[5px] rounded-full bg-black" />
                          <div className="space-y-3">
                            <p className="leading-relaxed">
                              <strong>Taux d’effort locataire :</strong> maximum 40%
                            </p>
                          </div>
                        </div>
                      </div>
                    </ScrollArea>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
