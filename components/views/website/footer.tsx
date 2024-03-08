import Link from 'next/link';
import Image from 'next/image';

import { AvatarImage, AvatarFallback, Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

import LogoNoBG from '@/public/logos/logo-no-bg.png';
import TrustpilotStars from '@/public/logos/trustpilot-stars.svg';
import Google from '@/public/logos/google.png';

const navigation = {
  dreamkeys: [
    { name: 'À propos', href: '/a-propos' },
    { name: 'Presse', href: '/presse' },
    { name: 'Nous contacter', href: '/contact' },
    {
      name: 'Politique de confidentialité',
      href: '/politique-de-confidentialite',
    },
    { name: 'Rejoindre l’équipe', href: '/recrutement' },
  ],
  tenant: [
    { name: 'Louer avec dreamkeys', href: '/location' },
    { name: 'Sécurité', href: '/securite' },
    { name: 'Comment ça marche', href: '/comment-ca-marche' },
    { name: 'Résilier un contrat', href: '/resiliation' },
    { name: 'F.A.Q.', href: '/faq' },
  ],
  owner: [
    { name: 'Gestion locative', href: '/gestion-locative' },
    {
      name: 'Calcul de rentabilité locative',
      href: '/calcul-rentabilite-locative',
    },
    {
      name: 'Résiliation mandat gestion ',
      href: '/resiliation-mandat-gestion',
    },
    { name: 'Assurance loyer impayé', href: '/assurance-loyers-impayes' },
    { name: 'Tarifs', href: '/tarifs' },
  ],
  cities: [
    { name: 'Paris', href: '/gestion-locative-paris' },
    { name: 'Lyon', href: '/gestion-locative-lyon' },
    { name: 'Marseille', href: '/gestion-locative-marseille' },
    { name: 'Toulouse', href: '/gestion-locative-toulouse' },
    { name: 'Toutes les villes', href: '/gestion-locative' },
  ],
  social: [
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/people/DreamKeys/61554026492773/',
      icon: (props) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path
            fillRule="evenodd"
            d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/dreamkeys.immo/?fbclid=IwAR1EWYfydUiSXHFeIcHMi2aD3iOCQTkJf3keaNxXY4YmFZS5hNf1Yet4Y7A',
      icon: (props) => (
        <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
          <path
            fillRule="evenodd"
            d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
            clipRule="evenodd"
          />
        </svg>
      ),
    },
    // {
    //   name: "X",
    //   href: "#",
    //   icon: (props) => (
    //     <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
    //       <path d="M13.6823 10.6218L20.2391 3H18.6854L12.9921 9.61788L8.44486 3H3.2002L10.0765 13.0074L3.2002 21H4.75404L10.7663 14.0113L15.5685 21H20.8131L13.6819 10.6218H13.6823ZM11.5541 13.0956L10.8574 12.0991L5.31391 4.16971H7.70053L12.1742 10.5689L12.8709 11.5655L18.6861 19.8835H16.2995L11.5541 13.096V13.0956Z" />
    //     </svg>
    //   ),
    // },
    // {
    //   name: "GitHub",
    //   href: "#",
    //   icon: (props) => (
    //     <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
    //       <path
    //         fillRule="evenodd"
    //         d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    //         clipRule="evenodd"
    //       />
    //     </svg>
    //   ),
    // },
    // {
    //   name: "YouTube",
    //   href: "#",
    //   icon: (props) => (
    //     <svg fill="currentColor" viewBox="0 0 24 24" {...props}>
    //       <path
    //         fillRule="evenodd"
    //         d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z"
    //         clipRule="evenodd"
    //       />
    //     </svg>
    //   ),
    // },
  ],
};

