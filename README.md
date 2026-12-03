# fewo-ascher

Website der Ferienwohnung Ascher in Ribnitz-Damgarten (https://ferienwohnung-ascher.de) – statische Astro-Seite.

## Entwicklung

Node 24 (`.nvmrc`):

```bash
npm ci
npm run dev            # lokale Entwicklung
npm run ci             # Typecheck, Build, HTML-Validierung, SEO-/Schema-Tests, axe-Barrierefreiheit
npm run praesentation  # Präsentationsbuild mit Design-Umschalter (noindex)
```

## Daten

- `src/data/site.ts` – Adresse, Telefon, Preise, Ausstattung (einzige Quelle; Seiten, JSON-LD und `llms.txt` lesen daraus)
- `src/data/gaesteinfo.ts` – geprüfte Gäste-Info (Test schlägt fehl, wenn älter als 12 Monate)
- `src/data/credits.ts` – Bildnachweise/Lizenzen

## Deploy

- **Produktion** (one.com, Apache mit `.htaccess`): Job `deploy` in `.github/workflows/ci.yml`, nur von `main`, nur nach grünen Checks, aktiv sobald die Variable `DEPLOY_ENABLED=true` und die SSH-Secrets gesetzt sind.
- **Vorschau** (GitHub Pages): Job `preview`, Präsentationsbuild mit Design-Umschalter, `noindex`. Aktiv mit der Variable `PAGES_ENABLED=true` (Pages braucht ein öffentliches Repo oder einen bezahlten GitHub-Plan).
