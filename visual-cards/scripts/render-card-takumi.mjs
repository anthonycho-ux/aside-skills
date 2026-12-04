// EXPERIMENTAL PILOT — Takumi backend for visual-cards.
// Same CardSpec JSON shape as scripts/render-card.mjs (Satori/Resvg, the
// default). This script renders the same design language through
// @takumi-rs/wasm instead. See SKILL.md "Experimental pilot: Takumi backend".
//
// Local fonts only, no network fetch: `@takumi-rs/wasm/node` auto-loads its
// local wasm bytes via node:fs + initSync (no fetch), and this script never
// passes an `images` option or any remote `src`, so no network call occurs.
import fs from 'node:fs/promises';
import path from 'node:path';
import { Renderer } from '@takumi-rs/wasm/node';

const [,, specPath, outPath] = process.argv;
if (!specPath || !outPath) {
  console.error('Usage: node scripts/render-card-takumi.mjs <spec.json> <out.png>');
  process.exit(2);
}
const spec = JSON.parse(await fs.readFile(specPath, 'utf8'));
const width = spec.width || 680;
const height = spec.height || 720;
const amber = '#d8b06a';
const blue = '#7fb8ff';

// Font family stack: 'CardFont' (Latin) falls back to 'CardFontKR' (CJK).
// IMPORTANT: registering two different font files under the SAME family
// name + weight silently drops one of them (verified bug, see below) --
// each script/font must get its own family name, then be combined via a
// CSS-style comma fallback stack on the text node, not by re-registering
// the same name.
const FONT_STACK = 'CardFont, CardFontKR';
const c = (style, children = []) => ({ type: 'container', style: { display: 'flex', ...style }, children });
const t = (text, style = {}) => ({ type: 'text', text: String(text ?? ''), style: { fontFamily: FONT_STACK, ...style } });

// --- Local-font loading only (no network) ---
async function maybeRead(p) { try { return await fs.readFile(p); } catch { return null; } }

const skillDir = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const renderer = new Renderer();

const latinFontPaths = [
  ['/System/Library/Fonts/Supplemental/Arial.ttf', 400],
  ['/System/Library/Fonts/Supplemental/Arial Bold.ttf', 700],
];
let latinLoaded = 0;
for (const [p, weight] of latinFontPaths) {
  const data = await maybeRead(p);
  if (data) {
    renderer.registerFont({ name: 'CardFont', data, weight });
    latinLoaded++;
  }
}
if (!latinLoaded) throw new Error('No usable Latin font found for Takumi renderer');

// CJK coverage: register a Korean-capable local font under its OWN family
// name ('CardFontKR', distinct from the Latin 'CardFont'). Text nodes use
// the FONT_STACK fallback ('CardFont, CardFontKR') so Latin glyphs still
// come from Arial and Korean glyphs fall back to this face in the same
// string. AppleGothic.ttf verified working (plain .ttf, not a .ttc
// collection).
//
// Bug found + fixed during this pilot: originally this registered the CJK
// font under the SAME name 'CardFont' at weight 400 (same as Arial). That
// silently dropped the CJK face -- render() ran with no error, but Korean
// glyphs came out as tofu boxes. Root cause: Takumi's font registry does
// not treat two different font files registered under identical
// name+weight as stacked fallback candidates; only one wins. Fix: give the
// CJK font its own family name and combine via a comma fallback stack on
// the text node's fontFamily, mirroring plain CSS font-family behavior.
const cjkFontCandidates = [
  '/System/Library/Fonts/Supplemental/AppleGothic.ttf',
  '/System/Library/Fonts/AppleSDGothicNeo.ttc',
];
let cjkFontUsed = null;
for (const p of cjkFontCandidates) {
  const data = await maybeRead(p);
  if (!data) continue;
  try {
    renderer.registerFont({ name: 'CardFontKR', data, weight: 400 });
    cjkFontUsed = p;
    break;
  } catch (e) {
    console.error(`CJK font failed to load: ${p} -> ${e && e.message || e}`);
  }
}
if (!cjkFontUsed) {
  console.error('WARNING: no CJK font registered — Korean/CJK text will likely render as tofu boxes.');
}

