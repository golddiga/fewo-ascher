/**
 * Strukturierte Daten (schema.org, JSON-LD) als verknüpfter Entitäten-Graph.
 * Base.astro gibt pro Seite genau EIN <script type="application/ld+json"> mit "@graph" aus:
 *   WebSite ─publisher→ LodgingBusiness ─containsPlace→ Apartment(s)
 *   WebPage ─isPartOf→ WebSite, ─breadcrumb→ BreadcrumbList, ─about/mainEntity→ Seiteninhalt
 * Regel: nur Fakten aus site.ts / gaesteinfo.ts / credits.ts – keine erfundenen Check-in-Zeiten, Bewertungen o. Ä.
 */
import { site, flats, extraBedPerNight, type Flat } from './site';
import type { Place } from './gaesteinfo';
import type { Credit } from './credits';

type Node = Record<string, unknown>;

export const abs = (path: string) => new URL(path, site.url).href;

export const ids = {
  website: abs('/#website'),
  business: abs('/#unterkunft'),
  logo: abs('/#logo'),
  apartment: (slug: string) => abs(`/wohnungen/${slug}/#wohnung`),
  webpage: (url: string) => `${url}#webseite`,
  breadcrumb: (url: string) => `${url}#breadcrumb`,
};

const address = {
  '@type': 'PostalAddress',
  streetAddress: site.street,
  postalCode: site.postalCode,
  addressLocality: site.city,
  addressRegion: site.region,
  addressCountry: site.country,
};

const feature = (name: string) => ({ '@type': 'LocationFeatureSpecification', name, value: true });

export function website(): Node {
  return {
    '@type': 'WebSite',
    '@id': ids.website,
    url: abs('/'),
    name: site.name,
    inLanguage: 'de-DE',
    publisher: { '@id': ids.business },
  };
}

/** Die Unterkunft als Ganzes. Steht auf jeder Seite im Graph, damit publisher/about überall auflösbar sind. */
export function lodgingBusiness(imageUrls: string[]): Node {
  const prices = flats.map((f) => f.pricePerNight);
  return {
    '@type': 'LodgingBusiness',
    '@id': ids.business,
    name: site.name,
    description: `${flats.length} Ferienwohnungen in zentraler Lage in ${site.city} (Ortsteil ${site.district}), ca. ${site.distanceToBalticKm} km von der Ostsee entfernt. Vermietung direkt durch die Gastgeber ${site.owners}.`,
    url: abs('/'),
    telephone: site.phoneIntl,
    contactPoint: [
      { '@type': 'ContactPoint', contactType: 'reservations', telephone: site.phoneIntl, availableLanguage: 'de' },
      { '@type': 'ContactPoint', contactType: 'reservations', telephone: site.mobileIntl },
    ],
    logo: { '@type': 'ImageObject', '@id': ids.logo, url: abs('/apple-touch-icon.png'), width: 180, height: 180 },
    image: imageUrls,
    address,
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lon },
    ...(site.profiles.length ? { sameAs: [...site.profiles] } : {}),
    hasMap: `https://www.openstreetmap.org/?mlat=${site.geo.lat}&mlon=${site.geo.lon}#map=17/${site.geo.lat}/${site.geo.lon}`,
    containedInPlace: { '@type': 'City', name: site.city },
    priceRange: `${Math.min(...prices)}–${Math.max(...prices)} € pro Nacht`,
    currenciesAccepted: 'EUR',
    numberOfRooms: flats.length,
    amenityFeature: [
      'Zentralheizung',
      'Küche',
      'Fernseher',
      'Überdachte Terrasse',
    'Gartenmöbel und Grill',
      'Fahrradabstellplatz',
      'Separater Eingang',
      'Bettwäsche inklusive',
    ].map(feature),
    // Kurzform der Wohnungen; die vollständige Apartment-Entität (gleiche @id) steht auf der jeweiligen Detailseite.
    containsPlace: flats.map((f) => ({
      '@type': 'Apartment',
      '@id': ids.apartment(f.slug),
      name: f.name,
      url: abs(`/wohnungen/${f.slug}/`),
    })),
  };
}

