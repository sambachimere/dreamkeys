const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://dreamkeys.iteru.agency').replace(/\/$/, '');

export const siteConfig = {
  name: 'Agence DreamKeys : Location & Gestion locative',
  url: `${siteUrl}/`,
  ogImage: `${siteUrl}/logos/logo.png`,
  description:
    "DreamKeys est l'agence immobilière digitale spécialisée en location et gestion locative.",
  links: {
    facebook: 'https://www.facebook.com/people/DreamKeys/61554026492773/',
    instagram:
      'https://www.instagram.com/dreamkeys.immo/?fbclid=IwAR1EWYfydUiSXHFeIcHMi2aD3iOCQTkJf3keaNxXY4YmFZS5hNf1Yet4Y7A',
  },
};

export type SiteConfig = typeof siteConfig;