const tagColor = spec.tagColor === 'amber' ? amber : blue;

function row(r) {
  return c(
    { flexDirection: 'row', gap: 14, padding: '12px 0', borderTop: '1px solid rgba(255,255,255,.07)' },
    [
      t(r.k, { width: 160, fontSize: 12, color: '#8a8d94', paddingTop: 2 }),
      t(r.v, { flex: 1, fontSize: 14, color: '#d6d8dd', lineHeight: 1.5 }),
    ]
  );
}

function step(s, last) {
  return c({ flexDirection: 'row', gap: 16 }, [
    c({ flexDirection: 'column', alignItems: 'center', width: 14 }, [
      c({ width: 10, height: 10, borderRadius: 999, background: '#3b6df0', marginTop: 5 }),
      ...(last ? [] : [c({ width: 2, flex: 1, background: 'rgba(255,255,255,.10)', minHeight: 12 })]),
    ]),
    c({ flexDirection: 'column', paddingBottom: 16 }, [
      t(s.q, { fontSize: 14.5, color: '#e9e9ec', fontWeight: 700 }),
      t(s.a, { fontSize: 12.5, color: '#9a9da5', marginTop: 2, lineHeight: 1.5 }),
    ]),
  ]);
}

function bar(b) {
  const col = b.color === 'amber' ? amber : b.color === 'dim' ? '#454b57' : '#3b6df0';
  return c({ flexDirection: 'row', alignItems: 'center', gap: 12, margin: '10px 0' }, [
    t(b.label, { width: 170, fontSize: 12.5, color: '#c9ccd3', justifyContent: 'flex-end' }),
    c({ height: 20, width: Math.max(3, Math.min(100, b.pct ?? 0)) * 3.4, borderRadius: 5, background: col }),
    t(b.value, { fontSize: 12, color: '#8a8d94' }),
  ]);
}

function verdict(v) {
  if (!v) return null;
  const isBlue = v.color === 'blue';
  return c(
    {
      flexDirection: 'column',
      marginTop: 24,
      padding: '16px 18px',
      background: isBlue ? 'rgba(90,150,255,.07)' : 'rgba(216,176,106,.08)',
      borderLeft: `3px solid ${isBlue ? '#3b6df0' : amber}`,
      borderRadius: '0 10px 10px 0',
    },
    [
      t(v.k, { fontSize: 10.5, letterSpacing: 1.4, textTransform: 'uppercase', color: isBlue ? blue : amber, marginBottom: 6 }),
      t(v.v, { fontSize: 14, color: '#e9e9ec', lineHeight: 1.55 }),
    ]
  );
}

const cardKids = [];
if (spec.tag) cardKids.push(t(spec.tag, { fontSize: 11, letterSpacing: 1.6, textTransform: 'uppercase', color: tagColor, marginBottom: 14 }));
if (spec.title) cardKids.push(t(spec.title, { fontSize: 23, color: '#f2f2f4', fontWeight: 700, marginBottom: 10 }));
if (spec.sub) cardKids.push(t(spec.sub, { fontSize: 13, color: '#9a9da5', marginBottom: 26, lineHeight: 1.5 }));
for (const b of spec.bars || []) cardKids.push(bar(b));
for (const r of spec.rows || []) cardKids.push(row(r));
(spec.steps || []).forEach((s, i, a) => cardKids.push(step(s, i === a.length - 1)));
const v = verdict(spec.verdict);
if (v) cardKids.push(v);

const tree = c(
  { alignItems: 'center', justifyContent: 'center', width, height, background: '#14171c', padding: 44 },
  [
    c(
      { flexDirection: 'column', width: width - 80, background: '#1d2129', border: '1px solid rgba(255,255,255,.09)', borderRadius: 16, padding: '40px 46px' },
      cardKids
    ),
  ]
);

// No `images` option, no remote `src` anywhere in the tree above -> Takumi
// never issues a network fetch for this render.
const png = await renderer.render(tree, { width, height, format: 'png' });
await fs.writeFile(outPath, Buffer.from(png));
console.log(JSON.stringify({ outPath, bytes: png.length, cjkFontUsed, backend: 'takumi' }));
