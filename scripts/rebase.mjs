// Prefixes every root-relative URL in a built site with a base path, e.g. for a GitHub Pages
// project site served under /fewo-ascher/. Used ONLY for the Pages preview build; the production
// build for ferienwohnung-ascher.de stays at the domain root and is never touched by this.
// Usage: node scripts/rebase.mjs dist /fewo-ascher
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const [dir, rawBase] = process.argv.slice(2);
if (!dir || !/^\/[\w-]+$/.test(rawBase ?? '')) {
  console.error('usage: node scripts/rebase.mjs <dist-dir> </base-path>');
  process.exit(2);
}
const base = rawBase;

// "/x" → "/base/x", but leave protocol-relative "//host" and already-prefixed URLs alone.
const fix = (url) => (url.startsWith('/') && !url.startsWith('//') && !url.startsWith(base + '/') ? base + url : url);

const rewriteHtml = (s) =>
  s
    .replace(/\b(href|src|action|poster)="([^"]*)"/g, (_, a, v) => `${a}="${fix(v)}"`)
    .replace(/\b(srcset|imagesrcset)="([^"]*)"/g, (_, a, v) => `${a}="${v.split(',').map((p) => p.trim().replace(/^\S+/, fix)).join(', ')}"`)
    .replace(/url\((['"]?)(\/[^)'"]*)\1\)/g, (_, q, v) => `url(${q}${fix(v)}${q})`);
const rewriteCss = (s) => s.replace(/url\((['"]?)(\/[^)'"]*)\1\)/g, (_, q, v) => `url(${q}${fix(v)}${q})`);
const rewriteManifest = (s) => {
  const m = JSON.parse(s);
  m.start_url = fix(m.start_url);
  m.scope = fix(m.scope);
  m.icons = m.icons.map((i) => ({ ...i, src: fix(i.src) }));
  return JSON.stringify(m, null, 2);
};
const handlers = { '.html': rewriteHtml, '.css': rewriteCss, '.webmanifest': rewriteManifest };

let n = 0;
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (handlers[extname(p)]) {
      writeFileSync(p, handlers[extname(p)](readFileSync(p, 'utf8')));
      n++;
    }
  }
})(dir);
console.log(`rebased ${n} files under ${base}/`);
