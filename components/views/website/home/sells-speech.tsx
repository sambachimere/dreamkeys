import Image from 'next/image';
import { classNames } from '@/lib/classNames';
import { StyledLink } from '@/components/ui/custom/styled-link';
import MagnifyingGlass from '@/public/icons/magnifying-glass.png';
import Arrow from '@/public/icons/arrow.png';
import Clock from '@/public/icons/clock.webp';
import Suitcase from '@/public/icons/suitcase.webp';
import Character from '@/public/images/character.webp';

export type SellsSpeechProps = {};
export function SellsSpeech({}: SellsSpeechProps) {
  return (
    <div className="space-y-5 px-5 py-10 md:space-y-10 md:py-20">
      <div className="pb-5 md:pb-10">
        <div className="space-y-2 text-2xl md:text-4xl lg:text-5xl">
          <h2 className="text-center font-semibold text-pinkDK">
            Plus facile. Plus rapide.
          </h2>
          <h2 className="text-center font-semibold text-blackDK">
            Et moins cher.
          </h2>
        </div>
      </div>

      <div className="flex justify-center">
        <div className="grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <BenefitCard
            logo={Suitcase}
            title="Evitez la paperasse "
            description="Fini les dossiers imprimés en plusieurs exemplaires. Renseignez vos documents une bonne fois pour toutes. Et on s’occupe du reste."
          />
          <BenefitCard
            logo={Arrow}
            title="Louez en un clic"
            description="Votre logement  loué comme un hotel. Plus besoin de déplacements et de visites inutiles, finies les galères !"
          />
          <BenefitCard
            logo={Clock}
            title="Qualitée assurée"
            description="Chaque logement Dreamkeys est minutieusement contrôlé par nos agents pour s'assurer qu'il correspond parfaitement aux visuels présentées."
          />
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl md:pt-52">
        <figure className="relative w-full overflow-hidden rounded-lg shadow-lg">
          <Image
            alt="Background image"
            className="absolute inset-0 h-full w-full object-cover object-center"
            height="400"
            src="/images/shape.png"
            style={{
              aspectRatio: '600/400',
              objectFit: 'cover',
            }}
            width="600"
          />
          {/* <div className="absolute inset-0 bg-gradient-to-r from-[#EBE6E3]/95 via-[#EBE6E3]/95 to-[#EBE6E3]/95" /> */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F7F7F7]/[0.97] via-[#F7F7F7]/[0.97] to-[#F7F7F7]/[0.97]" />
          <figcaption className="relative flex h-full w-full flex-col items-center justify-center space-y-5 p-10 md:items-start md:space-y-10">
            <h2 className="text-center text-2xl font-semibold text-blackDK md:text-4xl">
              Vous êtes propriétaire ?
            </h2>
            <p className="text-center text-xl font-medium text-blackDK md:text-start md:text-2xl">
              Nous vous trouvons un locataire en <br /> moins de 15 jours.
            </p>
            <StyledLink
              href="/gestion-locative"
              className={classNames(
                'flex items-center gap-4 whitespace-nowrap rounded-[10px] bg-pinkDK px-6 py-3 text-center font-medium text-white hover:bg-pinkDK hover:text-white sm:text-lg',
              )}
              name="Je découvre l'offre propriétaire"
            >
              <Image
                src={MagnifyingGlass}
                alt="Magnifying glass icon"
                className="h-5 w-5"
              />
            </StyledLink>
          </figcaption>
        </figure>
        <div className="absolute bottom-0 right-0 z-30 hidden w-64 md:block">
          <Image alt="Character" className="" src={Character} />
        </div>
      </div>
    </div>
  );
}

function BenefitCard({ logo, title, description }) {
  return (
    <div className="flex flex-col items-center space-y-4 rounded-xl p-6 shadow-xl">
      <Image src={logo} alt="Suitcase icon" className="w-10" />
      <h3 className="text-lg font-semibold text-blackDK md:text-xl">{title}</h3>
      <p className="text-center text-sm font-extralight md:text-lg">
        {description}
      </p>
    </div>
  );
}
