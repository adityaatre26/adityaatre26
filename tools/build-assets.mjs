// Builds every SVG in ../assets from one place, in a dark and a light variant.
// Run: node tools/build-assets.mjs
// Palette and project glyphs come from the portfolio (aditrere.vercel.app), so the two match.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '..', 'assets');
mkdirSync(out, { recursive: true });

const THEMES = {
  dark: { bg: '#0f0f0f', bg2: '#171717', fg: '#e8e8e8', muted: '#a3a3a3', faint: '#6b6b6b', line: '#2a2a2a', strong: '#4d4d4d' },
  light: { bg: '#f5f5f5', bg2: '#eaeaea', fg: '#121212', muted: '#525252', faint: '#9e9e9e', line: '#d4d4d4', strong: '#a8a8a8' },
};
const MONO = `ui-monospace, 'JetBrains Mono', 'SFMono-Regular', Menlo, Consolas, 'Liberation Mono', monospace`;
const ADV = 0.62; // generous monospace advance (em), so no font in the stack overflows a box

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const textW = (s, size) => s.length * size * ADV;
const glyph = (id) => readFileSync(join(here, 'glyphs', `${id}.svg`), 'utf8').trim();

function css(c) {
  return `
    text{font-family:${MONO};fill:${c.fg}}
    .m{fill:${c.muted}} .f{fill:${c.faint}} .b{font-weight:700} .inv{fill:${c.bg}}
    .hair{stroke:${c.line};stroke-width:1;fill:none}
    .strong{stroke:${c.strong};stroke-width:1;fill:none}
    .ln{stroke:${c.fg};stroke-width:1.25;fill:none}
    .sol{fill:${c.fg};stroke:${c.fg};stroke-width:1.25}
    .g :is(circle,rect,polygon,polyline,line,path){stroke:${c.fg};stroke-width:1.25;fill:none;vector-effect:non-scaling-stroke}
    .g .solid{fill:${c.fg}} .g .dash{stroke-dasharray:3 3}
    .flow{stroke:${c.fg};stroke-width:2.5;stroke-linecap:round;stroke-dasharray:0.1 22;fill:none;opacity:.85;animation:flow 2.4s linear infinite}
    .cursor{fill:${c.fg};animation:blink 1.1s steps(1) infinite}
    @keyframes flow{to{stroke-dashoffset:-22.1}}
    @keyframes blink{50%{opacity:0}}
    @media (prefers-reduced-motion:reduce){.flow{animation:none;display:none}.cursor{animation:none}}`;
}

