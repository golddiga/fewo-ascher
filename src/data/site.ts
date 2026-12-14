/**
 * Single source of truth for business facts (NAP, prices, amenities).
 * All values are taken from the previous website (ferienwohnung-ascher.de, Stand 2014–2026).
 * Change prices here only – pages, structured data and the price table read from this file.
 */
export const site = {
  name: 'Ferienwohnung Ascher',
  url: 'https://ferienwohnung-ascher.de',
  owners: 'Frank & Grit Ascher',
  street: 'Schillstraße 12',
  postalCode: '18311',
  city: 'Ribnitz-Damgarten',
  district: 'Damgarten',
  region: 'Mecklenburg-Vorpommern',
  country: 'DE',
  email: 'info@ferienwohnung-ascher.de',
  phone: '03821\u00a0721188',
  phoneIntl: '+493821721188',
  mobile: '0162\u00a08753969',
  mobileIntl: '+491628753969',
  geo: { lat: 54.2514311, lon: 12.4732906 },
  distanceToBalticKm: 10,
  vatNote: 'Alle Preise inklusive 7 % USt.',
  /**
   * Offizielle Profile derselben Unterkunft (JSON-LD sameAs), vor allem das Google-Unternehmensprofil,
   * damit Google Website und Profil als dieselbe Unterkunft erkennt.
   * Nur echte, vom Inhaber verwaltete Profil-URLs eintragen, z. B. 'https://maps.app.goo.gl/…'.
   */
  profiles: [] as readonly string[],
} as const;

export const extraBedPerNight = 8;

export type Flat = {
  slug: 'christel' | 'bungalow';
  name: string;
  short: string;
  areaM2: number;
  maxGuests: number;
  pricePerNight: number;
  priceBasis: string;
  cleaningFee: number;
  extraBeds: number;
  rooms: { label: string; text: string }[];
  /** Für strukturierte Daten (schema.org Apartment) – nur Fakten aus `rooms`. */
  schema: { rooms: number; bedrooms?: number; beds: number; bedType?: string; amenities: string[] };
};

const sharedAmenities = ['Dusche und WC', 'Fernseher', 'Zentralheizung', 'Bettwäsche inklusive', 'Gartenmöbel und Grill', 'Fahrradabstellplatz'];

const shared = [
  { label: 'Bad', text: 'Dusche, WC, fließend Kalt- und Warmwasser' },
  { label: 'Hof', text: 'Gartenmöbel, Grill, Fahrradabstellplatz' },
  { label: 'Sonstiges', text: 'Zentralheizung, Bettwäsche inklusive – Handtücher bitte mitbringen' },
];

export const flats: Flat[] = [
  {
    slug: 'christel',
    name: 'Ferienwohnung Christel',
    short: 'Ca. 40 m² mit separatem Schlafzimmer, Wohnzimmer und eigener Küche – ideal für Paare, mit Aufbettung für bis zu 4 Personen.',
    areaM2: 40,
    maxGuests: 4,
    pricePerNight: 65,
    priceBasis: '1–2 Personen',
    cleaningFee: 45,
    extraBeds: 2,
    rooms: [
      { label: 'Wohnzimmer', text: 'Fernseher, Schränke, Tisch, Sessel, Couch' },
      { label: 'Schlafzimmer', text: '2 Betten, 1 Schrank' },
      { label: 'Küche', text: 'Kühlschrank, Spüle, Herd, Geschirr, Tisch, Stühle' },
      ...shared,
    ],
    schema: { rooms: 2, bedrooms: 1, beds: 2, amenities: ['Küche', ...sharedAmenities] },
  },
  {
    slug: 'bungalow',
    name: 'Ferienwohnung Bungalow',
    short: 'Ca. 30 m² kompakter Bungalow mit Wohn-/Schlafraum, Küchenzeile und direktem Zugang zum Garten – für 1–2 Personen.',
    areaM2: 30,
    maxGuests: 2,
    pricePerNight: 55,
    priceBasis: '1–2 Personen',
    cleaningFee: 45,
    extraBeds: 0,
    rooms: [
      { label: 'Wohn- & Schlafraum', text: 'Doppelbett, Fernseher, Schrank, Esstisch mit 2 Stühlen' },
      { label: 'Küchenzeile', text: 'Kühlschrank, Spüle, Herd mit Backofen, Mikrowelle, Kaffeemaschine, Wasserkocher, Geschirr' },
      ...shared,
    ],
    schema: { rooms: 1, beds: 1, bedType: 'Doppelbett', amenities: ['Küchenzeile', 'Separater Eingang', ...sharedAmenities] },
  },
];

export const features = [
  'Zentrale Lage in Ribnitz-Damgarten',
  `Ostsee in ca. ${site.distanceToBalticKm} km erreichbar`,
  'Separater Eingang',
  'Öffentliche Parkmöglichkeiten',
  'Hof mit Gartenmöbeln & Grill',
  'Fahrradabstellplatz',
  'Bettwäsche inklusive',
  'Zentralheizung – auch im Winter gemütlich',
];
