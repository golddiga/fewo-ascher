/**
 * TEMPORÄR – nur für die Design-Präsentation.
 * Nach der Entscheidung löschen: src/data/theme.ts, src/styles/themes.css, der markierte Block in
 * src/layouts/Base.astro (Import, <style>, Umschalter) und die Scripts build:elegant/build:modern/build:compare/praesentation.
 *
 * Design-Flag. Auswahl beim Build:
 *   THEME=elegant npm run build
 * Ohne Flag gilt "maritim".
 *
 * THEME_SWITCHER=1 baut zusätzlich einen Umschalter (?theme=…) ein – nur für Vorschau/Abstimmung, nicht für Produktion.
 */
export const themes = ['maritim', 'elegant', 'modern'] as const;
export type Theme = (typeof themes)[number];

const raw = (process.env.THEME ?? 'maritim').toLowerCase();
if (!themes.includes(raw as Theme)) {
  throw new Error(`Unbekanntes THEME="${raw}". Erlaubt: ${themes.join(', ')}`);
}
export const theme = raw as Theme;
export const themeSwitcher = process.env.THEME_SWITCHER === '1';

export const themeColor: Record<Theme, string> = {
  maritim: '#0d3b52',
  elegant: '#1c2b39',
  modern: '#002f45',
};