const svg = (w, h, title, desc, c, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t d">
<title id="t">${esc(title)}</title>
<desc id="d">${esc(desc)}</desc>
<style>${css(c)}
</style>
${body}
</svg>
`;

/** registration-mark corner ticks, as on the portfolio cards */
const ticks = (x, y, w, h, l = 12) =>
  `<path class="ln" d="M${x} ${y + l}V${y}H${x + l}M${x + w - l} ${y}H${x + w}V${y + l}M${x + w} ${y + h - l}V${y + h}H${x + w - l}M${x + l} ${y + h}H${x}V${y + h - l}"/>`;

/** tabline: one filled tab for the current buffer, the rest muted */
function tabline(c, w, tabs, right) {
  let x = 0;
  const parts = [`<rect x="0" y="0" width="${w}" height="34" fill="${c.bg2}"/>`, `<line x1="0" y1="34.5" x2="${w}" y2="34.5" class="hair"/>`];
  tabs.forEach((name, i) => {
    const label = `${i + 1} ${name}`;
    const tw = textW(label, 13) + 28;
    if (i === 0) parts.push(`<rect x="${x}" y="0" width="${tw}" height="34" fill="${c.fg}"/>`);
    parts.push(`<text x="${x + 14}" y="22" font-size="13" class="${i === 0 ? 'inv b' : 'm'}">${esc(label)}</text>`);
    if (i > 0) parts.push(`<line x1="${x + tw + 0.5}" y1="0" x2="${x + tw + 0.5}" y2="34" class="hair"/>`);
    x += tw;
  });
  if (right) parts.push(`<text x="${w - 16}" y="22" font-size="12" text-anchor="end" class="f">${esc(right)}</text>`);
  return parts.join('');
}

/** global statusline (laststatus=3) */
function statusline(c, w, y, file, right) {
  const mode = 'NORMAL';
  const mw = textW(mode, 12) + 28;
  return [
    `<rect x="0" y="${y}" width="${w}" height="30" fill="${c.bg2}"/>`,
    `<line x1="0" y1="${y - 0.5}" x2="${w}" y2="${y - 0.5}" class="hair"/>`,
    `<rect x="0" y="${y}" width="${mw}" height="30" fill="${c.fg}"/>`,
    `<text x="${mw / 2}" y="${y + 20}" font-size="12" text-anchor="middle" class="inv b" letter-spacing="1">${mode}</text>`,
    `<text x="${mw + 14}" y="${y + 20}" font-size="12" class="m">git:main</text>`,
    `<text x="${mw + 14 + textW('git:main', 12) + 18}" y="${y + 20}" font-size="12" class="b">${esc(file)}</text>`,
    `<text x="${w - 16}" y="${y + 20}" font-size="12" text-anchor="end" class="m">${esc(right)}</text>`,
  ].join('');
}

/** request -> rate-limiting gateway -> 3 services -> 2 databases, with packets on the edges */
function graph(c, ox, oy, s) {
  const P = (x, y) => [ox + x * s, oy + y * s];
  const gw = P(150, 110);
  const svc = [60, 110, 160].map((y) => P(330, y));
  const db = [P(470, 85), P(470, 135)];
  const cl = P(20, 110);
  const r = (v) => +v.toFixed(1);
  const edges = [
    [cl, [gw[0] - 26 * s, gw[1]]],
    ...svc.map((p) => [[gw[0] + 26 * s, gw[1]], [p[0] - 15 * s, p[1]]]),
    [[svc[0][0] + 15 * s, svc[0][1]], [db[0][0] - 9 * s, db[0][1]]],
    [[svc[1][0] + 15 * s, svc[1][1]], [db[0][0] - 9 * s, db[0][1]]],
    [[svc[1][0] + 15 * s, svc[1][1]], [db[1][0] - 9 * s, db[1][1]]],
    [[svc[2][0] + 15 * s, svc[2][1]], [db[1][0] - 9 * s, db[1][1]]],
  ];
  const d = ([[a, b], [e, f]]) => `M${r(a)} ${r(b)}L${r(e)} ${r(f)}`;
  const hex = (cx, cy, rad) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i + Math.PI / 6;
      return `${r(cx + rad * Math.cos(a))},${r(cy + rad * Math.sin(a))}`;
    }).join(' ');
  const ring = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
    return `<circle cx="${r(gw[0] + 40 * s * Math.cos(a))}" cy="${r(gw[1] + 40 * s * Math.sin(a))}" r="${r(3.4 * s)}" class="${i < 5 ? 'sol' : 'ln'}"/>`;
  }).join('');
  return [
    edges.map((e) => `<path d="${d(e)}" class="strong"/>`).join(''),
    edges.map((e, i) => `<path d="${d(e)}" class="flow" style="animation-delay:-${(i * 0.37).toFixed(2)}s"/>`).join(''),
    `<circle cx="${r(cl[0])}" cy="${r(cl[1])}" r="${r(5.5 * s)}" class="sol"/>`,
    `<circle cx="${r(gw[0])}" cy="${r(gw[1])}" r="${r(40 * s)}" class="hair" stroke-dasharray="1 3"/>`,
    ring,
    `<polygon points="${hex(gw[0], gw[1], 26 * s)}" class="ln"/>`,
    `<polygon points="${hex(gw[0], gw[1], 10 * s)}" class="sol"/>`,
    svc.map(([x, y]) => `<rect x="${r(x - 15 * s)}" y="${r(y - 15 * s)}" width="${r(30 * s)}" height="${r(30 * s)}" class="ln"/><rect x="${r(x - 4.5 * s)}" y="${r(y - 4.5 * s)}" width="${r(9 * s)}" height="${r(9 * s)}" class="sol"/>`).join(''),
    db.map(([x, y]) => `<circle cx="${r(x)}" cy="${r(y)}" r="${r(9 * s)}" class="ln"/><circle cx="${r(x)}" cy="${r(y)}" r="${r(3 * s)}" class="sol"/>`).join(''),
  ].join('');
}

/** a status pill like the portfolio's: solid dot, square, half-filled or dashed ring */
function pill(c, x, y, status) {
  const label = status;
  const w = textW(label, 11.5) + 32;
  const dashed = status === 'in progress' || status === 'design phase';
  const icon = {
    shipped: `<circle cx="${x + 12}" cy="${y + 10}" r="4" class="sol"/>`,
    built: `<rect x="${x + 8}" y="${y + 6}" width="8" height="8" class="ln"/>`,
    'in progress': `<circle cx="${x + 12}" cy="${y + 10}" r="4" class="ln"/><path d="M${x + 12} ${y + 6}A4 4 0 0 1 ${x + 12} ${y + 14}Z" class="sol"/>`,
  }[status];
  return `<rect x="${x + 0.5}" y="${y + 0.5}" width="${w}" height="19" class="strong"${dashed ? ' stroke-dasharray="3 2"' : ''}/>${icon}<text x="${x + 22}" y="${y + 14}" font-size="11.5">${esc(label)}</text>`;
}

/* ---------------- hero (desktop) ---------------- */
function hero(c) {
  const W = 880, H = 330, SL = H - 30, G = 52, X = G + 16;
  const rowY = (n) => 64 + (n - 1) * 26;
  const name = 'Aditya Atre';
  const nameW = `# ${name}`.length * 30 * 0.6;
  const lines = [
    // textLength pins the width whatever monospace font renders it, so the cursor lands right after the name
    `<text x="${X}" y="${rowY(1) + 8}" font-size="30" class="b" textLength="${nameW}" lengthAdjust="spacing"><tspan class="f">#</tspan> ${name}</text>`,
    `<rect x="${X + nameW + 6}" y="${rowY(1) - 16}" width="15" height="30" class="cursor"/>`,
    `<text x="${X}" y="${rowY(3)}" font-size="15">backend / systems engineer, in the making</text>`,
    `<text x="${X}" y="${rowY(4)}" font-size="14" class="m">engineering intern @ assent</text>`,
    `<text x="${X}" y="${rowY(5)}" font-size="14" class="m">cs undergrad @ pccoe pune, class of 2027</text>`,
    `<text x="${X}" y="${rowY(7)}" font-size="13" class="m"><tspan class="f">&gt;</tspan> building a token-bucket rate limiter in go</text>`,
    pill(c, X + 16, rowY(7) + 10, 'in progress'),
  ];
  const gutter = [];
  for (let n = 1; n <= 9; n++) {
    const y = rowY(n) + (n === 1 ? 2 : 0);
    if (n <= 8) gutter.push(`<text x="${G - 12}" y="${y}" font-size="12" text-anchor="end" class="${n === 1 ? 'b' : 'f'}">${n === 1 ? 1 : n - 1}</text>`);
    else gutter.push(`<text x="${G - 12}" y="${y}" font-size="13" text-anchor="end" class="f">~</text>`);
  }
  const split = 520;
  const body = [
    `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="${c.bg}" class="hair"/>`,
    tabline(c, W, ['README.md', 'now.log', 'work/', 'stack.toml', 'links.json'], 'nvim'),
    `<line x1="${G}" y1="35" x2="${G}" y2="${SL}" class="hair"/>`,
    `<rect x="${G}" y="${rowY(1) - 20}" width="${split - G}" height="28" fill="${c.bg2}"/>`,
    gutter.join(''),
    lines.join(''),
    `<line x1="${split + 0.5}" y1="35" x2="${split + 0.5}" y2="${SL}" class="hair"/>`,
    `<text x="${split + 16}" y="58" font-size="11" class="f">-- request path --</text>`,
    graph(c, split + 4, 92, 0.68),
    statusline(c, W, SL, 'README.md', 'utf-8  unix  markdown  1:1  Top'),
  ].join('\n');
  return svg(W, H, 'Aditya Atre: backend / systems engineer, in the making', 'A Neovim window. Left: Aditya Atre, backend and systems engineer in the making, engineering intern at Assent, CS undergrad at PCCOE Pune, building a token-bucket rate limiter in Go (in progress). Right: a request passing a rate-limiting gateway to three services and two databases.', c, body);
}