/** Eine einzelne Ferienwohnung (Detailseite). */
export function apartment(flat: Flat, imageUrls: string[]): Node {
  const url = abs(`/wohnungen/${flat.slug}/`);
  return {
    '@type': 'Apartment',
    '@id': ids.apartment(flat.slug),
    name: `${flat.name} in ${site.city}`,
    description: flat.short,
    url,
    image: imageUrls,
    ...(flat.areaM2 ? { floorSize: { '@type': 'QuantitativeValue', value: flat.areaM2, unitCode: 'MTK' } } : {}),
    occupancy: { '@type': 'QuantitativeValue', minValue: 1, maxValue: flat.maxGuests },
    numberOfRooms: flat.schema.rooms,
    ...(flat.schema.bedrooms ? { numberOfBedrooms: flat.schema.bedrooms } : {}),
    numberOfBathroomsTotal: 1,
    bed: { '@type': 'BedDetails', numberOfBeds: flat.schema.beds, ...(flat.schema.bedType ? { typeOfBed: flat.schema.bedType } : {}) },
    amenityFeature: flat.schema.amenities.map(feature),
    address,
    containedInPlace: { '@id': ids.business },
    offers: {
      '@type': 'Offer',
      url,
      offeredBy: { '@id': ids.business },
      priceCurrency: 'EUR',
      price: flat.pricePerNight,
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: flat.pricePerNight,
        priceCurrency: 'EUR',
        unitText: 'Nacht',
        valueAddedTaxIncluded: true,
      },
      description: `Preis pro Nacht für ${flat.priceBasis}${
        flat.extraBeds ? `, jede Aufbettung ${extraBedPerNight} € pro Nacht` : ''
      }, Endreinigung einmalig ${flat.cleaningFee} €. ${site.vatNote}`,
    },
  };
}

export type PageType = 'WebPage' | 'CollectionPage' | 'ContactPage' | 'AboutPage' | 'FAQPage';

export function webPage(o: {
  url: string;
  name: string;
  description: string;
  type?: PageType;
  image?: string;
  dateModified?: string;
  hasBreadcrumb: boolean;
  about?: Node;
  mainEntity?: Node | Node[];
}): Node {
  return {
    '@type': o.type ?? 'WebPage',
    '@id': ids.webpage(o.url),
    url: o.url,
    name: o.name,
    description: o.description,
    inLanguage: 'de-DE',
    isPartOf: { '@id': ids.website },
    ...(o.image ? { primaryImageOfPage: { '@type': 'ImageObject', url: o.image } } : {}),
    ...(o.dateModified ? { dateModified: o.dateModified } : {}),
    ...(o.hasBreadcrumb ? { breadcrumb: { '@id': ids.breadcrumb(o.url) } } : {}),
    about: o.about ?? { '@id': ids.business },
    ...(o.mainEntity ? { mainEntity: o.mainEntity } : {}),
  };
}

export function breadcrumbList(url: string, crumbs: { name: string; href: string }[]): Node {
  return {
    '@type': 'BreadcrumbList',
    '@id': ids.breadcrumb(url),
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.href) })),
  };
}

/** FAQ als Question/Answer-Paare (mainEntity einer FAQPage). */
export const faq = (items: { q: string; a: string }[]): Node[] =>
  items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }));

/**
 * Verzeichnis-Einträge bewusst als neutrale "Place"-Liste – nicht als LocalBusiness/Pharmacy:
 * Wir sind nicht die Betreiber und wollen keine fremden Unternehmensdaten (Öffnungszeiten etc.) behaupten.
 */
export function placeList(name: string, places: Place[]): Node {
  return {
    '@type': 'ItemList',
    name,
    numberOfItems: places.length,
    itemListElement: places.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Place',
        name: p.name,
        ...(p.street
          ? { address: { '@type': 'PostalAddress', streetAddress: p.street, postalCode: p.postalCode, addressLocality: p.city, addressCountry: 'DE' } }
          : {}),
        ...(p.phone ? { telephone: p.phone } : {}),
        ...(p.website ? { url: p.website } : {}),
      },
    })),
  };
}

/** Liste interner Seiten (z. B. Wohnungsübersicht, Gäste-Info-Hub). */
export const linkList = (name: string, items: { name: string; href: string }[]): Node => ({
  '@type': 'ItemList',
  name,
  numberOfItems: items.length,
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: abs(it.href) })),
});

/** Bildlizenz-Metadaten (Google "Lizenzierbar"-Kennzeichnung in der Bildersuche). */
export function licensedImage(contentUrl: string, c: Credit): Node {
  return {
    '@type': 'ImageObject',
    contentUrl,
    name: c.title,
    creator: { '@type': 'Person', name: c.author },
    creditText: `${c.author} / Wikimedia Commons`,
    copyrightNotice: c.licenseUrl ? `${c.author}, ${c.license}` : `${c.license}`,
    license: c.licenseUrl ?? 'https://creativecommons.org/publicdomain/mark/1.0/',
    acquireLicensePage: c.source,
  };
}
