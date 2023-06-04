import { useState } from "react";
import type { NextPage } from "next";
import Image from "next/image";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";

import { AuthGuard } from "@/layouts/AuthGuard";
import MBSLogo from "@/public/partners/mbs-logo.svg";
import HBSLogo from "@/public/partners/hbs-logo.jpeg";
import EngieLogo from "@/public/partners/engie-logo.png";
import FreeLogo from "@/public/partners/free-logo.svg";
import IlekLogo from "@/public/partners/ilek-logo.png";
import LukoLogo from "@/public/partners/luko-logo.png";
import NextoriesLogo from "@/public/partners/nextories-logo.png";
import MonPetitPlacementLogo from "@/public/partners/mon-petit-placement-logo.svg";
import ClimbLogo from "@/public/partners/climb-logo.png";
import PapernestLogo from "@/public/partners/papernest-logo.png";

const partnersInfos = [
  {
    id: "partnerMBS",
    logo: MBSLogo,
    secteur: "Plomberie et travaux tout corps d'état",
    description: {
      __html:
        "Une entreprise dynamique, familiale et expérimentée, à votre écoute. Spécialisée dans la recherche de fuite, le dégorgement, la plomberie, la couverture et les travaux tout corps d'état. Faire appel à MBS Services & Travaux c’est avant tout choisir la qualité, l’excellence et la tranquillité. Chaque situation est traitée de la meilleure des manières.",
    },
    knowMore: false,
    button: {
      title: "Découvrir MBS",
      url: "https://www.mbs-services.fr/",
    },
  },
  {
    id: "partnerHBS",
    logo: HBSLogo,
    secteur: "Couverture",
    description: {
      __html:
        "Une entreprise dynamique, familiale et expérimentée, à votre écoute. Spécialisée dans la recherche de fuite, le dégorgement, la plomberie, la couverture et les travaux tout corps d'état. Faire appel à MBS Services & Travaux c’est avant tout choisir la qualité, l’excellence et la tranquillité. Chaque situation est traitée de la meilleure des manières.",
    },
    knowMore: false,
    button: {
      title: "Découvrir HBS",
      url: "https://www.mbs-services.fr/",
    },
  },
  {
    id: "partnerEngie",
    logo: EngieLogo,
    secteur: "Fournisseur de gaz",
    description: {
      __html:
        "Le premier fournisseur de gaz naturel en France. Engie vous permet de souscrire à votre contrat gaz en 5 minutes, sans engagement et sans frais d’annulation.",
    },
    knowMore: false,
    button: {
      title: "Découvrir Engie",
      url: "https://particuliers.engie.fr/fournisseur-energie.html?utm_medium=affiliation_comparateur&utm_source=affilies_kw_tranquilit%C3%A9_idsite464709_nomsiteFlatlooker%20FR&utm_campaign=offreenergie&utm_content=lientexte&kwkuniv=P511AD1571745100-ccp511ad157174521d1&kw_sub_id=ccp511ad157174521d1",
    },
  },
  {
    id: "partnerFree",
    logo: FreeLogo,
    secteur: "Box internet",
    description: {
      __html:
        "<div><p style='margin-bottom: 10px'>Choisissez Free pour la box internet de votre futur logement. Vous pouvez bénéficier de réductions sur vos freebox et vos forfaits mobiles.</p><p>Free c'est le <strong>N°1 du débit fibre</strong> depuis 2 ans.</p></div>",
    },
    knowMore: true,
    knowMoreIsOpen: false,
    knowMoreText: {
      __html:
        "<div><p style='margin-bottom: 10px'>Pourquoi passer par Free pour sa box internet :</p><ul style='display: block; list-style-type: disc; margin-bottom: 5px; padding-left: 40px'><li><p>93% de leurs abonnés recommandent Free</p></li><li><p>Un service abonnés disponible tous les jours de 7h à minuit</p></li><li><p>+ de 180 boutiques en France</p></li><li><p>Le débit fibre Free classé n°1</p></li><li><p>Des prix avantageux pour toute la famille</p></li></ul></div>",
    },
    button: {
      title: "Choisissez votre Freebox",
      url: "https://www.free.fr/freebox/?pk_campaign=comparateurs-filrouge-&pk_source=puremium&pk_medium=affiliation&pk_content=home&s=1524&t=1025157f5b3daa73204477543c677",
    },
  },
  {
    id: "partnerIlek",
    logo: IlekLogo,
    secteur: "Fournisseur d'électricité et gaz",
    description: {
      __html:
        "Emménagez en toute sérénité grâce à notre partenaire énergie ilek. Le fournisseur de gaz et électricité ilek promet une énergie verte aux mêmes tarifs qu'EDF. ⚡️",
    },
    knowMore: true,
    knowMoreIsOpen: false,
    knowMoreText: {
      __html:
        "<div><p style='margin-bottom: 10px'>ilek est un fournisseur d’énergie renouvelable et locale qui s’engage à rendre l’énergie plus verte en France. En proposant de l’électricité et du gaz uniquement produit en circuit court, chaque française et français peut ainsi soutenir le développement de cette filière et participer à la transition énergétique. Avec ilek, on connait l’origine de son énergie et on sait que sa facture contribue à cette transformation pour la planète.</p><p>Et en bonus : le service client aussi, est français et engagé !</p></div>",
    },
    button: {
      title: "20€ offerts chez ilek",
      url: "https://www.ilek.fr/particuliers/tunnel/flatlooker?kind=electricity",
    },
  },
  {
    id: "partnerLuko",
    logo: LukoLogo,
    secteur: "Assurance habitation",
    description: {
      __html:
        "<div><p style='margin-bottom: 10px'>DreamKeys s'associe à Luko pour vous <b>offrir 1 mois sur votre assurance Habitation</b> 🏠</p><p style='margin-bottom: 10px'>Luko, c'est la néo-assurance habitation #1 en Europe : </p><ul style='display:block;list-style-type: disc;margin-bottom: 10px;padding-left: 40px;'><li><p>+350k assurés</p></li><li><p>Assuré(e) en 2mn, et 20% moins cher en moyenne que le marché </p></li><li><p>Remboursements 2x plus rapides en cas de sinistres</p></li></ul></div>",
    },
    knowMore: true,
    knowMoreIsOpen: false,
    knowMoreText: {
      __html:
        "Que vous veniez d'emménager ou que vous changiez d'assureur, vous pouvez bénéficier des services de Luko en quelques clics. Nous avons choisi Luko car nous partageons le même ADN : un service 100% digital, simple et transparent. Nous avons négocié votre premier mois d'assurance habitation offert si vous souscrivez via l'interface DreamKeys.",
    },
    button: {
      title: "1 mois offert chez Luko",
      url: "https://www.luko.eu/fr/onboard?utm_source=Partner&utm_medium=realestate&utm_campaign=Flatlooker&utm_content=pts#Address",
    },
  },
  {
    id: "partnerNextories",
    logo: NextoriesLogo,
    secteur: "Plateforme de déménageurs",
    description: {
      __html:
        "<div><p style='margin-bottom: 10px'>Nextories vous accompagne dans votre déménagement du début à la fin !</p><ul style='display: block; list-style-type: disc; margin-bottom: 5px; padding-left: 40px'><li><p><strong>100% Gratuit</strong> et <strong>sans engagement</strong></p></li><li><p><strong>Personnalisé :</strong> un interlocuteur dédié, vous accompagne tout au long de votre projet.</p></li><li><p><strong>Garanti zéro mauvaise surprise :</strong> une estimation rigoureuse et exhaustive, par visio-conférence.</p></li><li><p><strong>Premium :</strong> des déménageurs professionnels, sélectionnés et certifiés pour la qualité et le sérieux de leurs prestations, validés par nos avis clients.</p></li></ul></div>",
    },
    knowMore: true,
    knowMoreIsOpen: false,
    knowMoreText: {
      __html:
        "<div><p style='margin-bottom: 10px'>Nextories vous accompagne sur ces différentes étapes :</p><ul style='display: block; list-style-type: decimal; margin-bottom: 5px; padding-left: 40px'><li><p><strong>Evaluation du besoin :</strong>un expert est attribué à chaque utilisateur qui bénéficie d'un accompagnementpersonnalisé.</p></li><li><p><strong>La sélection des meilleures offres :</strong> après la mise en concurrence de notre réseau de déménageursprofessionnels, l’utilisateur accède à un comparatif des meilleures offres présélectionnées. projet.</p></li><li><p><strong>Le choix du prestataire :</strong> l’utilisateur choisi un déménageur en toute transparence sur la base despropositions transmises par Nextories.</p></li></ul></div>",
    },
    button: {
      title: "Déménagez avec Nextories",
      url: "https://www.nextories.com/",
    },
  },
  {
    id: "partnerMonPetitPlacement",
    logo: MonPetitPlacementLogo,
    secteur: "Plateforme d'investissement",
    description: {
      __html:
        "<div><p style='margin-bottom: 10px'>🚀 Donne un coup de booste à ton épargne avec Mon Petit Placement</p><p style='margin-bottom: 10px'>DreamKeys s'associe à Mon Petit Placement pour rendre <strong>l'investissement accessible à tous</strong>. Grâce à DreamKeys,vous pouvez bénéficiez de <strong>30% de réduction</strong> sur leurs commissions.</p><p style='margin-bottom: 10px'>C’est LA solution simple et efficace pour faire fructifier ton épargne et accéder aux meilleurs placements dès 300€ et enmoins de 10 minutes !</p><p style='margin-bottom: 10px'></div>",
    },
    knowMore: true,
    knowMoreIsOpen: false,
    knowMoreText: {
      __html:
        "<div><p style='margin-bottom: 10px'>Et tu n’es pas seul ! Leur équipe d’experts construit avec toi une stratégie d’investissement sur-mesure, à ton image et estdisponible 7j/7 pour t’aiguiller et répondre à toutes tes questions.</p><p style='margin-bottom: 10px'>Un placement gagnant-gagnant ! Avec leur commission à la performance, ils alignent leurs intérêts avec les tiens et serémunèrent uniquement si ton investissement performe.</p><p style='margin-bottom: 10px'>Le petit plus ? Tu peux aussi investir en accord avec tes valeurs, grâce à leurs portefeuilles thématiques : climat, égalité,solidarité, santé, technologie ou encore emploi, il y en a pour tous les goûts ! Code promotionnel : DreamKeys30</p></div>",
    },
    button: {
      title: "30% offers sur vos commissions",
      url: "https://www.monpetitplacement.fr/?utm_source=partenaire&utm_medium=site&utm_campaign=flatlooker&c=FLAACQ&cp=FLATLOOKER30&a=sea",
    },
  },
  {
    id: "partnerClimb",
    logo: ClimbLogo,
    secteur: "Réduction d’impôts",
    description: {
      __html:
        "<div><p style='margin-bottom: 10px'>Les experts Climb vous accompagnent et vous aident à réduire vos impôts. En moyenne, vous économiserez 4500€ / an. 800 000 utilisateurs leur ont déjà fait confiance et ont attribué la note de 4,9/5 à leur service.</p><p>Bénéficiez de l'accompagnement des experts Climb gratuitement dans l'aide à la déclaration de vos revenus (partage d'écran et une prise en main complète sur impots.gouv).</p></div>",
    },
    button: {
      title: "Découvrir Climb",
      url: "https://www.weareclimb.fr/partenaire/flatlooker",
    },
  },
  {
    id: "partnerPapernest",
    logo: PapernestLogo,
    secteur: "La conciergerie 2.0",
    description: {
      __html:
        "Papernest est une conciergerie administrative qui s’occupe gratuitement de tester votre éligibilité puis de trouver pour vous la meilleure offre de box internet pour votre nouveau logement. Ne perdez plus de temps pour trouver les meilleures offres, notre partenaire papernest s’en charge pour vous ! Il s’occupe de tout, de la souscription à la résiliation. C’est simple, rapide et 100% gratuit.",
    },
    button: {
      title: "Découvrir Papernest",
      url: "https://app.papernest.com/onboarding?anonymous&destination=box&account.partnership=Flatlooker&account.additional_data.logo_partner=flatlooker&pole=marketing&segment=box&medium=cta-primary&source=Web_partnerships&source2=flatlooker&housing_address=France&user.first_name=SAMBA&user.last_name=DIAW&user.email=sambachimerediaw@gmail.com&user.phone_number=33788336982",
    },
  },
];

