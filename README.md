# fewo-ascher

Website der Ferienwohnung Ascher in Ribnitz-Damgarten (https://ferienwohnung-ascher.de) – statische Astro-Seite.

## Entwicklung

Node 24 (`.nvmrc`):

```bash
npm ci
npm run dev            # lokale Entwicklung
npm run ci             # Typecheck, Build, HTML-Validierung, SEO-/Schema-Tests, axe-Barrierefreiheit
npm run build:preview  # Vorschau-Build (noindex), wie auf GitHub Pages
```

## Daten

- `src/data/site.ts` – Adresse, Telefon, Preise, Ausstattung (einzige Quelle; Seiten, JSON-LD und `llms.txt` lesen daraus)
- `src/data/gaesteinfo.ts` – geprüfte Gäste-Info (Test schlägt fehl, wenn älter als 12 Monate)
- `src/data/credits.ts` – Bildnachweise/Lizenzen

## Deploy

- **Produktion** (one.com, Apache mit `.htaccess`): Job `deploy` in `.github/workflows/ci.yml`, nur von `main`, nur nach grünen Checks, aktiv sobald die Variable `DEPLOY_ENABLED=true` und die SSH-Secrets gesetzt sind.
- **Vorschau** (GitHub Pages): Job `preview`, Vorschau-Build (`PREVIEW=1`), `noindex`. Aktiv mit der Variable `PAGES_ENABLED=true` (Pages braucht ein öffentliches Repo oder einen bezahlten GitHub-Plan).

Nach jedem Produktions-Deploy prüft der Job automatisch:
- **Alte Joomla-URLs:** Jede alte URL kommt mit genau einem 301 auf ihre neue Seite.
- **Statuscodes:** `/component/…` liefert 410, unbekannte Seiten liefern echte 404.
- **Indexierbarkeit:** kein `noindex`, Canonical korrekt, `robots.txt` sperrt nichts.

Danach meldet er alle URLs per IndexNow an Bing und Co. Die Schlüsseldatei ist `public/<key>.txt`.

### Go-live-Checkliste

1. **one.com-Zugang hinterlegen:** SSH-Schlüssel bei one.com eintragen, dann im Repo unter *Settings → Secrets and variables → Actions* setzen:
   - die Secrets `DEPLOY_HOST`, `DEPLOY_USER`, `DEPLOY_PATH`, `DEPLOY_SSH_KEY` und `DEPLOY_KNOWN_HOSTS` (Ausgabe von `ssh-keyscan <host>`);
   - die Variable `DEPLOY_ENABLED=true`.

   Der nächste Push auf `main` deployt dann.
2. **Google Search Console:** eine **Domain-Property** über einen DNS-TXT-Eintrag bei one.com anlegen; sie deckt http, https und www ab. Dann `https://ferienwohnung-ascher.de/sitemap-index.xml` einreichen. In den ersten 4 Wochen den Bericht *Seiten* und die Weiterleitungen beobachten.
3. **Bing Webmaster Tools:** die Website aus der Search Console importieren.
4. **Google-Unternehmensprofil** (das tun die Inhaber):
   - Profil beanspruchen und bestätigen, Kategorie „Ferienwohnung“;
   - Name, Adresse und Telefon exakt wie in `src/data/site.ts`;
   - neue Fotos hochladen, Gäste um Bewertungen bitten.

   Die Profil-URL anschließend in `site.profiles` eintragen; sie erscheint dann als `sameAs` im JSON-LD.
5. **Gleiche Daten überall:** Einträge bei der Tourist-Info und auf Buchungsportalen mit genau denselben Kontaktdaten (Name, Adresse, Telefon).
