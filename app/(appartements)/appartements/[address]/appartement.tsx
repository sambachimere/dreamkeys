"use client";

import { useEffect, useState } from "react";
import FsLightbox from "fslightbox-react";
import Image from "next/image";

import { createClient } from "@/lib/supabase/client";
import { HomeIcon, MapPinIcon, CurrencyEuroIcon, ArrowsPointingOutIcon, CalendarIcon } from "@heroicons/react/24/outline";
import { XMarkIcon, DevicePhoneMobileIcon, ComputerDesktopIcon, CalendarDaysIcon } from "@heroicons/react/24/outline";

import { Modal } from "@/components/UI/Modal/Modal";
import { AuthModal } from "@/components/UI/Modal/auth-modal";
import { Navbar } from "@/components/UI/navbar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/UI/avatar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/UI/accordion";
import { Separator } from "@/components/UI/separator";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/UI/table";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/UI/card";
import { Footer } from "@/components/UI/footer";
import { PropertyStates } from "@/types/database/OwnerOnboarding/PropertyStates";
import { chargesDetailsKeyMapping, equipementKeyMapping, bedding, kitchen, furnishings } from "@/lib/utils";
import { classNames } from "@/lib/classNames";
import { createApplication } from "@/services/client/application-service";
import { toast } from "@/components/UI/use-toast";
import Link from "next/link";
import { ApplicationStatuses } from "@/types/database/ApplicationStatuses";
import { formatDateFromDbToInput } from "@/lib/utils";

