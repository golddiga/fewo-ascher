import type { ImageMetadata } from 'astro';
import type { GalleryItem } from '../components/Gallery.astro';

// Fotos Christel: neue Aufnahmen vom Kunden (Dezember 2026), aus PNG nach JPEG q90 konvertiert, EXIF entfernt.
import cWohnzimmer from '../assets/wohnungen/christel/wohnzimmer.jpg';
import cEssplatzSitzecke from '../assets/wohnungen/christel/essplatz-sitzecke.jpg';
import cSchlafzimmer from '../assets/wohnungen/christel/schlafzimmer.jpg';
import cKueche from '../assets/wohnungen/christel/kueche.jpg';
import cBad from '../assets/wohnungen/christel/bad.jpg';
import cEssplatz from '../assets/wohnungen/christel/essplatz.jpg';
// Collage mit Schriftzug – nur als Vorschaubild beim Teilen (og:image), nicht in der Galerie.
import cCollage from '../assets/wohnungen/christel/collage.jpg';

// Fotos Bungalow: neue Aufnahmen vom Kunden (Dezember 2026), aus PNG nach JPEG q90 konvertiert.
import bSchlaf from '../assets/wohnungen/bungalow/schlafbereich.jpg';
import bWohnkueche from '../assets/wohnungen/bungalow/wohnkueche-essplatz.jpg';
import bKueche from '../assets/wohnungen/bungalow/kuechenzeile.jpg';
import bBad from '../assets/wohnungen/bungalow/duschbad.jpg';
// Collage mit Schriftzug – nur als Vorschaubild beim Teilen (og:image), nicht in der Galerie.
import bCollage from '../assets/wohnungen/bungalow/collage.jpg';

// Fotos Inge: Aufnahmen vom Kunden (Dezember 2026), aus PNG nach JPEG q90 konvertiert.
import iSchlaf1 from '../assets/wohnungen/inge/schlafzimmer-1.jpg';
import iSchlaf2 from '../assets/wohnungen/inge/schlafzimmer-2.jpg';
import iKueche from '../assets/wohnungen/inge/kueche.jpg';
import iBad from '../assets/wohnungen/inge/bad.jpg';
import iDusche from '../assets/wohnungen/inge/dusche.jpg';
// Collage mit Schriftzug – nur als Vorschaubild beim Teilen (og:image), nicht in der Galerie.
import iCollage from '../assets/wohnungen/inge/collage.jpg';

export const photos: Record<'christel' | 'bungalow' | 'inge', { cover: ImageMetadata; og?: ImageMetadata; ogAlt?: string; gallery: GalleryItem[] }> = {
  christel: {
    cover: cWohnzimmer,
    og: cCollage,
    ogAlt: 'Ferienwohnung Christel: Collage aus Wohnzimmer, Schlafzimmer, Küche und Bad',
    gallery: [
      { src: cWohnzimmer, alt: 'Ferienwohnung Christel: Wohnzimmer mit Sofa, zwei Sesseln und Glastisch' },
      { src: cEssplatzSitzecke, alt: 'Ferienwohnung Christel: Essbereich mit Stühlen und Sitzecke mit Sessel' },
      { src: cSchlafzimmer, alt: 'Ferienwohnung Christel: Schlafzimmer mit zwei Betten' },
      { src: cKueche, alt: 'Ferienwohnung Christel: Küche mit Herd, Backofen und Mikrowelle' },
      { src: cBad, alt: 'Ferienwohnung Christel: Bad mit WC, Waschbecken und Handtuchheizkörper' },
      { src: cEssplatz, alt: 'Ferienwohnung Christel: Essbereich und Sessel im Wohnbereich' },
    ],
  },
  bungalow: {
    cover: bSchlaf,
    og: bCollage,
    ogAlt: 'Ferienwohnung Bungalow: Collage aus Wohnküche, Schlafbereich, Küchenzeile und Duschbad',
    gallery: [
      { src: bSchlaf, alt: 'Bungalow: Schlafbereich mit Doppelbett und Nachttischlampen' },
      { src: bWohnkueche, alt: 'Bungalow: Essbereich mit rundem Tisch, zwei Stühlen und Fernseher vor der Küchenzeile' },
      { src: bKueche, alt: 'Bungalow: Küchenzeile mit Backofen, Kochfeld, Mikrowelle und Kaffeemaschine' },
      { src: bBad, alt: 'Bungalow: Duschbad mit Dusche, WC und Waschbecken' },
    ],
  },
  inge: {
    cover: iSchlaf2,
    og: iCollage,
    ogAlt: 'Ferienwohnung Inge: Collage aus zwei Schlafzimmern, Küche und Duschbad',
    gallery: [
      { src: iSchlaf2, alt: 'Ferienwohnung Inge: helles Schlafzimmer mit zwei Betten, Fernseher und Tisch mit zwei Stühlen' },
      { src: iSchlaf1, alt: 'Ferienwohnung Inge: zweites Schlafzimmer mit zwei Betten, Kleiderschrank und Fernseher' },
      { src: iKueche, alt: 'Ferienwohnung Inge: Küche mit Geschirrspüler, Backofen, Mikrowelle und Esstisch' },
      { src: iBad, alt: 'Ferienwohnung Inge: Bad mit Waschtisch, beleuchtetem Spiegel und WC' },
      { src: iDusche, alt: 'Ferienwohnung Inge: bodengleiche Dusche mit Regendusche' },
    ],
  },
};
