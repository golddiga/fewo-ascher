import type { Place } from '../../data/gaesteinfo';

export const telHref = (p: string) => `tel:${p.replace(/[^\d+]/g, '').replace(/^0/, '+49')}`;
export const nb = (s: string) => s.replace(/ /g, ' ');
export const mapsHref = (p: Place) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.name}, ${p.street ?? ''}, ${p.postalCode} ${p.city}`)}`;
export const km = (d?: number) =>
  d === undefined
    ? null
    : d < 1
      ? `ca. ${Math.round((d * 1000) / 50) * 50} m`
      : `ca. ${d.toLocaleString('de-DE', { maximumFractionDigits: 1 })} km`;
