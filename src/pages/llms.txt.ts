/**
 * /llms.txt – kompakte Zusammenfassung für KI-Assistenten (Vorschlag llmstxt.org).
 * Wird aus denselben Daten wie die Seiten erzeugt, damit Preise & Kontakt nie auseinanderlaufen.
 */
import type { APIRoute } from 'astro';
import { site, flats, extraBedPerNight } from '../data/site';

const numberWords = ['Keine', 'Eine', 'Zwei', 'Drei', 'Vier', 'Fünf'];
import { spokes } from '../data/gaesteinfo-pages';

const u = (path: string) => new URL(path, site.url).href;

export const GET: APIRoute = () => {
  const lines = [
    `# ${site.name}`,
    '',
    `> ${numberWords[flats.length] ?? flats.length} Ferienwohnungen in ${site.city} (Ortsteil ${site.district}, ${site.region}), ca. ${site.distanceToBalticKm} km von der Ostsee. Vermietung direkt durch die Gastgeber ${site.owners}, ohne Buchungsportal. ${site.vatNote}`,
    '',
    `Adresse: ${site.street}, ${site.postalCode} ${site.city}. Telefon: ${site.phone.replace(/ /g, ' ')}, mobil: ${site.mobile.replace(/ /g, ' ')}. Anfragen und Buchungen ausschließlich telefonisch; Online-Buchung gibt es nicht.`,
    '',
    '## Ferienwohnungen',
    '',
    ...flats.map(
      (f) =>
        `- [${f.name}](${u(`/wohnungen/${f.slug}/`)}): ${f.areaM2 ? `ca. ${f.areaM2} m²` : `${f.schema.bedrooms} Schlafzimmer`}, bis ${f.maxGuests} Personen, ${f.pricePerNight} € pro Nacht (${f.priceBasis}${
          f.extraBeds ? `, Aufbettung ${extraBedPerNight} € pro Nacht` : ''
        }), Endreinigung ${f.cleaningFee} €. ${f.short}`,
    ),
    `- [Preise im Überblick](${u('/wohnungen/')})`,
    `- [Monteurwohnung](${u('/monteurwohnung/')}): für Monteure und Handwerker – empfohlen ${flats.filter((f) => f.forWorkers).map((f) => f.name).join(', ')} (separate Zimmer, Küche und Bad gemeinsam), dazu die übrigen Wohnungen; zusammen bis ${flats.reduce((n, f) => n + f.maxGuests, 0)} Personen, ca. 31 km bis Rostock`,
    '',
    '## Anfrage & Anfahrt',
    '',
    `- [Kontakt & Anfrage](${u('/kontakt/')})`,
    `- [Anfahrt](${u('/anfahrt/')})`,
    '',
    `## Gäste-Info ${site.city}`,
    '',
    `- [Übersicht & Notrufnummern](${u('/gaesteinfo/')})`,
    ...spokes.map((s) => `- [${s.h1}](${u(`/gaesteinfo/${s.slug}/`)}): ${s.description}`),
    '',
    '## Optional',
    '',
    `- [Umgebung & Ausflugsziele](${u('/umgebung/')})`,
    `- [Impressum](${u('/impressum/')})`,
    `- [Datenschutz](${u('/datenschutz/')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
