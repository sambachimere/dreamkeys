"use client";

import { HomeIcon, MapPinIcon, CurrencyEuroIcon, ArrowsPointingOutIcon, CalendarIcon } from "@heroicons/react/24/outline";

import { Navbar } from "@/components/UI/navbar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/UI/avatar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/UI/accordion";
import { Separator } from "@/components/UI/separator";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/UI/table";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/UI/card";
import { Footer } from "@/components/UI/footer";

export default function Page() {
  return (
    <div className="">
      <Navbar />

      <div className="mx-auto max-w-7xl px-5 2xl:px-0 py-5 sm:py-10 flex gap-10">
        <div className="">
          <div className="lg:hidden">
            <div className="space-y-3">
              <div className="flex gap-2">
                <HomeIcon className="h-5 w-5 text-greenDK" />
                <p className="">T2 ● Meublé</p>
              </div>
              <div className="flex gap-2">
                <MapPinIcon className="h-5 w-5 text-greenDK" />
                <p className="text-greenDK">16 Rue D'arcueil, 92120, Montrouge</p>
              </div>
              <div className="flex gap-2">
                <CurrencyEuroIcon className="h-5 w-5 text-greenDK" />
                <div>
                  <p className="text-greenDK">1490,0€/mois</p>
                  <p className="text-grayDK">Dont 195 € de charges</p>
                </div>
              </div>
              <div className="flex gap-2">
                <ArrowsPointingOutIcon className="h-5 w-5 text-greenDK" />
                <p className="">53m2</p>
              </div>
              <div className="flex gap-2">
                <CalendarIcon className="h-5 w-5 text-greenDK" />
                <p>Disponibilité : immédiate</p>
              </div>
            </div>
            <Separator className="my-5" />
          </div>
          <h1 className="text-xl lg:text-3xl text-greenDK mb-3">Location d'un T2 meublé au 16 Rue D'arcueil, 92120, Montrouge</h1>
          <p>FLTK34648</p>
          <Separator className="my-5" />
          <h3 className="text-xl text-greenDK">Description de l'appartement</h3>
          <p className="text-sm lg:text-base mt-5">
            Situé à Montrouge, ce T3 meublé se trouve rue d'Arcueil. Non loin de l'arrêt de métro Barbara, le logement est proche
            de la Porte d'Orléans et de toutes les commodités. L'appartement, lumineux, est composé d'une très grande pièce de vie
            en double séjour, équipé d'un canapé convertible neuf et de son tapis, d'une table extensible et de ses 4 chaises (ces
            éléments seront livrés lors de l'emménagement). La cuisine est séparée et équipée avec plaques de cuisson, grand
            réfrigérateur et congélateur, lave-vaisselle et machine à laver. La chambre dispose d'un lit double et d'un dressing,
            et la salle de bain dispose d'une baignoire. La résidence dispose d'un local à vélo sécurisée Un garage est disponible
            en supplément, au tarif de 90€. Ce joli T3 en location n'attend plus que vous !
          </p>
          <Separator className="my-5" />
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <div className="text-greenDK">
              <p className="text-sm lg:text-base">Présenté par votre expert en location</p>
              <p className="text-lg lg:text-2xl">Valentin</p>
            </div>
          </div>
          <Separator className="my-5" />
          <h3 className="text-xl text-greenDK">Caractéristiques du bien</h3>
          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>Général</AccordionTrigger>
              <AccordionContent>
                <Table>
                  <TableBody className="border">
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                        <p>Parking</p>
                        <p className="font-semibold">Non</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Colocation acceptée</p>
                        <p className="font-semibold">Oui</p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                        <p>Box / garage</p>
                        <p className="font-semibold">Non</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Étage</p>
                        <p className="font-semibold">5 / 6</p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                        <p>Cave</p>
                        <p className="font-semibold">Non</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Gardiennage</p>
                        <p className="font-semibold">Oui</p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                        <p>Honoraires de location</p>
                        <p className="font-semibold">750 €</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Ascenseur</p>
                        <p className="font-semibold">Oui</p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                        <p>Durée du bail</p>
                        <p className="font-semibold">12 mois</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Dépôt de garantie</p>
                        <p className="font-semibold">2590 €</p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full sm:border-r">
                        <p>Accessible PMR</p>
                        <p className="font-semibold">Oui</p>
                      </TableCell>
                      <TableCell className="hidden font-medium sm:flex items-center justify-between w-full">
                        <p></p>
                        <p className="font-semibold"></p>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>Détail des charges</AccordionTrigger>
              <AccordionContent>
                <Table>
                  <TableBody className="border">
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                        <p>Montant</p>
                        <p className="font-semibold">195 € / mois</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Type de charges</p>
                        <p className="font-semibold">Provision</p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="">
                      <TableCell className="font-medium w-full border-b space-y-3">
                        <p>Inclus dans les charges</p>
                        <div className="flex items-center flex-wrap gap-3 text-greenDK">
                          <p className="font-semibold">Ordures</p>
                          <p className="font-semibold">Entretien parties communes</p>
                          <p className="font-semibold">Gardien</p>
                          <p className="font-semibold">Ascenseur</p>
                          <p className="font-semibold">Chauffage</p>
                          <p className="font-semibold">Eau courante</p>
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="">
                      <TableCell className="font-medium w-full border-b space-y-3">
                        <p>Non inclus dans les charges</p>
                        <div className="flex items-center flex-wrap gap-3 text-grayDK">
                          <p className="font-semibold">Ménage</p>
                          <p className="font-semibold">Eau chaude</p>
                          <p className="font-semibold">Gaz</p>
                          <p className="font-semibold">Internet (Fibre)</p>
                          <p className="font-semibold">Électricité</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>Mobilier et équipement</AccordionTrigger>
              <AccordionContent>
                <Table>
                  <TableBody className="border">
                    <TableRow className="">
                      <TableCell className="font-medium w-full border-b space-y-3">
                        <p>Équipement</p>
                        <div className="flex items-center flex-wrap gap-3">
                          <p className="font-semibold text-greenDK">Boîte aux lettres</p>
                          <p className="font-semibold text-greenDK">Raccordement machine</p>
                          <p className="font-semibold text-greenDK">Interphone</p>
                          <p className="font-semibold text-greenDK">Machine à laver</p>
                          <p className="font-semibold text-greenDK">Toilettes séparées</p>
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="">
                      <TableCell className="font-medium w-full border-b space-y-3">
                        <p>Couchage</p>
                        <div className="flex items-center flex-wrap gap-3">
                          <p className="font-semibold text-greenDK">Lit double</p>
                          <p className="font-semibold text-grayDK line-through">Canapé lit</p>
                          <p className="font-semibold text-grayDK line-through">Lit simple</p>
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="">
                      <TableCell className="font-medium w-full border-b space-y-3">
                        <p>Cuisine</p>
                        <div className="flex items-center flex-wrap gap-3">
                          <p className="font-semibold text-greenDK">Congélateur</p>
                          <p className="font-semibold text-greenDK">Réfrigérateur</p>
                          <p className="font-semibold text-greenDK">Lave vaisselle</p>
                          <p className="font-semibold text-greenDK">Plaques</p>
                          <p className="font-semibold text-greenDK">Four</p>
                          <p className="font-semibold text-grayDK line-through">Micro-ondes</p>
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="">
                      <TableCell className="font-medium w-full border-b space-y-3">
                        <p>Ameublement</p>
                        <div className="flex items-center flex-wrap gap-3">
                          <p className="font-semibold text-greenDK">Chaises</p>
                          <p className="font-semibold text-grayDK line-through">Dressing</p>
                          <p className="font-semibold text-grayDK line-through">Bureau</p>
                          <p className="font-semibold text-grayDK line-through">TV</p>
                          <p className="font-semibold text-grayDK line-through">Table</p>
                          <p className="font-semibold text-grayDK line-through">Canapé</p>
                        </div>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>Dépenses énergétiques</AccordionTrigger>
              <AccordionContent>
                <Table>
                  <TableBody className="border">
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                        <p>Nature du chauffage</p>
                        <p className="font-semibold">Fioul</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Type de chauffage</p>
                        <p className="font-semibold">Collectif</p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="">
                      <TableCell className="font-medium w-full sm:border-b space-y-3 flex flex-col sm:flex-row justify-between">
                        <p>Diagnostic performance énergétique </p>

                        <div className="w-full sm:w-1/2">
                          <div className="flex items-center gap-1">
                            <div className="h-2 w-[15%] bg-[#319834]"></div>
                            <div className="h-2 w-[15%] bg-[#33cc31]"></div>
                            <div className="h-2 w-[15%] bg-[#9FE855]"></div>
                            <div className="h-2 w-[15%] bg-[#F7E600]"></div>
                            <div className="w-[15%] bg-[#fbcc05] text-center text-white p-1">E</div>
                            <div className="h-2 w-[15%] bg-[#fc9935]"></div>
                            <div className="h-2 w-[15%] bg-[#fc0205]"></div>
                          </div>
                          <div className="flex items-center justify-around border rounded-md p-3 mt-3">
                            <div className="flex flex-col gap-1 items-center justify-center">
                              <p>CONSOMMATION</p>
                              <div className="flex items-center gap-2">
                                <div className="bg-[#fbcc05] text-center text-white py-[2px] px-2">E</div>
                                <p className="text-lg">256</p>
                              </div>
                              <p>kWh/m2.an</p>
                            </div>
                            <div className="w-[1px] h-[40px] bg-grayDK" />
                            <div className="flex flex-col gap-1 items-center justify-center">
                              <p>EMISSION</p>
                              <div className="flex items-center gap-2">
                                <div className="bg-[#F7E600] text-center text-white px-2">D</div>
                                <p className="text-lg">38</p>
                              </div>
                              <p>kg CO2/m2.an</p>
                            </div>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
              <AccordionTrigger>Mesures</AccordionTrigger>
              <AccordionContent>
                <Table>
                  <TableBody className="border">
                    <TableRow className="bg-gray-50">
                      <TableCell className="w-full border-b space-y-3 text-greenDK font-semibold">Son</TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                        <p>Double Vitrage</p>
                        <p className="font-semibold">Oui</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Intensité sonore fenêtres ouvertes</p>
                        <p className="font-semibold">40 dB</p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full sm:border-r">
                        <p>Intensité sonore fenêtres fermées</p>
                        <p className="font-semibold">36 dB</p>
                      </TableCell>
                      <TableCell className="hidden font-medium sm:flex items-center justify-between w-full"></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </AccordionContent>
              <AccordionContent>
                <Table>
                  <TableBody className="border">
                    <TableRow className="bg-gray-50">
                      <TableCell className="w-full border-b space-y-3 text-greenDK font-semibold">Luminosité</TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                        <p>Orientation principale</p>
                        <p className="font-semibold">280° - Ouest</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Nombre de fenêtres</p>
                        <p className="font-semibold">4</p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full sm:border-r">
                        <p>Appartement traversant</p>
                        <p className="font-semibold">Non</p>
                      </TableCell>
                      <TableCell className="hidden font-medium sm:flex items-center justify-between w-full"></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </AccordionContent>
              <AccordionContent>
                <Table>
                  <TableBody className="border">
                    <TableRow className="bg-gray-50">
                      <TableCell className="w-full border-b space-y-3 text-greenDK font-semibold">Caractéristiques</TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                        <p>Nature du vis-à-vis</p>
                        <p className="font-semibold">Rue</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Hauteur sous plafond</p>
                        <p className="font-semibold">248 cm</p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                        <p>Distance au vis-à-vis</p>
                        <p className="font-semibold">30 m</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Étage</p>
                        <p className="font-semibold">5 / 6</p>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </AccordionContent>
              <AccordionContent>
                <Table>
                  <TableBody className="border">
                    <TableRow className="bg-gray-50">
                      <TableCell className="w-full border-b space-y-3 text-greenDK font-semibold">Humidité</TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full sm:border-r">
                        <p>Taux d'humidité</p>
                        <p className="font-semibold">49 %</p>
                      </TableCell>
                      <TableCell className="hidden font-medium sm:flex items-center justify-between w-full"></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <h3 className="text-xl text-greenDK mt-5">Localisation</h3>
          <Separator className="my-5" />
          <h3 className="text-xl text-greenDK">Nos autres logements à proximité de Montrouge - Rue D'arcueil</h3>
        </div>
        <div className="hidden lg:block sticky top-0 min-w-[350px]">
          <Card className="p-5 shadow-shadowDK">
            <button className="bg-greenDK py-3 text-white rounded-full w-full" onClick={() => {}}>
              Déposer ma candidature
            </button>
            <Separator className="my-5" />
            <div className="space-y-3">
              <div className="flex gap-2">
                <HomeIcon className="h-5 w-5 text-greenDK" />
                <p className="">T2 ● Meublé</p>
              </div>
              <div className="flex gap-2">
                <MapPinIcon className="h-5 w-5 text-greenDK" />
                <p className="text-greenDK">16 Rue D'arcueil, 92120, Montrouge</p>
              </div>
              <div className="flex gap-2">
                <CurrencyEuroIcon className="h-5 w-5 text-greenDK" />
                <div>
                  <p className="text-greenDK">1490,0€/mois</p>
                  <p className="text-grayDK">Dont 195 € de charges</p>
                </div>
              </div>
              <div className="flex gap-2">
                <ArrowsPointingOutIcon className="h-5 w-5 text-greenDK" />
                <p className="">53m2</p>
              </div>
              <div className="flex gap-2">
                <CalendarIcon className="h-5 w-5 text-greenDK" />
                <p>Disponibilité : immédiate</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="bg-white border-t w-full h-20 fixed bottom-0 lg:hidden p-5 flex items-center justify-between">
        <button className="border border-greenDK py-3 px-5 text-greenDK rounded-full" onClick={() => {}}>
          Visite virtuelle
        </button>
        <button className="bg-greenDK py-3 px-5 text-white rounded-full" onClick={() => {}}>
          Candidater
        </button>
      </div>
      <Footer />
    </div>
  );
}
