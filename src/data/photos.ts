import type { ImageMetadata } from 'astro';
import type { GalleryItem } from '../components/Gallery.astro';

import cWohnzimmer from '../assets/wohnungen/christel/wohnzimmer.jpg';
import cEssplatz from '../assets/wohnungen/christel/wohnstube-essplatz.jpg';
import cSchlafzimmer from '../assets/wohnungen/christel/schlafzimmer.jpg';
import cKueche from '../assets/wohnungen/christel/kueche.jpg';
import cBad from '../assets/wohnungen/christel/bad-wc.jpg';
import cDusche from '../assets/wohnungen/christel/dusche.jpg';
import cAnbau from '../assets/wohnungen/christel/anbau.jpg';

import bSchlaf from '../assets/wohnungen/bungalow/schlafbereich.jpg';
import bKueche from '../assets/wohnungen/bungalow/kuechenzeile.jpg';
import bGarten from '../assets/wohnungen/bungalow/garten.jpg';
import bEingang from '../assets/wohnungen/bungalow/eingang.jpg';
import bDusche from '../assets/wohnungen/bungalow/dusche.jpg';

export const photos: Record<'christel' | 'bungalow', { cover: ImageMetadata; gallery: GalleryItem[] }> = {
  christel: {
    cover: cWohnzimmer,
    gallery: [
      { src: cWohnzimmer, alt: 'Ferienwohnung Christel: Wohnzimmer mit Sesseln, Couch und Fernseher' },
      { src: cEssplatz, alt: 'Ferienwohnung Christel: Wohnstube mit Essplatz' },
      { src: cSchlafzimmer, alt: 'Ferienwohnung Christel: Schlafzimmer mit zwei Betten' },
      { src: cKueche, alt: 'Ferienwohnung Christel: Küche mit Herd, Kühlschrank und Spüle' },
      { src: cBad, alt: 'Ferienwohnung Christel: Bad mit WC und Waschbecken' },
      { src: cDusche, alt: 'Ferienwohnung Christel: Dusche mit Handtuchheizkörper' },
      { src: cAnbau, alt: 'Ferienwohnung Christel: maritim dekorierter Anbau mit Sitzplatz' },
    ],
  },
  bungalow: {
    cover: bGarten,
    gallery: [
      { src: bSchlaf, alt: 'Bungalow: Wohn- und Schlafraum mit zwei Schlafcouches' },
      { src: bKueche, alt: 'Bungalow: Küchenzeile mit Herd und Kühlschrank' },
      { src: bGarten, alt: 'Bungalow: Hof mit Gartenmöbeln und Sonnenschirm' },
      { src: bEingang, alt: 'Bungalow: separater Eingang' },
      { src: bDusche, alt: 'Bungalow: Duschbad' },
    ],
  },
};
