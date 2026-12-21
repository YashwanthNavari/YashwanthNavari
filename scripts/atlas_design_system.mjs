import fs from 'fs';
import path from 'path';

export const ROOT = process.cwd();
export const ASSETS = path.join(ROOT, 'assets');

export const C = {
  bg: '#F7F8FA',
  surface: '#FFFFFF',
  tint: '#EEF1F6',
  tintBlue: '#EDF1FC',
  ink: '#151922',
  muted: '#667085',
  border: '#D9DEE7',
  accent: '#3457D5',
  accentSoft: '#7E97EA',
  accentMid: '#5A78DF',
};

export const F = {
  display: "'Space Grotesk', 'Segoe UI', Arial, sans-serif",
  serif: "'Cormorant Garamond', Georgia, 'Times New Roman', serif",
  body: "'Manrope', 'Segoe UI', Arial, sans-serif",
  mono: "'IBM Plex Mono', Consolas, 'Liberation Mono', monospace",
  label: "'DM Sans', 'Helvetica Neue', Arial, sans-serif",
};

export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function wrapLines(text, maxWidthPx, fontSize = 13) {
  const maxChars = Math.max(12, Math.floor(maxWidthPx / (fontSize * 0.53)));
  const words = String(text).split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length <= maxChars) cur = (cur + ' ' + w).trim();
    else { if (cur) lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines;
}

export function drawLines(lines, x, y, lh, font, size, fill, weight = '400') {
  return lines
    .map((l, i) => `<text x="${x}" y="${y + i * lh}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}">${esc(l)}</text>`)
    .join('\n  ');
}

// Consistent 18x18 monochrome vector icon library (1.5px stroke)
export function icon(name, x, y, color = C.accent) {
  const paths = {
    ai: '<circle cx="9" cy="9" r="3.5"/><path d="M9 1.5v2.5M9 14v2.5M1.5 9H4M14 9h2.5M3.7 3.7l1.8 1.8M12.5 12.5l1.8 1.8M14.3 3.7l-1.8 1.8M5.5 12.5l-1.8 1.8"/>',
    data: '<path d="M2.5 14.5h13M4.5 14.5V9.5M9 14.5V5.5M13.5 14.5V3.5"/>',
    vision: '<path d="M1.5 9s3-5 7.5-5 7.5 5 7.5 5-3 5-7.5 5-7.5-5-7.5-5Z"/><circle cx="9" cy="9" r="2.2"/>',
    backend: '<rect x="2.5" y="2.5" width="13" height="5" rx="1"/><rect x="2.5" y="10.5" width="13" height="5" rx="1"/><circle cx="5.5" cy="5" r="0.8" fill="' + color + '"/><circle cx="5.5" cy="13" r="0.8" fill="' + color + '"/>',
    frontend: '<rect x="2" y="3" width="14" height="12" rx="1.5"/><path d="M2 6.5h14M6.5 6.5v8.5"/>',
    cloud: '<path d="M5 13.5h8.5a3 3 0 0 0 .4-5.97A4.5 4.5 0 0 0 5.3 6.2 3.2 3.2 0 0 0 5 13.5Z"/>',
    database: '<ellipse cx="9" cy="4.5" rx="6" ry="2.2"/><path d="M3 4.5v9c0 1.2 2.7 2.2 6 2.2s6-1 6-2.2v-9M3 9c0 1.2 2.7 2.2 6 2.2s6-1 6-2.2"/>',
    devops: '<circle cx="5.5" cy="9" r="2.5"/><circle cx="12.5" cy="9" r="2.5"/><path d="M8 9h2M5.5 6.5V3.5M12.5 11.5v3"/>',
    iot: '<rect x="5" y="5" width="8" height="8" rx="1"/><path d="M7.5 2v3M10.5 2v3M7.5 13v3M10.5 13v3M2 7.5h3M2 10.5h3M13 7.5h3M13 10.5h3"/>',
    research: '<path d="M6.5 2.5h5M7.5 2.5v4.2l-3.8 6.8a1.2 1.2 0 0 0 1 1.8h8.6a1.2 1.2 0 0 0 1-1.8l-3.8-6.8V2.5"/>',
    github: '<circle cx="6" cy="4.5" r="1.8"/><circle cx="12" cy="13.5" r="1.8"/><circle cx="12" cy="4.5" r="1.8"/><path d="M6 6.3v7.2M12 6.3v5.4"/>',
    experience: '<rect x="2.5" y="5" width="13" height="10" rx="1.2"/><path d="M6.5 5V3.5A1.5 1.5 0 0 1 8 2h2a1.5 1.5 0 0 1 1.5 1.5V5M2.5 9.5h13"/>',
  };
  return `<g transform="translate(${x}, ${y})" fill="none" stroke="${color}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${paths[name] || paths.ai}</g>`;
}