export function Appartement({ session, property, tenantFile, application }) {
  const supabase = createClient();

  const [propertyData, setPropertyData] = useState(property);
  const [applicationData, setApplicationData] = useState(application);

  const [fileImages, setFileImages] = useState([]);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showApplicationModal, setShowApplicationModal] = useState(false);

  const includedChargesDetails = Object.entries(propertyData?.charges_details).filter(([key, value]) => value === true);
  const nonIncludedChargesDetails = Object.entries(propertyData?.charges_details).filter(
    ([key, value]) => value === false || value === null
  );

  const [includedEquipement, setIncludedEquipement] = useState([]);
  const [nonIncludedEquipement, setNonIncludedEquipement] = useState([]);
  const [includedBedding, setIncludedBedding] = useState([]);
  const [nonIncludedBedding, setNonIncludedBedding] = useState([]);
  const [includedKitchen, setIncludedKitchen] = useState([]);
  const [nonIncludedKitchen, setNonIncludedKitchen] = useState([]);
  const [includedFurnishings, setIncludedFurnishings] = useState([]);
  const [nonIncludedFurnishings, setNonIncludedFurnishings] = useState([]);

  const [lightboxController, setLightboxController] = useState({
    toggler: false,
    slide: 1,
  });

  useEffect(() => {
    const _includedEquipement = propertyData?.furniture_and_equipment?.equipement
      ? Object.entries(propertyData?.furniture_and_equipment?.equipement).filter(([key, value]) => value === true)
      : [];
    const _nonIncludedEquipement = propertyData?.furniture_and_equipment?.equipement
      ? Object.entries(propertyData?.furniture_and_equipment?.equipement).filter(
          ([key, value]) => value === false || value === null
        )
      : [];
    const _includedBedding = propertyData?.furniture_and_equipment?.equipement
      ? Object.entries(propertyData?.furniture_and_equipment?.bedding).filter(([key, value]) => value === true)
      : [];
    const _nonIncludedBedding = propertyData?.furniture_and_equipment?.equipement
      ? Object.entries(propertyData?.furniture_and_equipment?.bedding).filter(([key, value]) => value === false || value === null)
      : [];
    const _includedKitchen = propertyData?.furniture_and_equipment?.equipement
      ? Object.entries(propertyData?.furniture_and_equipment?.kitchen).filter(([key, value]) => value === true)
      : [];
    const _nonIncludedKitchen = propertyData?.furniture_and_equipment?.equipement
      ? Object.entries(propertyData?.furniture_and_equipment?.kitchen).filter(([key, value]) => value === false || value === null)
      : [];
    const _includedFurnishings = propertyData?.furniture_and_equipment?.equipement
      ? Object.entries(propertyData?.furniture_and_equipment?.furnishings).filter(([key, value]) => value === true)
      : [];
    const _nonIncludedFurnishings = propertyData?.furniture_and_equipment?.equipement
      ? Object.entries(propertyData?.furniture_and_equipment?.furnishings).filter(
          ([key, value]) => value === false || value === null
        )
      : [];

    setIncludedEquipement(_includedEquipement);
    setNonIncludedEquipement(_nonIncludedEquipement);
    setIncludedBedding(_includedBedding);
    setNonIncludedBedding(_nonIncludedBedding);
    setIncludedKitchen(_includedKitchen);
    setNonIncludedKitchen(_nonIncludedKitchen);
    setIncludedFurnishings(_includedFurnishings);
    setNonIncludedFurnishings(_nonIncludedFurnishings);

    const fetchFileUrls = async () => {
      // TODO: improve path
      const { data, error } = await supabase.storage.from("properties").list(propertyData?.property_id);

      // console.log("fetchFileImages 0", { data });

      if (error) {
        console.error(error.message);
        return;
      }

      const images = data.map((file) => {
        const filePath = `${propertyData?.property_id}/${file.name}`;
        const _url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/properties/${propertyData?.property_id}/${file.name}`;
        return { filePath, url: _url };
      });

      // console.log("fetchFileImages images", { images });

      setFileImages(images);
    };

    fetchFileUrls();
  }, [propertyData]);

  function displayConsumption() {
    const consumption = propertyData?.energy_expenses?.consumption;

    if (consumption?.letter === "A") {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#319834] text-center text-white py-[2px] px-2">A</div>
          <p className="text-lg">{consumption?.number}</p>
        </div>
      );
    } else if (consumption?.letter === "B") {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#33cc31] text-center text-white py-[2px] px-2">B</div>
          <p className="text-lg">{consumption?.number}</p>
        </div>
      );
    } else if (consumption?.letter === "C") {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#9FE855] text-center text-white py-[2px] px-2">C</div>
          <p className="text-lg">{consumption?.number}</p>
        </div>
      );
    } else if (consumption?.letter === "D") {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#F7E600] text-center text-white py-[2px] px-2">D</div>
          <p className="text-lg">{consumption?.number}</p>
        </div>
      );
    } else if (consumption?.letter === "E") {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#fbcc05] text-center text-white py-[2px] px-2">E</div>
          <p className="text-lg">{consumption?.number}</p>
        </div>
      );
    } else if (consumption?.letter === "F") {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#fc9935] text-center text-white py-[2px] px-2">F</div>
          <p className="text-lg">{consumption?.number}</p>
        </div>
      );
    } else if (consumption?.letter === "G") {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#fc0205] text-center text-white py-[2px] px-2">G</div>
          <p className="text-lg">{consumption?.number}</p>
        </div>
      );
    }
  }
  function displayEmission() {
    const emission = propertyData?.energy_expenses?.emission;

    if (emission?.letter === "A") {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#319834] text-center text-white py-[2px] px-2">A</div>
          <p className="text-lg">{emission?.number}</p>
        </div>
      );
    } else if (emission?.letter === "B") {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#33cc31] text-center text-white py-[2px] px-2">B</div>
          <p className="text-lg">{emission?.number}</p>
        </div>
      );
    } else if (emission?.letter === "C") {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#9FE855] text-center text-white py-[2px] px-2">C</div>
          <p className="text-lg">{emission?.number}</p>
        </div>
      );
    } else if (emission?.letter === "D") {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#F7E600] text-center text-white py-[2px] px-2">D</div>
          <p className="text-lg">{emission?.number}</p>
        </div>
      );
    } else if (emission?.letter === "E") {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#fbcc05] text-center text-white py-[2px] px-2">E</div>
          <p className="text-lg">{emission?.number}</p>
        </div>
      );
    } else if (emission?.letter === "F") {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#fc9935] text-center text-white py-[2px] px-2">F</div>
          <p className="text-lg">{emission?.number}</p>
        </div>
      );
    } else if (emission?.letter === "G") {
      return (
        <div className="flex items-center gap-2">
          <div className="bg-[#fc0205] text-center text-white py-[2px] px-2">G</div>
          <p className="text-lg">{emission?.number}</p>
        </div>
      );
    }
  }

  const energyPerformanceDiagnosticsLetter = propertyData?.energy_expenses?.consumption?.letter;

  function toggleLightboxOnSlide(index: number) {
    setLightboxController({
      toggler: !lightboxController.toggler,
      slide: index + 1,
    });
  }

  async function handleApplicationCreation() {
    // console.log("handleApplicationCreation -> property: ", propertyData);
    // console.log("handleApplicationCreation -> tenantFile: ", tenantFile);

    try {
      const applicationName = session?.user?.user_metadata?.first_name + " " + session?.user?.user_metadata?.last_name;
      const application = await createApplication({
        tenantFile: tenantFile,
        property: propertyData,
        rentalStartDate: applicationData?.rental_start_date,
        name: applicationName,
      });
      // console.log("application: ", application);

      setShowApplicationModal(false);

      toast({
        title: "Candidature envoyée !",
        description: "Votre candidature a bien été envoyée, nous vous recontacterons rapidement.",
      });

      setApplicationData(application);
    } catch (err) {
      console.error(err);

      toast({
        title: "Erreur",
        description: "Une erreur est survenue, veuillez réessayer.",
        variant: "orange",
      });

      throw new Error("Could not create application");
    }
  }

  function displayApplicationButton() {
    if (!session) {
      return (
        <button onClick={() => setShowAuthModal(true)} className="bg-greenDK py-3 text-white rounded-full w-full">
          Déposer ma candidature
        </button>
      );
    }

    if (applicationData?.status === ApplicationStatuses.VALIDATED) {
      return (
        <Link href="/user/tenant">
          <p className="rounded-full w-full text-greenDK text-lg text-center font-semibold">Vous êtes locataire de ce bien</p>
          <p className="bg-greenDK py-3 text-white rounded-full w-full text-center">Voir votre dashboard</p>
        </Link>
      );
    } else if (applicationData) {
      return (
        <Link href="/user/tenant/applications">
          <p className="bg-greenDK py-3 text-white rounded-full w-full text-center">Voir ma candidature</p>
        </Link>
      );
    } else {
      return (
        <button onClick={() => setShowApplicationModal(true)} className="bg-greenDK py-3 text-white rounded-full w-full">
          Déposer ma candidature
        </button>
      );
    }
  }

  return (
    <div className="">
      <div className="px-4 sm:px-6  mt-5 lg:mt-10 relative max-w-7xl mx-auto">
        <div className="md:grid grid-cols-2 gap-5">
          {fileImages?.length > 1 ? (
            <Image
              alt={`${propertyData?.address} property image 1`}
              src={`${fileImages[0]?.url}`}
              className="rounded-sm cursor-pointer"
              width={1200}
              height={945}
              style={{
                maxWidth: "100%",
                height: "auto",
              }}
              onClick={() => toggleLightboxOnSlide(1)}
            />
          ) : null}
          <p className="text-primary text-xl bg-white px-4 py-2 rounded-sm w-fit absolute bottom-5 right-10 sm:right-11 md:hidden">
            1 / {fileImages?.length}
          </p>
          {fileImages?.length > 5 ? (
            <p className="text-primary text-lg bg-white px-4 py-2 rounded-sm w-fit absolute bottom-5 lg:bottom-6 right-10 lg:right-14  hidden md:block">
              +{fileImages?.length - 5} photos
            </p>
          ) : null}
          <div className="hidden md:grid sm:grid-cols-2 gap-5">
            {fileImages.slice(0, 4).map((propertyImage, index) => (
              <Image
                key={`${propertyData?.address}-image-${index}`}
                alt={`${propertyData?.address} image ${index}`}
                src={`${propertyImage?.url}`}
                className="rounded-sm cursor-pointer"
                style={{
                  maxWidth: "100%",
                  height: "auto",
                }}
                width={1200}
                height={550}
                onClick={() => toggleLightboxOnSlide(index)}
                priority
              />
            ))}
          </div>
          <FsLightbox
            toggler={lightboxController.toggler}
            sources={[...fileImages?.map((image) => image.url)]}
            types={[...new Array(fileImages?.length).fill("image")]}
            slide={lightboxController.slide}
          />
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 2xl:px-0 py-5 sm:py-10 flex gap-10">
        <div className="w-full">
          <div className="lg:hidden">
            <div className="space-y-3">
              <div className="flex gap-2">
                <HomeIcon className="h-5 w-5 text-greenDK" />
                <p className="">T2 ● Meublé</p>
              </div>
              <div className="flex gap-2">
                <MapPinIcon className="h-5 w-5 text-greenDK" />
                <p className="text-greenDK">{propertyData?.address}</p>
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
          <h1 className="text-xl lg:text-3xl text-greenDK mb-3">{propertyData?.webpage_title}</h1>
          <p>DK{propertyData?.reference}</p>
          <Separator className="my-5" />
          <h3 className="text-xl text-greenDK">Description de l'appartement</h3>
          <p className="text-sm lg:text-base mt-5">
            {propertyData?.webpage_description ? propertyData?.webpage_description : "Description à venir"}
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
                        <p className="font-semibold">{propertyData?.general_features?.parking ? "Oui" : "Non"}</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Colocation acceptée</p>
                        <p className="font-semibold">{propertyData?.general_features?.roommate_accepted ? "Oui" : "Non"}</p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                        <p>Box / garage</p>
                        <p className="font-semibold">{propertyData?.general_features?.garage ? "Oui" : "Non"}</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Étage</p>
                        <p className="font-semibold">{propertyData?.general_features?.floor}</p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                        <p>Cave</p>
                        <p className="font-semibold">{propertyData?.general_features?.cellar ? "Oui" : "Non"}</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Gardiennage</p>
                        <p className="font-semibold">{propertyData?.general_features?.security ? "Oui" : "Non"}</p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                        <p>Honoraires de location</p>
                        <p className="font-semibold">{propertyData?.general_features?.rental_fees} €</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Ascenseur</p>
                        <p className="font-semibold">{propertyData?.general_features?.elevator ? "Oui" : "Non"}</p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                        <p>Durée du bail</p>
                        <p className="font-semibold">{propertyData?.general_features?.lease_term} mois</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Dépôt de garantie</p>
                        <p className="font-semibold">{propertyData?.general_features?.security_deposit} €</p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full sm:border-r">
                        <p>Accessible PMR</p>
                        <p className="font-semibold">{propertyData?.general_features?.PMR_accessible ? "Oui" : "Non"}</p>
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
                        <p className="font-semibold">{propertyData?.charges}€ / mois</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Type de charges</p>
                        <p className="font-semibold">{propertyData?.charges_details?.charges_types}</p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="">
                      <TableCell className="font-medium w-full border-b space-y-3">
                        <p>Inclus dans les charges</p>
                        <div className="flex items-center flex-wrap gap-3 text-greenDK font-semibold">
                          {includedChargesDetails.map(([key, value]) => (
                            <p>{chargesDetailsKeyMapping[key]}</p>
                          ))}
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="">
                      <TableCell className="font-medium w-full border-b space-y-3">
                        <p>Non inclus dans les charges</p>
                        <div className="flex items-center flex-wrap gap-3 text-grayDK">
                          {nonIncludedChargesDetails.map(([key, value]) => (
                            <p>{chargesDetailsKeyMapping[key]}</p>
                          ))}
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
                          {includedEquipement.map(([key, value]) => (
                            <p className="font-semibold text-greenDK">{equipementKeyMapping[key]}</p>
                          ))}
                          {nonIncludedEquipement.map(([key, value]) => (
                            <p className="font-semibold text-grayDK line-through">{equipementKeyMapping[key]}</p>
                          ))}
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="">
                      <TableCell className="font-medium w-full border-b space-y-3">
                        <p>Couchage</p>
                        <div className="flex items-center flex-wrap gap-3">
                          {includedBedding.map(([key, value]) => (
                            <p className="font-semibold text-greenDK">{bedding[key]}</p>
                          ))}
                          {nonIncludedBedding.map(([key, value]) => (
                            <p className="font-semibold text-grayDK line-through">{bedding[key]}</p>
                          ))}
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="">
                      <TableCell className="font-medium w-full border-b space-y-3">
                        <p>Cuisine</p>
                        <div className="flex items-center flex-wrap gap-3">
                          {includedKitchen.map(([key, value]) => (
                            <p className="font-semibold text-greenDK">{kitchen[key]}</p>
                          ))}
                          {nonIncludedKitchen.map(([key, value]) => (
                            <p className="font-semibold text-grayDK line-through">{kitchen[key]}</p>
                          ))}
                        </div>
                      </TableCell>
                    </TableRow>
                    <TableRow className="">
                      <TableCell className="font-medium w-full border-b space-y-3">
                        <p>Ameublement</p>
                        <div className="flex items-center flex-wrap gap-3">
                          {includedFurnishings.map(([key, value]) => (
                            <p className="font-semibold text-greenDK">{furnishings[key]}</p>
                          ))}
                          {nonIncludedFurnishings.map(([key, value]) => (
                            <p className="font-semibold text-grayDK line-through">{furnishings[key]}</p>
                          ))}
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
                        <p className="font-semibold">{propertyData?.energy_expenses?.heating_system}</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Type de chauffage</p>
                        <p className="font-semibold">{propertyData?.energy_expenses?.type_of_heating}</p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="">
                      <TableCell className="font-medium w-full sm:border-b space-y-3 flex flex-col sm:flex-row justify-between">
                        <p>Diagnostic performance énergétique</p>

                        <div className="w-full sm:w-1/2">
                          <div className="flex items-center gap-1 text-white">
                            <div
                              className={classNames(
                                "w-[15%] bg-[#319834]",
                                energyPerformanceDiagnosticsLetter === "A" ? "p-1 text-center" : "h-2"
                              )}
                            >
                              {energyPerformanceDiagnosticsLetter === "A" ? "A" : ""}
                            </div>
                            <div
                              className={classNames(
                                "w-[15%] bg-[#33cc31]",
                                energyPerformanceDiagnosticsLetter === "B" ? "p-1 text-center" : "h-2"
                              )}
                            >
                              {energyPerformanceDiagnosticsLetter === "B" ? "B" : ""}
                            </div>
                            <div
                              className={classNames(
                                "w-[15%] bg-[#9FE855]",
                                energyPerformanceDiagnosticsLetter === "C" ? "p-1 text-center" : "h-2"
                              )}
                            >
                              {energyPerformanceDiagnosticsLetter === "C" ? "C" : ""}
                            </div>
                            <div
                              className={classNames(
                                "w-[15%] bg-[#F7E600]",
                                energyPerformanceDiagnosticsLetter === "D" ? "p-1 text-center" : "h-2"
                              )}
                            >
                              {energyPerformanceDiagnosticsLetter === "D" ? "D" : ""}
                            </div>
                            <div
                              className={classNames(
                                "w-[15%] bg-[#fbcc05]",
                                energyPerformanceDiagnosticsLetter === "E" ? "p-1 text-center" : "h-2"
                              )}
                            >
                              {energyPerformanceDiagnosticsLetter === "E" ? "E" : ""}
                            </div>
                            <div
                              className={classNames(
                                "w-[15%] bg-[#fc9935]",
                                energyPerformanceDiagnosticsLetter === "F" ? "p-1 text-center" : "h-2"
                              )}
                            >
                              {energyPerformanceDiagnosticsLetter === "F" ? "F" : ""}
                            </div>
                            <div
                              className={classNames(
                                "w-[15%] bg-[#fc0205]",
                                energyPerformanceDiagnosticsLetter === "G" ? "p-1 text-center" : "h-2"
                              )}
                            >
                              {energyPerformanceDiagnosticsLetter === "G" ? "G" : ""}
                            </div>
                          </div>
                          <div className="flex items-center justify-around border rounded-md p-3 mt-3">
                            <div className="flex flex-col gap-1 items-center justify-center">
                              <p>CONSOMMATION</p>
                              {displayConsumption()}
                              <p>kWh/m2.an</p>
                            </div>
                            <div className="w-[1px] h-[40px] bg-grayDK" />
                            <div className="flex flex-col gap-1 items-center justify-center">
                              <p>EMISSION</p>
                              {displayEmission()}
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
                        <p className="font-semibold">{propertyData?.measures?.double_glazing ? "Oui" : "Non"}</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Intensité sonore fenêtres ouvertes</p>
                        <p className="font-semibold">{propertyData?.measures?.sound_intensity_with_windows_open} dB</p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full sm:border-r">
                        <p>Intensité sonore fenêtres fermées</p>
                        <p className="font-semibold">{propertyData?.measures?.sound_intensity_with_windows_closed} dB</p>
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
                        <p className="font-semibold">{propertyData?.measures?.main_orientation}</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Nombre de fenêtres</p>

                        <p className="font-semibold">{propertyData?.measures?.num_of_windows}</p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full sm:border-r">
                        <p>Appartement traversant</p>
                        <p className="font-semibold">{propertyData?.measures?.openplan_apartment ? "Oui" : "Non"}</p>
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
                        <p className="font-semibold">{propertyData?.measures?.opposite_side_nature}</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Hauteur sous plafond</p>
                        <p className="font-semibold">{propertyData?.measures?.ceiling_height} cm</p>
                      </TableCell>
                    </TableRow>
                    <TableRow className="flex flex-col sm:flex-row items-center justify-between">
                      <TableCell className="font-medium flex items-center justify-between w-full border-b sm:border-b-0 sm:border-r">
                        <p>Distance au vis-à-vis</p>
                        <p className="font-semibold">{propertyData?.measures?.distance_from_opposite_side} m</p>
                      </TableCell>
                      <TableCell className="font-medium flex items-center justify-between w-full">
                        <p>Étage</p>
                        <p className="font-semibold">{propertyData?.general_features?.floor}</p>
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
                        <p className="font-semibold">{propertyData?.measures?.humidity_level} %</p>
                      </TableCell>
                      <TableCell className="hidden font-medium sm:flex items-center justify-between w-full"></TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          {/* <h3 className="text-xl text-greenDK mt-5">Localisation</h3>
          <Separator className="my-5" />
          <h3 className="text-xl text-greenDK">Nos autres logements à proximité de Montrouge - Rue D'arcueil</h3> */}
        </div>
        <div className="hidden lg:block sticky top-0 min-w-[350px]">
          <Card className="p-5 shadow-shadowDK">
            {displayApplicationButton()}

            <Separator className="my-5" />
            <div className="space-y-3">
              <div className="flex gap-2">
                <HomeIcon className="h-5 w-5 text-greenDK" />
                <p className="">
                  {propertyData?.number_of_rooms === "1" ? "Studio" : "T" + propertyData?.number_of_rooms} ●{" "}
                  {propertyData?.furnished === PropertyStates.FURNISHED ? "Meublé" : "Non meublé"}
                </p>
              </div>
              <div className="flex gap-2">
                <MapPinIcon className="h-5 w-5 text-greenDK" />
                <p className="text-greenDK">{propertyData?.address}</p>
              </div>
              <div className="flex gap-2">
                <CurrencyEuroIcon className="h-5 w-5 text-greenDK" />
                <div>
                  <p className="text-greenDK">{propertyData?.rent}€/mois</p>
                  <p className="text-grayDK">Dont {propertyData?.charges}€ de charges</p>
                </div>
              </div>
              <div className="flex gap-2">
                <ArrowsPointingOutIcon className="h-5 w-5 text-greenDK" />
                <p className="">{property.surface}m2</p>
              </div>
              <div className="flex gap-2">
                <CalendarIcon className="h-5 w-5 text-greenDK" />
                <p>Disponibilité : {propertyData?.availability}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="bg-white border-t w-full h-20 fixed bottom-0 lg:hidden p-5 flex items-center justify-between">
        <button className="border border-greenDK py-3 px-5 text-greenDK rounded-full" onClick={() => {}}>
          Visite virtuelle
        </button>
        <button className="bg-greenDK py-3 px-5 text-white rounded-full" onClick={() => setShowApplicationModal(true)}>
          Candidater
        </button>
      </div>
      <Footer />
      <ApplicationModal
        showApplicationModal={showApplicationModal}
        setShowApplicationModal={() => setShowApplicationModal(!showApplicationModal)}
        address={propertyData.address}
        rentalStartDate={applicationData?.rental_start_date}
        onChangeRentalStartDate={(date) => setApplicationData({ ...applicationData, rental_start_date: date })}
        apply={handleApplicationCreation}
      />
      <AuthModal openModal={showAuthModal} setOpenModal={setShowAuthModal} noRedirection />
    </div>
  );
}

export function ApplicationModal({
  showApplicationModal,
  setShowApplicationModal,
  address,
  rentalStartDate,
  onChangeRentalStartDate,
  apply,
}) {
  return (
    <Modal
      showModal={showApplicationModal}
      setShowModal={setShowApplicationModal}
      backdropClassnames=""
      className="w-full sm:w-2/3 xl:w-1/3 flex flex-col gap-8 p-4 bg-white h-[calc(100%-100px)] md:h-fit overflow-y-scroll"
    >
      <div className="w-full h-full">
        <div className="flex justify-end px-5">
          <XMarkIcon
            onClick={setShowApplicationModal}
            className="cursor-pointer h-6 w-6 shrink-0 text-gray-400 group-hover:text-secondary"
            aria-hidden="true"
          />
        </div>
        <div className="text-center pb-10 sm:pb-5 space-y-10 px-5">
          <p className="text-greenDK text-2xl">Envoyer ma fiche</p>
          <p className="">
            Nous vous fournirons une réponse d'ici 24h. Si la réponse est positive, les prochaines étapes seront les suivantes :
          </p>

          <div>
            <ol style={{ listStyleType: "decimal", paddingLeft: "10px" }}>
              <li>
                Vous nous transmettrez les <strong>pièces justificatives de votre dossier</strong> sur la plateforme.
              </li>
              <li>
                Nous vous enverrons un <strong>contrat de location</strong> pour signature électronique.
              </li>
              <li>
                Une fois votre dossier validé par le propriétaire, un agent prendra rendez-vous avec vous pour réaliser l'
                <strong>état des lieux d'entrée</strong> dans le logement.
              </li>
            </ol>
          </div>

          <p className="text-orangeDK font-semibold">
            La location de cet appartement se fait 100% en ligne. Aucune visite en physique ne sera organisée dans ce bien. Les
            logements présentés sur la plateforme ont été vérifiés par nos soins.
          </p>

          <div className="w-full space-y-2">
            <label className="font-semibold">Date souhaitée d'emménagement</label>
            <input
              type="date"
              name="rental_start_date"
              value={rentalStartDate ? formatDateFromDbToInput(rentalStartDate) : ""}
              onChange={(e) => onChangeRentalStartDate(e.target.value)}
              className="rounded-full w-full border border-grayDK"
            />
          </div>

          <div>
            {!rentalStartDate ? <p className="text-greenDK">Veuillez indiquer une date souhaitée d'emménagement</p> : null}
            <button
              className="bg-greenDK py-3 text-white rounded-full w-full disabled:bg-greenDK/50 disabled:cursor-not-allowed"
              onClick={apply}
              disabled={!rentalStartDate}
              aria-disabled={!rentalStartDate}
            >
              Postuler pour le {address}
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
