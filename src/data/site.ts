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
  slug: 'christel' | 'bungalow' | 'inge';
  name: string;
  short: string;
  /** Wohnfläche in m²; leer lassen, solange sie nicht vom Vermieter bestätigt ist (wird dann nicht angezeigt). */
  areaM2?: number;
  /** Auch als Monteurwohnung angeboten (Seite /monteurwohnung/). */
  forWorkers?: boolean;
  maxGuests: number;
  pricePerNight: number;
  priceBasis: string;
  cleaningFee: number;
  extraBeds: number;
  rooms: { label: string; text: string }[];
  /** Für strukturierte Daten (schema.org Apartment) – nur Fakten aus `rooms`. */
  schema: { rooms: number; bedrooms?: number; beds: number; bedType?: string; amenities: string[] };
};

export const cleaningFee = 50;

const sharedAmenities = ['Dusche und WC', 'Fernseher', 'Zentralheizung', 'Bettwäsche inklusive', 'Überdachte Terrasse', 'Gartenmöbel und Grill', 'Fahrradabstellplatz'];

const hof = { label: 'Hof', text: 'Überdachte Terrasse, Gartenmöbel, Grill, Fahrradabstellplatz' };
const sonstiges = { label: 'Sonstiges', text: 'Zentralheizung, Bettwäsche inklusive – Handtücher bitte mitbringen' };
const shared = [{ label: 'Bad', text: 'Dusche, WC, fließend Kalt- und Warmwasser' }, hof, sonstiges];

export const flats: Flat[] = [
  {
    slug: 'christel',
    name: 'Ferienwohnung Christel',
    short: 'Ca. 40 m² mit separatem Schlafzimmer, Wohnzimmer, Essbereich und eigener Küche mit Geschirrspüler – ideal für Paare, mit Aufbettung für bis zu 4 Personen.',
    areaM2: 40,
    maxGuests: 4,
    pricePerNight: 65,
    priceBasis: '1–2 Personen',
    cleaningFee,
    extraBeds: 2,
    rooms: [
      { label: 'Wohnzimmer', text: 'Fernseher, Schränke, Tisch, Sessel, Couch' },
      { label: 'Schlafzimmer', text: '2 Betten, Schrank, Fernseher' },
      { label: 'Essbereich', text: 'Esstisch mit 4 Stühlen' },
      { label: 'Küche', text: 'Geschirrspüler, Kühlschrank, Herd mit Backofen, Mikrowelle, Spüle – Grundausstattung vorhanden' },
      ...shared,
    ],
    schema: { rooms: 2, bedrooms: 1, beds: 2, amenities: ['Küche', 'Geschirrspüler', ...sharedAmenities] },
  },
  {
    slug: 'bungalow',
    name: 'Ferienwohnung Bungalow',
    short: 'Ca. 30 m² kompakter Bungalow mit Wohn-/Schlafraum, Küchenzeile und direktem Zugang zum Garten – für 1–2 Personen.',
    areaM2: 30,
    maxGuests: 2,
    pricePerNight: 55,
    priceBasis: '1–2 Personen',
    cleaningFee,
    extraBeds: 0,
    rooms: [
      { label: 'Wohn- & Schlafraum', text: 'Doppelbett, Fernseher, Schrank' },
      { label: 'Essbereich', text: 'Esstisch mit 2 Stühlen' },
      { label: 'Küchenzeile', text: 'Kühlschrank, Spüle, Herd mit Backofen, Mikrowelle, Kaffeemaschine, Wasserkocher, Geschirr' },
      ...shared,
    ],
    schema: { rooms: 1, beds: 1, bedType: 'Doppelbett', amenities: ['Küchenzeile', 'Separater Eingang', ...sharedAmenities] },
  },
  {
    // Neu (Dezember 2026), gleiche Adresse (vom Kunden bestätigt). Festpreis für 1–4 Personen. Wohnfläche ca. 60 m² (vom Kunden bestätigt).
    slug: 'inge',
    name: 'Ferienwohnung Inge',
    areaM2: 60,
    short: 'Hotelähnlich: zwei separate Zimmer mit je zwei Betten und Fernseher, gemeinsame Küche mit Geschirrspüler und modernes Duschbad – für bis zu 4 Personen, ideal für Monteure.',
    forWorkers: true,
    maxGuests: 4,
    pricePerNight: 90,
    priceBasis: '1–4 Personen, gleicher Preis',
    cleaningFee,
    extraBeds: 0,
    rooms: [
      { label: 'Aufteilung', text: 'Zwei separate Zimmer; Küche und Duschbad werden gemeinsam genutzt – kein Wohnzimmer' },
      { label: 'Zimmer 1', text: '2 Betten, Kleiderschrank, Kommode, Fernseher' },
      { label: 'Zimmer 2', text: '2 Betten, Kommode, Fernseher, Tisch mit 2 Stühlen' },
      { label: 'Küche (gemeinsam)', text: 'Geschirrspüler, Kühlschrank, Kochfeld, Backofen, Mikrowelle, Kaffeemaschine, Wasserkocher, Toaster, Esstisch – Grundausstattung vorhanden' },
      { label: 'Duschbad (gemeinsam)', text: 'Bodengleiche Dusche, WC, Waschtisch mit beleuchtetem Spiegel, Handtuchheizkörper' },
      sonstiges,
    ],
    schema: { rooms: 2, bedrooms: 2, beds: 4, amenities: ['Küche', 'Geschirrspüler', 'Dusche und WC', 'Fernseher', 'Zentralheizung', 'Bettwäsche inklusive'] },
  },
];

export const features = [
  'Zentrale Lage in Ribnitz-Damgarten',
  `Ostsee in ca. ${site.distanceToBalticKm} km erreichbar`,
  'Fernseher in allen Wohn- und Schlafräumen',
  'Hof mit überdachter Terrasse & Grill',
  'Fahrradabstellplatz',
  'Bettwäsche inklusive',
  'Zentralheizung – auch im Winter gemütlich',
];