export function tagChip(x, y, text, accent = false) {
  const w = Math.max(54, Math.round(text.length * 6.4 + 22));
  return `
  <g transform="translate(${x}, ${y})">
    <rect x="0" y="0" width="${w}" height="22" rx="4" fill="${accent ? C.tintBlue : C.tint}" stroke="${accent ? C.accentSoft : C.border}" stroke-width="0.8" />
    <text x="${w / 2}" y="14.5" text-anchor="middle" font-family="${F.mono}" font-size="9.5" font-weight="500" fill="${accent ? C.accent : C.ink}">${esc(text)}</text>
  </g>`;
}

export function tagRow(tags, startX, startY, maxX = 912, gap = 8) {
  let cx = startX, cy = startY;
  let out = '';
  for (const t of tags) {
    const label = typeof t === 'string' ? t : t.label;
    const isAcc = typeof t === 'object' && t.accent;
    const w = Math.max(54, Math.round(label.length * 6.4 + 22));
    if (cx + w > maxX) {
      cx = startX;
      cy += 28;
    }
    out += tagChip(cx, cy, label, isAcc);
    cx += w + gap;
  }
  return { svg: out, bottomY: cy + 22 };
}

export function sectionFrame(w, h, num, tag, title, subtitle, rightMeta = 'ENGINEERING ATLAS · SIGNATURE EDITION', gridBg = true) {
  return `
  <defs>
    <pattern id="atlasGrid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="${C.border}" stroke-width="0.6" opacity="0.45" />
    </pattern>
    <linearGradient id="topAccent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${C.accent}" />
      <stop offset="45%" stop-color="${C.accentSoft}" />
      <stop offset="100%" stop-color="${C.border}" />
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="${C.bg}" />
  ${gridBg ? `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" fill="url(#atlasGrid)" />` : ''}
  <rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" fill="none" stroke="${C.border}" stroke-width="1" />
  <rect x="0" y="0" width="${w}" height="3" fill="url(#topAccent)" />

  <!-- Oversized Subtle Chapter Watermark -->
  <text x="912" y="106" text-anchor="end" font-family="${F.display}" font-size="88" font-weight="700" fill="${C.tint}" letter-spacing="-3">${esc(num)}</text>

  <!-- Header Pill & Metadata -->
  <rect x="48" y="24" width="12" height="12" rx="2" fill="${C.tintBlue}" stroke="${C.accent}" stroke-width="1.2" />
  <circle cx="54" cy="30" r="2.2" fill="${C.accent}" />
  <text x="70" y="34" font-family="${F.mono}" font-size="10" font-weight="600" fill="${C.accent}" letter-spacing="1.6">CHAPTER ${esc(num)} // ${esc(tag)}</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="9.5" fill="${C.muted}" letter-spacing="1.2">${esc(rightMeta)}</text>
  <line x1="48" y1="48" x2="912" y2="48" stroke="${C.border}" stroke-width="1" />

  <text x="48" y="84" font-family="${F.display}" font-size="26" font-weight="700" fill="${C.ink}" letter-spacing="-0.4">${esc(title)}</text>
  ${subtitle ? `<text x="48" y="106" font-family="${F.body}" font-size="13" fill="${C.muted}">${esc(subtitle)}</text>` : ''}
`;
}

export function writeSvg(rel, body, w, h, title, desc) {
  const full = path.join(ASSETS, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(title)}">
  <title>${esc(title)}</title>
  <desc>${esc(desc)}</desc>
  ${body}
</svg>\n`;
  fs.writeFileSync(full, svg, 'utf8');
  console.log('Generated:', rel, `(${w}x${h}, ${Buffer.byteLength(svg, 'utf8')} bytes)`);
}