/* ---------------- hero (narrow screens) ---------------- */
function heroMobile(c) {
  const W = 440, H = 400, SL = H - 30, G = 38, X = G + 12;
  const rowY = (n) => 62 + (n - 1) * 24;
  const name = 'Aditya Atre';
  const body = [
    `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="${c.bg}" class="hair"/>`,
    tabline(c, W, ['README.md', 'work/', 'links.json']),
    `<line x1="${G}" y1="35" x2="${G}" y2="${SL}" class="hair"/>`,
    `<rect x="${G}" y="${rowY(1) - 22}" width="${W - G - 1}" height="32" fill="${c.bg2}"/>`,
    [1, 2, 3, 4, 5, 6].map((n) => `<text x="${G - 9}" y="${rowY(n) + (n === 1 ? 4 : 0)}" font-size="11" text-anchor="end" class="${n === 1 ? 'b' : 'f'}">${n === 1 ? 1 : n - 1}</text>`).join(''),
    `<text x="${X}" y="${rowY(1) + 6}" font-size="28" class="b" textLength="${name.length * 28 * 0.6}" lengthAdjust="spacing">${name}</text>`,
    `<rect x="${X + name.length * 28 * 0.6 + 6}" y="${rowY(1) - 17}" width="14" height="28" class="cursor"/>`,
    `<text x="${X}" y="${rowY(3)}" font-size="15">backend / systems engineer,</text>`,
    `<text x="${X}" y="${rowY(4)}" font-size="15">in the making</text>`,
    `<text x="${X}" y="${rowY(5)}" font-size="13" class="m">intern @ assent, cs @ pccoe pune</text>`,
    `<text x="${X}" y="${rowY(6)}" font-size="13" class="m"><tspan class="f">&gt;</tspan> rate limiter in go</text>`,
    pill(c, X + textW('> rate limiter in go', 13) + 10, rowY(6) - 14, 'in progress'),
    `<line x1="${G}" y1="${rowY(6) + 22.5}" x2="${W}" y2="${rowY(6) + 22.5}" class="hair"/>`,
    graph(c, G + 10, rowY(6) + 24, 0.72),
    statusline(c, W, SL, 'README.md', 'Top'),
  ].join('\n');
  return svg(W, H, 'Aditya Atre: backend / systems engineer, in the making', 'A Neovim window: Aditya Atre, backend and systems engineer in the making, intern at Assent, CS at PCCOE Pune, building a rate limiter in Go (in progress), above a small service graph.', c, body);
}

