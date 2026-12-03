import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

/**
 * Responsive Foto-Varianten: AVIF (q55, ~20–40 % kleiner) mit WebP-Fallback (q70).
 * Gemessen an den Ostsee-Fotos: 960 px 54 KB WebP → 40 KB AVIF, 1200 px 143 KB → 86 KB.
 * Eine Quelle der Wahrheit für <Photo> und für Lizenz-/Schema-URLs (gleiche Parameter → gleiche Datei).
 */
export const QUALITY = { avif: 55, webp: 70 } as const;

export async function photoVariants(src: ImageMetadata, width: number, widths: number[]) {
  const height = Math.round((width * src.height) / src.width);
  const ws = widths.filter((w) => w <= src.width);
  const [avif, webp] = await Promise.all(
    (['avif', 'webp'] as const).map((format) =>
      getImage({ src, width, height, widths: ws.length ? ws : [Math.min(width, src.width)], format, quality: QUALITY[format] }),
    ),
  );
  return { width, height, avif: avif!, webp: webp! };
}
