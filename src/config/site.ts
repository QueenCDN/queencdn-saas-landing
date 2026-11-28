/**
 * Site configuration — the ONLY file to edit when starting a new project.
 * Everything SEO-related (meta tags, Open Graph, schema.org, sitemap, robots.txt) reads from here.
 */

export type BusinessType =
  | 'Organization'
  | 'LocalBusiness'
  | 'Dentist'
  | 'MedicalClinic'
  | 'BeautySalon'
  | 'HairSalon'
  | 'Restaurant'
  | 'CafeOrCoffeeShop'
  | 'RealEstateAgent'
  | 'Hotel'
  | 'LodgingBusiness'
  | 'HomeAndConstructionBusiness'
  | 'GeneralContractor'
  | 'EducationalOrganization'
  | 'ExerciseGym'
  | 'SportsActivityLocation'
  | 'LegalService'
  | 'Attorney'
  | 'SoftwareApplication';

export const site = {
  /** Brand name, used in titles and schema.org */
  name: 'Flowmate',
  /** Production URL without trailing slash */
  url: 'https://flowmate-queencdn.netlify.app',
  /** Title pattern: %s is replaced with the page title */
  titleTemplate: '%s — Flowmate',
  /** Default title for the home page */
  defaultTitle: 'Flowmate — boards, deadlines and team chat in one calm place',
  /** Default meta description (140–160 characters) */
  description:
    'Flowmate keeps boards, deadlines and team chat in one simple app for small teams. Plan the week, ship on time and stop digging in threads. Free for 5 people.',
  /** HTML lang attribute */
  lang: 'en',
  /** Open Graph locale */
  locale: 'en_US',
  /** Default social preview image (1200×630), path inside /public */
  ogImage: '/og-default.png',
  /** Theme color for mobile browsers */
  themeColor: '#0c0d0c',
  /** Paths that get noindex and are excluded from the sitemap */
  noindexPaths: ['/thanks', '/404'],

  /** Business info for schema.org. SaaS → Organization (no address / hours). */
  business: {
    type: 'Organization' as BusinessType,
    legalName: 'Flowmate Labs Ltd.',
    phone: '',
    email: 'hello@flowmate.app',
    priceRange: '$0–$17',
    address: {
      street: '',
      city: '',
      region: '',
      postalCode: '',
      country: '',
    },
    geo: {
      lat: 0,
      lng: 0,
    },
    openingHours: [] as string[],
  },

  /** Social profiles for schema.org sameAs. Not used: this is a demo site for client presentations. */
  social: {} as Record<string, string>,
};

export type Site = typeof site;
