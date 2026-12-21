import fs from 'fs';
import path from 'path';
import { C, F, ASSETS, esc, wrapLines, drawLines, icon, isoCube, tagRow, creativeDefs, creativeHeader, writeSvg } from './atlas_creative_ds.mjs';

function buildV3Prototypes() {
  const avatarB64 = fs.readFileSync(path.join(ASSETS, 'identity/avatar-atlas.png')).toString('base64');
  const sigB64 = fs.readFileSync(path.join(process.env.TEMP || '/tmp', 'signature-atlas-embed.png')).toString('base64');

  // ==========================================================================
  // 1. V3 COVER: 00-engineering-atlas-cover.svg (960x450)
  // Isometric layered architectural centerpiece + Syne/Instrument Serif typography
  // ==========================================================================
  const coverBody = `
  ${creativeDefs(960, 458)}

  <!-- Top editorial bar -->
  <rect x="48" y="22" width="22" height="14" rx="7" fill="${C.tintBlue}" stroke="${C.accentSoft}" stroke-width="0.9" />
  <circle cx="55" cy="29" r="2.5" fill="${C.accent}" />
  <text x="78" y="32.5" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}" letter-spacing="1.6">ENGINEERING ATLAS · CREATIVE EDITION</text>
  <text x="912" y="32.5" text-anchor="end" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">HYDERABAD, INDIA · REV 2026.12</text>
  <line x1="48" y1="48" x2="912" y2="48" stroke="${C.border}" stroke-width="1" />

  <!-- Right-side Isometric Engineering Stack Illustration (Visual Anchor) -->
  <g transform="translate(612, 68)">
    <rect x="0" y="0" width="300" height="252" rx="10" fill="url(#glassSurface)" stroke="${C.border}" stroke-width="1" filter="url(#elev)" />
    <rect x="14" y="14" width="272" height="224" rx="6" fill="url(#diagHatch)" opacity="0.45" />
    <!-- Isometric 3-tier system stack -->
    ${isoCube(150, 178, 42, C.surface, C.tint, C.tintBlue, C.border)}
    ${isoCube(150, 134, 42, C.surface, C.tintBlue, C.accentSoft, C.accentMid)}
    ${isoCube(150, 90, 42, C.accent, C.accentDark, C.accentMid, C.accentDark)}
    <!-- Floating orbital ring & telemetry callouts -->
    <ellipse cx="150" cy="134" rx="112" ry="34" fill="none" stroke="${C.accentSoft}" stroke-width="1" stroke-dasharray="4 4" />
    <circle cx="48" cy="122" r="4" fill="${C.accent}" />
    <circle cx="252" cy="146" r="4" fill="${C.accentMid}" />
    <text x="24" y="34" font-family="${F.mono}" font-size="8.5" font-weight="600" fill="${C.accent}">SYSTEM ARCHITECTURE</text>
    <text x="24" y="228" font-family="${F.mono}" font-size="8.5" fill="${C.muted}">AI / VISION · FULL-STACK · IOT</text>
  </g>

  <!-- Left Expressive Typographic Identity -->
  <rect x="48" y="68" width="58" height="58" rx="8" fill="${C.surface}" stroke="${C.border}" stroke-width="1" filter="url(#elev)" />
  <image href="data:image/png;base64,${avatarB64}" x="51" y="71" width="52" height="52" />
  <text x="122" y="88" font-family="${F.mono}" font-size="10" font-weight="600" fill="${C.accent}" letter-spacing="1.4">DATA SCIENCE · AI &amp; ML · SOFTWARE ENGINEERING</text>
  <text x="122" y="114" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">WOXSEN UNIVERSITY · B.TECH DATA SCIENCE (2023–2027)</text>

  <text x="48" y="176" font-family="${F.syne}" font-size="40" font-weight="800" fill="${C.ink}" letter-spacing="-1.2">Navari Yashwanth</text>
  <text x="48" y="222" font-family="${F.serif}" font-size="42" font-style="italic" font-weight="400" fill="${C.accent}">Reddy — <tspan font-family="${F.bricolage}" font-style="normal" font-size="22" font-weight="700" fill="${C.ink}">Systems &amp; Intelligence</tspan></text>

  ${drawLines(wrapLines('Designing leakage-controlled machine learning pipelines, explainable computer vision workstations, AWS/Docker cloud infrastructure, and registered IoT hardware.', 530, 13.5), 48, 256, 20, F.body, 13.5, C.muted)}

  <!-- Authentic Signature + Patent Seal -->
  <image href="data:image/png;base64,${sigB64}" x="48" y="302" width="176" height="40" preserveAspectRatio="xMidYMid meet" />
  <rect x="248" y="310" width="212" height="24" rx="12" fill="${C.tintBlue}" stroke="${C.accentSoft}" stroke-width="0.9" />
  <text x="354" y="325.5" text-anchor="middle" font-family="${F.mono}" font-size="9" font-weight="600" fill="${C.accent}">GOI DESIGN REG. NO. 470097-001</text>

  <!-- Bottom Translucent Metric Ribbon -->
  <rect x="48" y="358" width="864" height="74" rx="8" fill="url(#glassSurface)" stroke="${C.border}" stroke-width="1" filter="url(#elev)" />
  <line x1="264" y1="370" x2="264" y2="420" stroke="${C.border}" stroke-width="1" />
  <line x1="480" y1="370" x2="480" y2="420" stroke="${C.border}" stroke-width="1" />
  <line x1="696" y1="370" x2="696" y2="420" stroke="${C.border}" stroke-width="1" />

  <text x="70" y="382" font-family="${F.mono}" font-size="9" fill="${C.muted}">VISION BENCHMARK</text>
  <text x="70" y="410" font-family="${F.syne}" font-size="22" font-weight="800" fill="${C.ink}">98.89% <tspan font-family="${F.mono}" font-size="10" font-weight="400" fill="${C.accent}">NEU-CLS</tspan></text>

  <text x="286" y="382" font-family="${F.mono}" font-size="9" fill="${C.muted}">RELEASE ASSURANCE</text>
  <text x="286" y="410" font-family="${F.syne}" font-size="22" font-weight="800" fill="${C.ink}">528/528 <tspan font-family="${F.mono}" font-size="10" font-weight="400" fill="${C.accent}">Vitest</tspan></text>

  <text x="502" y="382" font-family="${F.mono}" font-size="9" fill="${C.muted}">CLINICAL LAKEHOUSE</text>
  <text x="502" y="410" font-family="${F.syne}" font-size="22" font-weight="800" fill="${C.ink}">101,766 <tspan font-family="${F.mono}" font-size="10" font-weight="400" fill="${C.accent}">Encounters</tspan></text>

  <text x="718" y="382" font-family="${F.mono}" font-size="9" fill="${C.muted}">GITHUB RECORD</text>
  <text x="718" y="410" font-family="${F.syne}" font-size="22" font-weight="800" fill="${C.accent}">32 Repos <tspan font-family="${F.mono}" font-size="10" font-weight="400" fill="${C.muted}">· 14 Certs</tspan></text>
`;
  writeSvg('00-engineering-atlas-cover.svg', coverBody, 960, 458, 'Engineering Atlas V3 Cover', 'Creative Edition cover with isometric architecture stack, expressive typography, and authentic signature.');

  // ==========================================================================
  // 2. V3 SURFACE AI SHOWCASE: 06-surface-ai.svg (960x510)
  // Industrial Steel-Strip Inspection Artwork + Grad-CAM Contour + Benchmarks
  // ==========================================================================
  const tags = tagRow([
    { label: 'Python 3.10+', accent: true }, { label: 'TensorFlow 2.16', accent: true },
    { label: 'FastAPI' }, { label: 'React 18' }, { label: 'OpenCV' }, { label: 'Grad-CAM', accent: true }, { label: 'SQLite' }
  ], 48, 456);

  const surfBody = `
  ${creativeHeader(960, 510, '06', 'INDUSTRIAL VISION · CASE STUDY 01', 'Surface AI —', 'Defect Inspection', 'NEU-CLS 6-class steel surface classification with Grad-CAM explainability and reliability abstention.')}

  <!-- Left Visual Centerpiece: Industrial Steel-Strip Scan & Grad-CAM Contour Artwork -->
  <rect x="48" y="128" width="436" height="196" rx="8" fill="url(#glassSurface)" stroke="${C.border}" stroke-width="1" filter="url(#elev)" />
  <text x="68" y="152" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">VISUAL INSPECTION &amp; GRAD-CAM ATTRIBUTION</text>

  <!-- Steel specimen plate with defect contour rings -->
  <rect x="68" y="166" width="176" height="136" rx="6" fill="${C.tint}" stroke="${C.border}" stroke-width="1" />
  <rect x="78" y="176" width="156" height="116" rx="4" fill="url(#diagHatch)" />
  <!-- Simulated Grad-CAM spatial attention hotspot (monochrome cobalt contour) -->
  <ellipse cx="154" cy="232" rx="44" ry="28" fill="${C.accent}" fill-opacity="0.14" stroke="${C.accentSoft}" stroke-width="1" stroke-dasharray="3 2" />
  <ellipse cx="154" cy="232" rx="26" ry="16" fill="${C.accent}" fill-opacity="0.24" stroke="${C.accent}" stroke-width="1.2" />
  <circle cx="154" cy="232" r="6" fill="${C.accentDark}" />
  <rect x="116" y="198" width="76" height="68" fill="none" stroke="${C.accent}" stroke-width="1.2" />
  <text x="86" y="284" font-family="${F.mono}" font-size="8.5" font-weight="600" fill="${C.ink}">ROI: ROLLED-IN SCALE</text>

  <!-- Right half of left panel: Problem & Architecture bullets -->
  ${drawLines(wrapLines('Manual steel inspection misses micro-defects under varying light. Benchmarked Custom 4-Stage CNN vs. EfficientNetB0 with 3/3 consensus arbitration, FastAPI, React 18, and SQLite audit logging.', 200, 11.5), 262, 178, 17, F.body, 11.5, C.ink)}

  <!-- Bottom-Left Reliability Pipeline Strip -->
  <rect x="48" y="338" width="436" height="96" rx="8" fill="${C.surface}" stroke="${C.border}" stroke-width="1" filter="url(#elev)" />
  <text x="68" y="362" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">RELIABILITY ENGINE (compute_reliability_metrics_v3.py)</text>
  <rect x="68" y="376" width="90" height="38" rx="4" fill="${C.tint}" stroke="${C.border}" stroke-width="0.8" />
  <text x="113" y="399" text-anchor="middle" font-family="${F.mono}" font-size="9" fill="${C.ink}">Calibration</text>
  <line x1="158" y1="395" x2="174" y2="395" stroke="${C.accent}" stroke-width="1.2" />
  <rect x="174" y="376" width="90" height="38" rx="4" fill="${C.tint}" stroke="${C.border}" stroke-width="0.8" />
  <text x="219" y="399" text-anchor="middle" font-family="${F.mono}" font-size="9" fill="${C.ink}">OOD Detect</text>
  <line x1="264" y1="395" x2="280" y2="395" stroke="${C.accent}" stroke-width="1.2" />
  <rect x="280" y="376" width="90" height="38" rx="4" fill="${C.tint}" stroke="${C.border}" stroke-width="0.8" />
  <text x="325" y="399" text-anchor="middle" font-family="${F.mono}" font-size="9" fill="${C.ink}">Uncertainty</text>
  <line x1="370" y1="395" x2="386" y2="395" stroke="${C.accent}" stroke-width="1.2" />
  <rect x="386" y="376" width="80" height="38" rx="4" fill="${C.tintBlue}" stroke="${C.accentSoft}" stroke-width="0.8" />
  <text x="426" y="399" text-anchor="middle" font-family="${F.mono}" font-size="9" font-weight="600" fill="${C.accent}">Abstain</text>

  <!-- Right Panel: NEU-CLS Benchmark Visualization -->
  <rect x="504" y="128" width="408" height="306" rx="8" fill="${C.surface}" stroke="${C.border}" stroke-width="1" filter="url(#elev)" />
  <line x1="504" y1="128" x2="912" y2="128" stroke="${C.accent}" stroke-width="2.5" />
  <text x="524" y="156" font-family="${F.mono}" font-size="10" font-weight="600" fill="${C.accent}">NEU-CLS BENCHMARK (270 UNTOUCHED TEST IMAGES)</text>

  <!-- Large hero KPI inside panel -->
  <text x="524" y="206" font-family="${F.syne}" font-size="38" font-weight="800" fill="${C.ink}">98.89%</text>
  <text x="692" y="190" font-family="${F.mono}" font-size="9.5" fill="${C.accent}">FINE-TUNED EFFICIENTNETB0</text>
  <text x="692" y="206" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">3/270 MISCLASSIFIED · 25.9 MS CPU</text>
  <line x1="524" y1="224" x2="892" y2="224" stroke="${C.border}" stroke-width="1" />

  <text x="524" y="250" font-family="${F.bricolage}" font-size="12.5" font-weight="700" fill="${C.ink}">EfficientNetB0 (Fine-Tuned)</text>
  <text x="892" y="250" text-anchor="end" font-family="${F.mono}" font-size="10.5" font-weight="700" fill="${C.accent}">98.89% · 38.6 FPS</text>
  <rect x="524" y="258" width="368" height="10" rx="5" fill="${C.tint}" />
  <rect x="524" y="258" width="364" height="10" rx="5" fill="${C.accent}" />

  <text x="524" y="294" font-family="${F.bricolage}" font-size="12.5" font-weight="700" fill="${C.ink}">EfficientNetB0 (Frozen)</text>
  <text x="892" y="294" text-anchor="end" font-family="${F.mono}" font-size="10.5" fill="${C.muted}">98.15% · 31.4 FPS</text>
  <rect x="524" y="302" width="368" height="10" rx="5" fill="${C.tint}" />
  <rect x="524" y="302" width="361" height="10" rx="5" fill="${C.accentMid}" />

  <text x="524" y="338" font-family="${F.bricolage}" font-size="12.5" font-weight="700" fill="${C.ink}">Custom 4-Stage CNN (Edge)</text>
  <text x="892" y="338" text-anchor="end" font-family="${F.mono}" font-size="10.5" font-weight="600" fill="${C.ink}">91.11% · 59.2 FPS</text>
  <rect x="524" y="346" width="368" height="10" rx="5" fill="${C.tint}" />
  <rect x="524" y="346" width="335" height="10" rx="5" fill="${C.ink}" />

  <rect x="524" y="376" width="368" height="40" rx="5" fill="${C.tintBlue}" />
  <text x="540" y="400" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">EDGE FOOTPRINT: 422,086 PARAMS · 4.9 MB · 16.9 MS</text>

  <text x="48" y="446" font-family="${F.mono}" font-size="9" fill="${C.muted}">STATUS: COMPLETED &amp; DEPLOYED (VERCEL)</text>
  ${tags.svg}
`;
  writeSvg('06-surface-ai.svg', surfBody, 960, 510, 'Surface AI V3 Showcase', 'Industrial vision showcase with Grad-CAM spatial contour artwork and NEU-CLS benchmarks.');

  // ==========================================================================
  // 3. V3 GITHUB ANALYTICS PROTOTYPE: 30-github-monthly-trends.svg (960x330)
  // ==========================================================================
  const months = [
    ['2026-01', 8], ['2026-02', 8], ['2026-03', 23], ['2026-04', 61],
    ['2026-05', 0], ['2026-06', 3], ['2026-07', 31], ['2026-08', 30],
    ['2026-09', 93], ['2026-10', 66], ['2026-11', 5], ['2026-12', 10]
  ];
  const maxM = 93, cX = 76, cY = 158, cW = 468, cH = 116;
  const pts = months.map(([ym, v], i) => ({
    x: cX + (i / (months.length - 1)) * cW,
    y: cY + cH - (v / maxM) * cH,
    v,
    m: ym.slice(5),
  }));
  let pathD = `M ${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i], p1 = pts[i + 1];
    const cx1 = (p0.x + p1.x) / 2;
    pathD += ` C ${cx1.toFixed(1)},${p0.y.toFixed(1)} ${cx1.toFixed(1)},${p1.y.toFixed(1)} ${p1.x.toFixed(1)},${p1.y.toFixed(1)}`;
  }
  const areaD = `${pathD} L ${pts[pts.length - 1].x.toFixed(1)},${cY + cH} L ${pts[0].x.toFixed(1)},${cY + cH} Z`;
  const gridY = [0, 31, 62, 93].map((val) => {
    const gy = cY + cH - (val / maxM) * cH;
    return `<line x1="${cX}" y1="${gy.toFixed(1)}" x2="${cX + cW}" y2="${gy.toFixed(1)}" stroke="${C.border}" stroke-width="0.8" stroke-dasharray="3 3" />
            <text x="${cX - 10}" y="${(gy + 3).toFixed(1)}" text-anchor="end" font-family="${F.mono}" font-size="8.5" fill="${C.muted}">${val}</text>`;
  }).join('');
  const dotSvg = pts.map((p) => `
    <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.v === maxM ? 5 : 3}" fill="${p.v === maxM ? C.accent : C.surface}" stroke="${p.v === maxM ? C.surface : C.accent}" stroke-width="2" />
    <text x="${p.x.toFixed(1)}" y="${cY + cH + 18}" text-anchor="middle" font-family="${F.mono}" font-size="8.5" fill="${C.muted}">${p.m}</text>
  `).join('');

  const dow = [['Sun', 38], ['Mon', 49], ['Tue', 52], ['Wed', 44], ['Thu', 61], ['Fri', 55], ['Sat', 39]];
  const maxD = 61;
  const dowSvg = dow.map(([d, v], i) => {
    const y = 162 + i * 20;
    const bw = Math.round((v / maxD) * 168);
    return `
    <text x="616" y="${y + 10}" font-family="${F.mono}" font-size="9.5" fill="${C.ink}">${d}</text>
    <rect x="652" y="${y + 1}" width="168" height="10" rx="5" fill="${C.tint}" />
    <rect x="652" y="${y + 1}" width="${bw}" height="10" rx="5" fill="${v === maxD ? C.accent : C.ink}" opacity="${v === maxD ? '1' : '0.75'}" />
    <text x="892" y="${y + 10}" text-anchor="end" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${v === maxD ? C.accent : C.muted}">${v}</text>`;
  }).join('');

  const trendsBody = `
  ${creativeHeader(960, 330, '13', 'GITHUB ANALYTICS · TRENDS', 'Monthly & Weekly', 'Contribution Patterns', 'Verified 12-month contribution curve with peak activity in September 2026 (93 contributions).')}
  <defs>
    <linearGradient id="v3Area" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${C.accent}" stop-opacity="0.28" />
      <stop offset="100%" stop-color="${C.accent}" stop-opacity="0.01" />
    </linearGradient>
  </defs>

  <rect x="48" y="126" width="524" height="182" rx="8" fill="${C.surface}" stroke="${C.border}" stroke-width="1" filter="url(#elev)" />
  <text x="68" y="148" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">MONTHLY CONTRIBUTION CURVE (2026)</text>
  ${gridY}
  <path d="${areaD}" fill="url(#v3Area)" />
  <path d="${pathD}" fill="none" stroke="${C.accent}" stroke-width="2.2" />
  ${dotSvg}

  <rect x="592" y="126" width="320" height="182" rx="8" fill="${C.surface}" stroke="${C.border}" stroke-width="1" filter="url(#elev)" />
  <text x="616" y="148" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">WEEKDAY CADENCE</text>
  ${dowSvg}
`;
  writeSvg('30-github-monthly-trends.svg', trendsBody, 960, 330, 'GitHub Monthly Trends V3', 'Elevated smooth area curve and weekday cadence visualization.');
}

buildV3Prototypes();
