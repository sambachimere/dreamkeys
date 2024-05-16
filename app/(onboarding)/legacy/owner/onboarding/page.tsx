import Image from 'next/image';

import BedIcon from '@/public/images/bed.webp';
import ManWithLaptopIcon from '@/public/images/man-with-laptop.webp';
import KeysIcon from '@/public/images/keys.webp';

export default function Page() {
  return (
    <div className="text-blackDK mx-auto flex max-w-[1500px] flex-col items-center justify-center gap-5 px-5 py-5 pb-32 sm:gap-10 sm:py-10 sm:pb-0 lg:min-h-[calc(100vh-5rem)] lg:flex-row lg:gap-20 2xl:px-0">
      <div className="space-y-4">
        <div className="space-y-4 font-semibold">
          <h1 className="text-4xl lg:text-5xl">
            Commencer sur <br />
            Dreamkeys, c'est facile
          </h1>
        </div>
      </div>
      {/* <Image src={OpenHouse} alt="Home illustration - Onboarding owner - step 1" className="" /> */}
      <div className="max-w-3xl">
        <ol className="">
          <ListItem
            num={1}
            title="Parlez-nous de votre logement"
            text="Donnez-nous quelques informations de base, par exemple indiquez-nous où il se trouve et combien de personnes il peut accueillir."
            liClassnames="h-40 md:h-56"
            // icon={BedIcon}
            icon={{
              image: BedIcon,
              width: 'w-[120px]',
              smallWidth: 'w-[50px]',
            }}
          />
          <ListItem
            num={2}
            title="Fixez votre prix et vos règles"
            text={`Fixez votre propre prix par mois et quelques infos. Nous allons vous aider.`}
            liClassnames="h-44 md:h-56"
            // icon={ManWithLaptopIcon}
            icon={{
              image: ManWithLaptopIcon,
              width: 'w-[100px]',
              smallWidth: 'w-[40px]',
            }}
          />
          <ListItem
            num={3}
            title="Terminez et publiez"
            text="Un agent prendra contact avec vous pour faire un état des lieux, prendre des photos et vidéos de votre logement. Et vous serez prêts à accueillir vos nouveaux locataires."
            liClassnames="sm:h-fit"
            // icon={KeysIcon}
            icon={{
              image: KeysIcon,
              width: 'w-[100px]',
              smallWidth: 'w-[40px]',
            }}
            last
          />
        </ol>
      </div>
    </div>
  );
}

type ListItemProps = {
  num: number;
  title: string;
  text: string;
  liClassnames?: string;
  icon: any;
  last?: boolean;
};

function ListItem({
  num,
  title,
  text,
  liClassnames,
  icon,
  last = false,
}: ListItemProps) {
  return (
    <li className={`flex ${liClassnames}`}>
      <div className="flex flex-col items-center">
        <div className="flex-shrink-0">
          <div
            className={`border-blackDK text-blackDK flex h-10 w-10 items-center justify-center rounded-full border-2 bg-white font-semibold sm:h-12 sm:w-12 sm:text-2xl`}
          >
            {num}
          </div>
        </div>
        {!last && <div className="h-full w-[2px] bg-[#A8A8A8]" />}
      </div>
      <div className={`ml-5 sm:ml-7 ${!last && ''}`}>
        <div className="flex items-center gap-10">
          <div>
            <Image
              src={icon.image}
              alt="Onboarding owner - bed icon"
              className={`md:hidden ${icon.smallWidth}`}
            />
            <h3
              className="text-blackDK text-lg font-semibold sm:text-2xl"
              dangerouslySetInnerHTML={{ __html: title }}
            />
            <div
              className="sm:text-md text-blackDK mt-1 max-w-lg text-justify text-sm font-extralight md:text-lg"
              dangerouslySetInnerHTML={{ __html: text }}
            />
          </div>
          <Image
            src={icon.image}
            alt="Onboarding owner - bed icon"
            className={`hidden md:block ${icon.width}`}
          />
        </div>
      </div>
    </li>
  );
}
