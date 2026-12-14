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

// Fotos Bungalow: neue Aufnahmen vom Kunden (Dezember 2026), aus PNG nach JPEG q90 konvertiert. Hof und Eingang: ältere Fotos.
import bSchlaf from '../assets/wohnungen/bungalow/schlafbereich.jpg';
import bWohnkueche from '../assets/wohnungen/bungalow/wohnkueche-essplatz.jpg';
import bKueche from '../assets/wohnungen/bungalow/kuechenzeile.jpg';
import bBad from '../assets/wohnungen/bungalow/duschbad.jpg';
import bGarten from '../assets/wohnungen/bungalow/garten.jpg';
import bEingang from '../assets/wohnungen/bungalow/eingang.jpg';
// Collage mit Schriftzug – nur als Vorschaubild beim Teilen (og:image), nicht in der Galerie.
import bCollage from '../assets/wohnungen/bungalow/collage.jpg';

export const photos: Record<'christel' | 'bungalow', { cover: ImageMetadata; og?: ImageMetadata; ogAlt?: string; gallery: GalleryItem[] }> = {
  christel: {
    cover: cWohnzimmer,
    og: cCollage,
    ogAlt: 'Ferienwohnung Christel: Collage aus Wohnzimmer, Schlafzimmer, Küche und Bad',
    gallery: [
      { src: cWohnzimmer, alt: 'Ferienwohnung Christel: Wohnzimmer mit Sofa, zwei Sesseln und Glastisch' },
      { src: cEssplatzSitzecke, alt: 'Ferienwohnung Christel: Essplatz mit Stühlen und Sitzecke mit Sessel' },
      { src: cSchlafzimmer, alt: 'Ferienwohnung Christel: Schlafzimmer mit zwei Betten' },
      { src: cKueche, alt: 'Ferienwohnung Christel: Küche mit Herd, Backofen und Mikrowelle' },
      { src: cBad, alt: 'Ferienwohnung Christel: Bad mit WC, Waschbecken und Handtuchheizkörper' },
      { src: cEssplatz, alt: 'Ferienwohnung Christel: Essplatz und Sessel im Wohnbereich' },
    ],
  },
  bungalow: {
    cover: bSchlaf,
    og: bCollage,
    ogAlt: 'Ferienwohnung Bungalow: Collage aus Wohnküche, Schlafbereich, Küchenzeile und Duschbad',
    gallery: [
      { src: bSchlaf, alt: 'Bungalow: Schlafbereich mit Doppelbett und Nachttischlampen' },
      { src: bWohnkueche, alt: 'Bungalow: Essplatz mit rundem Tisch, zwei Stühlen und Fernseher vor der Küchenzeile' },
      { src: bKueche, alt: 'Bungalow: Küchenzeile mit Backofen, Kochfeld, Mikrowelle und Kaffeemaschine' },
      { src: bBad, alt: 'Bungalow: Duschbad mit Dusche, WC und Waschbecken' },
      { src: bGarten, alt: 'Bungalow: Hof mit Gartenmöbeln und Sonnenschirm' },
      { src: bEingang, alt: 'Bungalow: separater Eingang' },
    ],
  },
};