/* ---------------- project banners ---------------- */
const PROJECTS = [
  { id: 'conduit', name: 'Conduit', status: 'built' },
  { id: 'api-optimization', name: 'API Optimization Service', status: 'shipped' },
  { id: 'object-detection', name: 'Real-Time Object Detection', status: 'shipped' },
  { id: 'nginx-lab', name: 'Nginx load-balancing lab', status: 'built' },
];
function banner(c, p, i, W = 600) {
  const H = 92;
  const narrow = W < 500;
  const tx = narrow ? 92 : 116;
  const body = [
    `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="${c.bg}" class="hair"/>`,
    ticks(0.5, 0.5, W - 1, H - 1, 12),
    `<g class="g" transform="translate(${narrow ? 12 : 18} ${narrow ? 18 : 14})${narrow ? ' scale(0.88)' : ''}">${glyph(p.id)}</g>`,
    `<line x1="${tx - 17.5}" y1="14" x2="${tx - 17.5}" y2="${H - 14}" class="hair"/>`,
    `<text x="${tx}" y="30" font-size="11.5" class="f">projects/${p.id}</text>`,
    `<text x="${tx}" y="56" font-size="${narrow ? 15 : 19}" class="b">${esc(p.name)}</text>`,
    pill(c, tx, 64, p.status),
    `<text x="${W - (narrow ? 12 : 18)}" y="30" font-size="11.5" text-anchor="end" class="f">${String(i + 1).padStart(2, '0')}/${String(PROJECTS.length).padStart(2, '0')}</text>`,
  ].join('\n');
  return svg(W, H, `${p.name} (${p.status})`, `Project card for ${p.name}, status ${p.status}.`, c, body);
}

