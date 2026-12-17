// Post-build quality gate: runs against dist/ (run `npm run build` first).
// Fails on dead internal links, orphan pages, missing/duplicate SEO tags, broken JSON-LD and sitemap gaps.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { gzipSync } from 'node:zlib';

const DIST = new URL('../dist/', import.meta.url).pathname;
const SITE = 'https://ferienwohnung-ascher.de';

assert.ok(existsSync(DIST), 'dist/ missing – run `npm run build` first');

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const htmlFiles = walk(DIST).filter((f) => f.endsWith('.html'));
const toUrlPath = (file) => '/' + relative(DIST, file).replace(/index\.html$/, '').replace(/\\/g, '/');
const pages = htmlFiles
  .map((file) => ({ file, path: toUrlPath(file), html: readFileSync(file, 'utf8') }))
  .filter((p) => p.path !== '/404.html');

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const attr = (html, re) => [...html.matchAll(re)].map((m) => m[1]);
const exists = (path) => {
  const clean = decodeURIComponent(path.split('#')[0].split('?')[0]);
  const p = join(DIST, clean);
  return existsSync(p) && (statSync(p).isFile() || existsSync(join(p, 'index.html')));
};

test('there are pages', () => {
  assert.ok(pages.length >= 9, `expected ≥ 9 pages, got ${pages.length}`);
});

test('every page has exactly one h1, a title and a meta description of sensible length', () => {
  for (const { path, html } of pages) {
    assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `${path}: needs exactly one <h1>`);
    const title = decode(html.match(/<title>([^<]+)<\/title>/)?.[1] ?? '');
    // Google truncates titles at ~580 px (≈ 60 characters) and descriptions at ~920 px (≈ 155 characters).
    assert.ok(title.length >= 20 && title.length <= 62, `${path}: title length ${title.length} (> 62 gets cut in search results)`);
    const desc = decode(html.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? '');
    assert.ok(desc.length >= 70 && desc.length <= 156, `${path}: description length ${desc.length} (> 156 gets cut in search results)`);
  }
});

test('titles and descriptions are unique', () => {
  const titles = pages.map((p) => p.html.match(/<title>([^<]+)/)?.[1]);
  const descs = pages.map((p) => p.html.match(/<meta name="description" content="([^"]+)"/)?.[1]);
  assert.equal(new Set(titles).size, titles.length, 'duplicate <title>');
  assert.equal(new Set(descs).size, descs.length, 'duplicate meta description');
});

test('canonical URL is absolute, self-referencing and has a trailing slash', () => {
  for (const { path, html } of pages) {
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(canonical, SITE + path, `${path}: canonical ${canonical}`);
  }
});

test('all images have alt attributes and dimensions', () => {
  for (const { path, html } of pages) {
    for (const tag of html.match(/<img\b[^>]*>/g) || []) {
      assert.match(tag, /\salt(=|\s|>)/, `${path}: img without alt: ${tag.slice(0, 120)}`);
      if (!/lightbox|alt=""(?=[^>]*\bsrc=""?)/.test(tag) && /\ssrc="\/_astro/.test(tag)) {
        assert.match(tag, /\swidth="\d+"/, `${path}: img without width: ${tag.slice(0, 120)}`);
        assert.match(tag, /\sheight="\d+"/, `${path}: img without height: ${tag.slice(0, 120)}`);
      }
    }
  }
});

test('JSON-LD blocks parse and use schema.org', () => {
  for (const { path, html } of pages) {
    for (const block of attr(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      const data = JSON.parse(block);
      assert.equal(data['@context'], 'https://schema.org', `${path}: bad @context`);
    }
  }
});

test('no dead internal links or assets', () => {
  const dead = [];
  for (const { path, html } of pages) {
    const refs = [
      ...attr(html, /\shref="([^"]+)"/g),
      ...attr(html, /\ssrc="([^"]+)"/g),
      ...attr(html, /\ssrcset="([^"]+)"/g).flatMap((s) => s.split(',').map((x) => x.trim().split(' ')[0])),
    ];
    for (const ref of refs) {
      if (!ref || /^(https?:|mailto:|tel:|data:|#)/.test(ref)) continue;
      if (!exists(ref)) dead.push(`${path} -> ${ref}`);
    }
  }
  assert.deepEqual(dead, [], `dead links:\n${dead.join('\n')}`);
});