export function Footer() {
  return (
    <footer
      className="mx-auto max-w-7xl border-t px-5 pb-10"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>

      <div className="mt-10 space-y-8 lg:hidden">
        <Link href="/" className="flex h-8 shrink-0 items-center">
          <Image src={LogoNoBG} alt="Logo DreamKeys" className="w-52" />
        </Link>

        {/* <p className="text-md leading-6 text-gray-600">
              Making the world a better place through constructing elegant hierarchies.
            </p> */}
        <div className="flex space-x-6">
          {navigation.social.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              className="text-gray-400 hover:text-gray-500"
            >
              <span className="sr-only">{item.name}</span>
              <item.icon className="h-6 w-6" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 justify-between gap-4 lg:mt-16 lg:flex">
        <div className="hidden space-y-8 lg:block">
          <Link href="/" className="flex h-8 shrink-0 items-center">
            <Image src={LogoNoBG} alt="Logo DreamKeys" className="w-52" />
          </Link>

          {/* <p className="text-md leading-6 text-gray-600">
              Making the world a better place through constructing elegant hierarchies.
            </p> */}
          <div className="flex space-x-6">
            {navigation.social.map((item) => (
              <a
                key={item.name}
                href={item.href}
                target="_blank"
                className="text-gray-400 hover:text-gray-500"
              >
                <span className="sr-only">{item.name}</span>
                <item.icon className="h-6 w-6" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 lg:mt-0">
          <h3 className="text-md font-semibold leading-6 text-gray-900">
            DreamKeys
          </h3>
          <ul role="list" className="mt-6 space-y-2 sm:space-y-4">
            {navigation.dreamkeys.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="sm:text-md text-sm leading-6 text-gray-600 hover:text-gray-900"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10 lg:mt-0">
          <h3 className="text-md font-semibold leading-6 text-gray-900">
            Locataire
          </h3>
          <ul role="list" className="mt-6 space-y-2 sm:space-y-4">
            {navigation.tenant.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="sm:text-md text-sm leading-6 text-gray-600 hover:text-gray-900"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10 lg:mt-0">
          <h3 className="text-md font-semibold leading-6 text-gray-900">
            Propriétaire
          </h3>
          <ul role="list" className="mt-6 space-y-2 sm:space-y-4">
            {' '}
            {navigation.owner.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="sm:text-md text-sm leading-6 text-gray-600 hover:text-gray-900"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10 lg:mt-0">
          <h3 className="text-md font-semibold leading-6 text-gray-900">
            Villes
          </h3>
          <ul role="list" className="mt-6 space-y-2 sm:space-y-4">
            {' '}
            {navigation.cities.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  className="sm:text-md text-sm leading-6 text-gray-600 hover:text-gray-900"
                >
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
        <div>
          <div className="space-y-4">
            <div className="bg-blackDK flex items-center justify-between gap-14 rounded-2xl p-6 md:w-80">
              <h3 className="text-lg font-semibold text-white sm:text-xl">
                TrustPilot
              </h3>
              <div className="flex flex-col items-center">
                <p className="text-md mb-1 text-white sm:text-lg">983 avis</p>
                <div>
                  <Image
                    src={TrustpilotStars}
                    alt="Trustpilot star"
                    className="w-28 sm:w-32"
                  />
                </div>
              </div>
            </div>
            <div className="bg-blackDK flex items-center justify-between gap-14 rounded-2xl p-6 md:w-80 ">
              <Image src={Google} alt="Google logo" className="w-24" />
              <div className="flex flex-col items-center">
                <p className="text-md mb-1 text-white sm:text-lg">1900 avis</p>

                <Stars />
              </div>
            </div>
          </div>
        </div>
        <div className="flex max-w-lg flex-col items-center justify-between space-y-4">
          <div className="flex items-center justify-between space-x-4">
            <Avatar className="h-20 w-20">
              <AvatarImage
                alt="Stéphanie"
                src="/images/stephanie.webp"
                className="object-cover"
              />
              <AvatarFallback>S</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-md text-blackDK font-semibold sm:text-lg">
                Stéphanie est là pour vous aider
              </h2>
              <p className="text-base">
                Nous vous mettons en contact avec Stéphanie qui répondra à
                toutes vos questions
              </p>
            </div>
          </div>
          <Button className="text-md bg-pinkDK hover:bg-pinkDK h-14 w-full rounded-full px-6 font-semibold text-white md:text-lg">
            Envoyer un message à Stéphanie
          </Button>
        </div>
      </div>

      <div className="mt-10 border-t border-gray-900/10 pt-8 sm:mt-20 lg:mt-24">
        {/* <p className="text-xs leading-5 text-gray-500">&copy; 2024 DreamKeys, Inc. All rights reserved.</p> */}
        <p className="text-xs leading-5 text-gray-500 md:order-1 md:w-1/2 lg:mt-0">
          &copy; DreamKeys, professionnel de l'immobilier titulaire de la carte
          professionnelle n°xxxxxxx portant les mentions 'Transaction sur
          Immeubles et fonds de commerce' et 'Gestion Immobilière' délivrée par
          la CCI de Paris Île-de-France.
        </p>
      </div>
    </footer>
  );
}

export function Stars() {
  return (
    <div className="flex items-center gap-1">
      <StarIcon className="h-5 w-5 fill-[#F2BA6C]" />
      <StarIcon className="h-5 w-5 fill-[#F2BA6C]" />
      <StarIcon className="h-5 w-5 fill-[#F2BA6C]" />
      <StarIcon className="h-5 w-5 fill-[#F2BA6C]" />
      <StarHalfIcon className="h-5 w-5" />
    </div>
  );
}

function StarHalfIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      height="100%"
      viewBox="0 0 32 32"
    >
      <defs>
        <linearGradient id="grad">
          <stop offset="50%" stopColor="#F2BA6C" />
          <stop offset="50%" stopColor="grey" />
        </linearGradient>
      </defs>
      <path
        fill="url(#grad)"
        d="M20.388,10.918L32,12.118l-8.735,7.749L25.914,31.4l-9.893-6.088L6.127,31.4l2.695-11.533L0,12.118
l11.547-1.2L16.026,0.6L20.388,10.918z"
      />
    </svg>
  );
}

function StarIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      height="100%"
      viewBox="0 0 32 32"
    >
      <path
        fill="#F2BA6C"
        d="M20.388,10.918L32,12.118l-8.735,7.749L25.914,31.4l-9.893-6.088L6.127,31.4l2.695-11.533L0,12.118
      l11.547-1.2L16.026,0.6L20.388,10.918z"
      />
    </svg>
  );
}