/* ---------------- section heads and footer ---------------- */
function head(c, path, file, meta, W = 600) {
  const H = 34; // no rule: the README wraps it in <h2>, whose border is GitHub's
  const body = [
    `<text x="0" y="24" font-size="17"><tspan class="m">~/aditya/</tspan><tspan class="b">${esc(file)}</tspan></text>`,
    `<text x="${W}" y="24" font-size="12" text-anchor="end" class="f">${esc(meta)}</text>`,
  ].join('\n');
  return svg(W, H, path, `Section: ${path}`, c, body);
}

function footer(c, W = 600) {
  const H = 62;
  const fs = W < 500 ? 10 : 12;
  const body = [
    `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="${c.bg}" class="hair"/>`,
    statusline(c, W, 1, 'README.md', '100%  Bot'),
    `<text x="14" y="51" font-size="12.5">:q</text>`,
    `<text x="40" y="51" font-size="${fs}" class="m">E37: No write since last change (add ! to override)</text>`,
  ].join('\n');
  return svg(W, H, ':q', 'A Neovim command line: :q, answered with E37: No write since last change.', c, body);
}

const SECTIONS = [
  ['now', 'now.log', '[log]'],
  ['work', 'work/', `[${PROJECTS.length} entries]`],
  ['stack', 'stack.toml', '[toml]'],
  ['links', 'links.json', '[json]'],
];

for (const [theme, c] of Object.entries(THEMES)) {
  writeFileSync(join(out, `hero-${theme}.svg`), hero(c));
  writeFileSync(join(out, `hero-narrow-${theme}.svg`), heroMobile(c));
  // "narrow" variants are drawn at phone width so text stays readable instead of being scaled down
  PROJECTS.forEach((p, i) => {
    writeFileSync(join(out, `work-${p.id}-${theme}.svg`), banner(c, p, i));
    writeFileSync(join(out, `work-${p.id}-narrow-${theme}.svg`), banner(c, p, i, 340));
  });
  for (const [key, file, meta] of SECTIONS) {
    writeFileSync(join(out, `head-${key}-${theme}.svg`), head(c, `~/aditya/${file}`, file, meta));
    writeFileSync(join(out, `head-${key}-narrow-${theme}.svg`), head(c, `~/aditya/${file}`, file, meta, 340));
  }
  writeFileSync(join(out, `footer-${theme}.svg`), footer(c));
  writeFileSync(join(out, `footer-narrow-${theme}.svg`), footer(c, 360));
}
console.log('assets written to', out);