test('internal links use trailing slashes (no redirect hops)', () => {
  const bad = [];
  for (const { path, html } of pages) {
    for (const ref of attr(html, /<a\s[^>]*href="(\/[^"#?]*)/g)) {
      if (!ref.endsWith('/') && !/\.[a-z0-9]+$/i.test(ref)) bad.push(`${path} -> ${ref}`);
    }
  }
  assert.deepEqual(bad, [], bad.join('\n'));
});

test('no orphan pages: every page is linked from at least one other page', () => {
  const linked = new Set();
  for (const { path, html } of pages) {
    for (const ref of attr(html, /<a\s[^>]*href="(\/[^"#?]*)/g)) if (ref !== path) linked.add(ref);
  }
  const orphans = pages.map((p) => p.path).filter((p) => p !== '/' && !linked.has(p));
  assert.deepEqual(orphans, [], `orphans: ${orphans.join(', ')}`);
});

test('every indexable page is in the sitemap and nothing else', () => {
  const sm = walk(DIST)
    .filter((f) => /sitemap-\d+\.xml$/.test(f))
    .map((f) => readFileSync(f, 'utf8'))
    .join('');
  const locs = new Set(attr(sm, /<loc>([^<]+)<\/loc>/g));
  const indexable = pages.filter((p) => !p.html.includes('noindex')).map((p) => SITE + p.path);
  for (const url of indexable) assert.ok(locs.has(url), `missing in sitemap: ${url}`);
  assert.equal(locs.size, indexable.length, 'sitemap contains non-indexable URLs');
});

test('legacy Joomla URLs still resolve (same paths as the old site)', () => {
  for (const p of ['/wohnungen/', '/wohnungen/christel/', '/wohnungen/bungalow/', '/wohnungen/inge/', '/umgebung/', '/kontakt/', '/anfahrt/', '/impressum/', '/datenschutz/']) {
    assert.ok(exists(p), `missing legacy path ${p}`);
  }
});

test('no third-party requests embedded (GDPR: no fonts, maps, analytics from other hosts)', () => {
  for (const { path, html } of pages) {
    const external = [
      ...attr(html, /<(?:script|link|img|iframe)\b[^>]*\s(?:src|href)="(https?:[^"]+)"/g),
    ].filter((u) => !u.startsWith(SITE) && !/rel="(canonical|license)/.test(u));
    // <link rel="canonical"> is the only allowed absolute link tag (same host, filtered above).
    assert.deepEqual(external, [], `${path}: external resource(s) ${external.join(', ')}`);
  }
});

test('page weight budget: HTML ≤ 25 kB gzipped per page (what visitors actually download)', () => {
  for (const { path, html } of pages) {
    const size = gzipSync(html).length;
    assert.ok(size <= 25_000, `${path}: ${size} bytes gzipped`);
  }
});

test('production build is indexable (no preview noindex)', () => {
  for (const { path, html } of pages) {
    assert.ok(!html.includes('noindex, nofollow'), `${path}: preview noindex shipped to production`);
    assert.ok(!html.includes('data-theme'), `${path}: leftover theme switch`);
  }
});

test('guest info data was verified within the last 12 months', async () => {
  const src = readFileSync(new URL('../src/data/gaesteinfo.ts', import.meta.url), 'utf8');
  const date = src.match(/export const verifiedAt = '(\d{4}-\d{2}-\d{2})'/)?.[1];
  assert.ok(date, 'verifiedAt missing in src/data/gaesteinfo.ts');
  const ageDays = (Date.now() - new Date(date).getTime()) / 86_400_000;
  assert.ok(ageDays <= 365, `Gäste-Info zuletzt geprüft am ${date} (${Math.round(ageDays)} Tage) – bitte Einträge neu prüfen und verifiedAt aktualisieren`);
});

// ---- Structured data: one connected entity graph per page -------------------------------------------
const graphOf = (html) => {
  const blocks = attr(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g).map((b) => JSON.parse(b));
  const withGraph = blocks.filter((b) => Array.isArray(b['@graph']));
  return { blocks, withGraph, nodes: withGraph.flatMap((b) => b['@graph']) };
};
const collect = (o, fn) => {
  if (Array.isArray(o)) o.forEach((x) => collect(x, fn));
  else if (o && typeof o === 'object') {
    fn(o);
    Object.values(o).forEach((x) => collect(x, fn));
  }
};

test('JSON-LD: exactly one @graph per page with WebSite, LodgingBusiness and a self-referencing WebPage', () => {
  for (const { path, html } of pages) {
    const { withGraph, nodes } = graphOf(html);
    assert.equal(withGraph.length, 1, `${path}: expected exactly one @graph block`);
    const types = nodes.map((n) => n['@type']);
    for (const t of ['WebSite', 'LodgingBusiness']) assert.ok(types.includes(t), `${path}: ${t} missing`);
    const canonical = attr(html, /<link rel="canonical" href="([^"]+)"/g)[0];
    const page = nodes.find((n) => n['@id'] === `${canonical}#webseite`);
    assert.ok(page, `${path}: WebPage node for canonical missing`);
    assert.ok(/Page$/.test(page['@type']), `${path}: page node has type ${page['@type']}`);
  }
});

test('JSON-LD: every {"@id"} reference resolves to a node on the same page', () => {
  for (const { path, html } of pages) {
    const { blocks } = graphOf(html);
    const defined = new Set();
    const refs = [];
    collect(blocks, (o) => {
      if (o['@id'] && Object.keys(o).length > 1) defined.add(o['@id']);
      if (o['@id'] && Object.keys(o).length === 1) refs.push(o['@id']);
    });
    for (const r of refs) assert.ok(defined.has(r), `${path}: dangling @id reference ${r}`);
  }
});

test('JSON-LD: referenced own images and URLs exist in the build', () => {
  for (const { path, html } of pages) {
    collect(graphOf(html).blocks, (o) => {
      for (const key of ['contentUrl', 'image', 'url', 'item']) {
        for (const u of [].concat(o[key] ?? [])) {
          if (typeof u !== 'string' || !u.startsWith(SITE)) continue;
          assert.ok(exists(new URL(u).pathname), `${path}: ${key} → ${u} does not exist`);
        }
      }
    });
  }
});

test('JSON-LD: Apartment offers match the price shown on the page; FAQ matches visible questions', () => {
  for (const { path, html } of pages) {
    const { nodes } = graphOf(html);
    for (const apt of nodes.filter((n) => n['@type'] === 'Apartment')) {
      const price = apt.offers.price;
      assert.ok(html.includes(`${price} €`) || html.includes(`${price}&nbsp;€`), `${path}: offer price ${price} € not visible`);
    }
    const faq = nodes.find((n) => n['@type'] === 'FAQPage');
    if (faq) {
      const visible = attr(html, /<dt[^>]*>([\s\S]*?)<\/dt>/g).map(decode);
      assert.deepEqual(faq.mainEntity.map((q) => q.name), visible, `${path}: FAQ schema differs from visible FAQ`);
    }
  }
});

test('indexable pages allow large image previews; OG image has alt text', () => {
  for (const { path, html } of pages) {
    assert.ok(/<meta name="robots" content="[^"]*max-image-preview:large/.test(html), `${path}: max-image-preview missing`);
    assert.ok(/<meta property="og:image:alt" content="[^"]{10,}"/.test(html), `${path}: og:image:alt missing`);
  }
});

test('web manifest and llms.txt are valid and point to existing files', () => {
  const manifest = JSON.parse(readFileSync(join(DIST, 'site.webmanifest'), 'utf8'));
  for (const icon of manifest.icons) assert.ok(exists(icon.src), `manifest icon ${icon.src} missing`);
  const llms = readFileSync(join(DIST, 'llms.txt'), 'utf8');
  assert.ok(llms.startsWith('# '), 'llms.txt must start with an H1');
  for (const [, u] of llms.matchAll(/\]\((https?:[^)]+)\)/g)) assert.ok(exists(new URL(u).pathname), `llms.txt: dead link ${u}`);
});

test('IndexNow: exactly one key file in the root, containing its own name', () => {
  const keys = readdirSync(DIST).filter((f) => /^[0-9a-f]{32}\.txt$/.test(f));
  assert.equal(keys.length, 1, `expected one IndexNow key file, found ${keys.length}`);
  assert.equal(readFileSync(join(DIST, keys[0]), 'utf8').trim(), keys[0].slice(0, 32));
});