const UserPartnersPage: NextPage = () => {
  const [partners, setPartners] = useState(partnersInfos);

  function handleOnKnowMoreClick(partnerId) {
    setPartners((prevState: any) => {
      const newState = prevState.map((partner) => {
        if (partner.id === partnerId) {
          return {
            ...partner,
            knowMoreIsOpen: !partner.knowMoreIsOpen,
          };
        }

        return partner;
      });

      return newState;
    });
  }

  return (
    <AuthGuard>
      <div className="m-5 space-y-10">
        <h1 className="text-5xl font-semibold">Nos partenaires</h1>
        <p>
          DreamKeys fait équipe avec des prestataires de confiance, pour vous assurer un séjour de qualité dans votre logement.
        </p>

        <div className="grid grid-cols-2 gap-10">
          {partners.map((partner) => (
            <div key={partner.id} className="shadow-shadowDK p-10 flex flex-col justify-between min-h-96 space-y-5">
              <div className="space-y-5">
                <Image src={partner.logo} alt="" className="w-32" />
                <p className="text-grayDK">{partner.secteur}</p>
                <p dangerouslySetInnerHTML={partner.description} />
                {partner.knowMore && (
                  <div className="space-y-5">
                    {partner.knowMoreIsOpen && (
                      <div>
                        <p dangerouslySetInnerHTML={partner.knowMoreText} />
                      </div>
                    )}
                    <button
                      onClick={() => handleOnKnowMoreClick(partner.id)}
                      className="flex items-center space-x-1 text-greenDK"
                    >
                      {partner.knowMoreIsOpen ? (
                        <ChevronUpIcon className="h-6 w-6" aria-hidden="true" />
                      ) : (
                        <ChevronDownIcon className="h-6 w-6" aria-hidden="true" />
                      )}
                      <p>En savoir plus</p>
                    </button>
                  </div>
                )}
              </div>
              <div className="pt-5">
                <a
                  href={partner.button.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-greenDK text-white rounded-full mt-5"
                >
                  {partner.button.title}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AuthGuard>
  );
};

export default UserPartnersPage;
