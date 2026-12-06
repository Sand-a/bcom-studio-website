// Global studio information used across the site (header, footer, SEO).

export const siteInfo = {
  name: 'bcom Studio',
  tagline: 'branding & communication studio',
  url: 'https://www.bcom-studio.com',
  email: 'hello@bcom-studio.com',
  slogan: 'Become a brand',
};

export const socialLinks = [
  {
    label: 'Instagram',
    icon: 'instagram',
    href: 'https://www.instagram.com/bcom__studio',
  },
  {
    label: 'Facebook',
    icon: 'facebook',
    href: 'https://www.facebook.com/search/top?q=bcom%20studio',
  },
  {
    label: 'LinkedIn',
    icon: 'linkedin',
    href: 'https://linkedin.com/company/bcom-studio',
  },
];

export const credits = {
  label: 'Sandrine Anid',
  href: 'https://www.sandrineanid.com/',
};

// Page-level SEO. Each page reads its own entry.
export const pageMeta = {
  home: {
    title: 'bcom Studio | Branding & Communication Studio in London',
    description:
      'bcom Studio is a London-based branding and communication studio founded by Sandrine Anid and Raya Nasr. Brand strategy, identity, websites, PR and social media under one strategy.',
    path: '/',
  },
  notFound: {
    title: 'Page not found | bcom Studio',
    description: 'This page does not exist. Head back to the bcom Studio homepage.',
    path: '/404',
  },
};
