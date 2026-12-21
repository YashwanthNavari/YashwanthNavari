import fs from 'fs';
import path from 'path';
import { C, F, ASSETS, esc, wrapLines, drawLines, icon, tagRow, sectionFrame, writeSvg } from './atlas_design_system.mjs';

function buildPrototypes() {
  const avatarB64 = fs.readFileSync(path.join(ASSETS, 'identity/avatar-atlas.png')).toString('base64');
  const sigB64 = fs.readFileSync(path.join(process.env.TEMP || '/tmp', 'signature-atlas-embed.png')).toString('base64');

  // 1. PROTOTYPE COVER: 00-engineering-atlas-cover.svg (960x420)
  const coverBody = `
  <defs>
    <pattern id="coverGrid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="${C.border}" stroke-width="0.6" opacity="0.5" />
    </pattern>
    <linearGradient id="coverBar" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${C.accent}" />
      <stop offset="50%" stop-color="${C.accentSoft}" />
      <stop offset="100%" stop-color="${C.border}" />
    </linearGradient>
    <linearGradient id="panelGlow" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${C.surface}" />
      <stop offset="100%" stop-color="${C.tint}" />
    </linearGradient>
  </defs>
  <rect width="960" height="420" fill="${C.bg}" />
  <rect width="960" height="420" fill="url(#coverGrid)" />
  <rect x="0.5" y="0.5" width="959" height="419" fill="none" stroke="${C.border}" stroke-width="1" />
  <rect x="0" y="0" width="960" height="3" fill="url(#coverBar)" />

  <!-- Architectural corner registration & header bar -->
  <text x="48" y="34" font-family="${F.mono}" font-size="10" font-weight="600" fill="${C.accent}" letter-spacing="2">ENGINEERING ATLAS · SIGNATURE EDITION</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="9.5" fill="${C.muted}" letter-spacing="1.4">HYDERABAD, INDIA · REV 2026.12</text>
  <line x1="48" y1="48" x2="912" y2="48" stroke="${C.border}" stroke-width="1" />

  <!-- Left Editorial Identity Block -->
  <rect x="48" y="70" width="560" height="232" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <line x1="48" y1="70" x2="608" y2="70" stroke="${C.accent}" stroke-width="2" />

  <rect x="72" y="92" width="66" height="66" rx="4" fill="${C.tint}" stroke="${C.border}" stroke-width="1" />
  <image href="data:image/png;base64,${avatarB64}" x="73" y="93" width="64" height="64" />

  <text x="156" y="110" font-family="${F.mono}" font-size="10" font-weight="600" fill="${C.accent}" letter-spacing="1.5">DATA SCIENCE · APPLIED AI &amp; ML · SOFTWARE ENGINEERING</text>
  <text x="156" y="148" font-family="${F.display}" font-size="34" font-weight="700" fill="${C.ink}" letter-spacing="-0.6">Navari Yashwanth Reddy</text>

  <line x1="72" y1="176" x2="584" y2="176" stroke="${C.border}" stroke-width="1" />
  ${drawLines(wrapLines('Engineering inspectable machine learning pipelines, spatial computer vision platforms, full-stack web software, AWS/Docker infrastructure, and registered IoT hardware.', 500, 13.5), 72, 202, 20, F.body, 13.5, C.muted)}

  <!-- Authentic Signature Strip inside Left Panel -->
  <line x1="72" y1="252" x2="584" y2="252" stroke="${C.border}" stroke-width="0.8" stroke-dasharray="3 3" />
  <text x="72" y="280" font-family="${F.mono}" font-size="9" fill="${C.muted}" letter-spacing="1.2">SIGNED BY AUTHOR</text>
  <image href="data:image/png;base64,${sigB64}" x="200" y="256" width="168" height="42" preserveAspectRatio="xMidYMid meet" />
  <text x="584" y="280" text-anchor="end" font-family="${F.mono}" font-size="9" fill="${C.accent}">VERIFIED PORTFOLIO</text>

  <!-- Right Architectural Spec Panel (Asymmetric Precision Module) -->
  <rect x="628" y="70" width="284" height="232" rx="6" fill="url(#panelGlow)" stroke="${C.border}" stroke-width="1" />
  <text x="648" y="98" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}" letter-spacing="1.4">SPECIFICATION SUMMARY</text>
  <line x1="648" y1="110" x2="892" y2="110" stroke="${C.border}" stroke-width="1" />

  ${icon('research', 648, 124, C.accent)}
  <text x="676" y="137" font-family="${F.label}" font-size="12.5" font-weight="700" fill="${C.ink}">B.Tech Data Science</text>
  <text x="676" y="153" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">Woxsen University · 2023–2027</text>

  ${icon('iot', 648, 174, C.accent)}
  <text x="676" y="187" font-family="${F.label}" font-size="12.5" font-weight="700" fill="${C.ink}">GOI Design Reg. 470097-001</text>
  <text x="676" y="203" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">IoT Connectivity Device · Aug 2025</text>

  ${icon('experience', 648, 224, C.accent)}
  <text x="676" y="237" font-family="${F.label}" font-size="12.5" font-weight="700" fill="${C.ink}">Innovexis · InAmigos</text>
  <text x="676" y="253" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">Data Science/GenAI &amp; AI Web Intern</text>

  <rect x="648" y="270" width="244" height="20" rx="3" fill="${C.tintBlue}" />
  <text x="770" y="283.5" text-anchor="middle" font-family="${F.mono}" font-size="9" font-weight="600" fill="${C.accent}">32 PUBLIC REPOS · 14 CERTIFICATIONS</text>

  <!-- Bottom 4-Metric Ribbon -->
  <rect x="48" y="322" width="864" height="70" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <line x1="264" y1="322" x2="264" y2="392" stroke="${C.border}" stroke-width="1" />
  <line x1="480" y1="322" x2="480" y2="392" stroke="${C.border}" stroke-width="1" />
  <line x1="696" y1="322" x2="696" y2="392" stroke="${C.border}" stroke-width="1" />

  <text x="68" y="346" font-family="${F.mono}" font-size="9" fill="${C.muted}">VISION BENCHMARK</text>
  <text x="68" y="372" font-family="${F.display}" font-size="20" font-weight="700" fill="${C.ink}">98.89% <tspan font-size="11" font-weight="400" fill="${C.muted}">NEU-CLS</tspan></text>

  <text x="284" y="346" font-family="${F.mono}" font-size="9" fill="${C.muted}">RELEASE ASSURANCE</text>
  <text x="284" y="372" font-family="${F.display}" font-size="20" font-weight="700" fill="${C.ink}">528/528 <tspan font-size="11" font-weight="400" fill="${C.muted}">Vitest</tspan></text>

  <text x="500" y="346" font-family="${F.mono}" font-size="9" fill="${C.muted}">CLINICAL LAKEHOUSE</text>
  <text x="500" y="372" font-family="${F.display}" font-size="20" font-weight="700" fill="${C.ink}">101,766 <tspan font-size="11" font-weight="400" fill="${C.muted}">Encounters</tspan></text>

  <text x="716" y="346" font-family="${F.mono}" font-size="9" fill="${C.muted}">REGISTERED DESIGN</text>
  <text x="716" y="372" font-family="${F.display}" font-size="20" font-weight="700" fill="${C.accent}">470097-001</text>
`;
  writeSvg('00-engineering-atlas-cover.svg', coverBody, 960, 420, 'Engineering Atlas Cover', 'Signature Edition cover for Navari Yashwanth Reddy.');

  // 2. PROTOTYPE PROJECT SHOWCASE: 06-surface-ai.svg (960x490)
  const probL = wrapLines('Manual inspection of rolled steel surfaces misses subtle micro-defects under varying light and lacks quantitative auditability.', 400, 12.5);
  const solL = wrapLines('Benchmarked 4-stage Custom CNN (91.11%, 59.2 FPS, 4.9 MB) vs. Fine-Tuned EfficientNetB0 (98.89%, 25.9 ms) with 3/3 consensus arbitration, Grad-CAM heatmaps, FastAPI, React 18, and SQLite audit logging.', 400, 12.5);
  const tags = tagRow([
    { label: 'Python 3.10+', accent: true }, { label: 'TensorFlow 2.16', accent: true },
    { label: 'FastAPI' }, { label: 'React 18' }, { label: 'OpenCV' }, { label: 'Grad-CAM', accent: true }, { label: 'SQLite' }
  ], 48, 434);

  const surfBody = `
  ${sectionFrame(960, 490, '06', 'INDUSTRIAL VISION · CASE STUDY 01', 'Surface AI — Manufacturing Defect Inspection', 'Automated 6-class NEU-CLS steel defect classification, spatial Grad-CAM, and reliability engine.')}

  <!-- Left Column: Problem & Engineering Contribution -->
  <rect x="48" y="128" width="436" height="104" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  ${icon('vision', 66, 144, C.accent)}
  <text x="92" y="158" font-family="${F.mono}" font-size="10" font-weight="600" fill="${C.accent}">PROBLEM &amp; BENCHMARK CONTEXT</text>
  ${drawLines(probL, 66, 180, 18, F.body, 12.5, C.ink)}

  <rect x="48" y="246" width="436" height="136" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  ${icon('ai', 66, 262, C.accent)}
  <text x="92" y="276" font-family="${F.mono}" font-size="10" font-weight="600" fill="${C.accent}">ARCHITECTURE &amp; RELIABILITY ENGINE</text>
  ${drawLines(solL, 66, 298, 18, F.body, 12.5, C.ink)}

  <!-- Right Column: Visual NEU-CLS Model Comparison Chart + Inspection Pipeline -->
  <rect x="504" y="128" width="408" height="254" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <line x1="504" y1="128" x2="912" y2="128" stroke="${C.accent}" stroke-width="2" />
  <text x="524" y="154" font-family="${F.mono}" font-size="10" font-weight="600" fill="${C.accent}">NEU-CLS BENCHMARK (270 TEST IMAGES)</text>

  <!-- Benchmark bars -->
  <text x="524" y="182" font-family="${F.label}" font-size="12" font-weight="600" fill="${C.ink}">EfficientNetB0 (Fine-Tuned)</text>
  <text x="892" y="182" text-anchor="end" font-family="${F.mono}" font-size="11" font-weight="700" fill="${C.accent}">98.89% · 38.6 FPS</text>
  <rect x="524" y="190" width="368" height="8" rx="4" fill="${C.tint}" />
  <rect x="524" y="190" width="364" height="8" rx="4" fill="${C.accent}" />

  <text x="524" y="220" font-family="${F.label}" font-size="12" font-weight="600" fill="${C.ink}">EfficientNetB0 (Frozen)</text>
  <text x="892" y="220" text-anchor="end" font-family="${F.mono}" font-size="11" fill="${C.muted}">98.15% · 31.4 FPS</text>
  <rect x="524" y="228" width="368" height="8" rx="4" fill="${C.tint}" />
  <rect x="524" y="228" width="361" height="8" rx="4" fill="${C.accentSoft}" />

  <text x="524" y="258" font-family="${F.label}" font-size="12" font-weight="600" fill="${C.ink}">Custom 4-Stage CNN (Edge)</text>
  <text x="892" y="258" text-anchor="end" font-family="${F.mono}" font-size="11" fill="${C.ink}">91.11% · 59.2 FPS</text>
  <rect x="524" y="266" width="368" height="8" rx="4" fill="${C.tint}" />
  <rect x="524" y="266" width="335" height="8" rx="4" fill="${C.ink}" />

  <line x1="524" y1="292" x2="892" y2="292" stroke="${C.border}" stroke-width="1" />
  <text x="524" y="314" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">RELIABILITY PIPELINE (compute_reliability_metrics_v3.py)</text>
  <rect x="524" y="326" width="114" height="36" rx="4" fill="${C.tint}" stroke="${C.border}" stroke-width="0.8" />
  <text x="581" y="348" text-anchor="middle" font-family="${F.mono}" font-size="9" fill="${C.ink}">Calibration</text>
  <rect x="650" y="326" width="114" height="36" rx="4" fill="${C.tint}" stroke="${C.border}" stroke-width="0.8" />
  <text x="707" y="348" text-anchor="middle" font-family="${F.mono}" font-size="9" fill="${C.ink}">OOD / Uncert.</text>
  <rect x="776" y="326" width="116" height="36" rx="4" fill="${C.tintBlue}" stroke="${C.accentSoft}" stroke-width="0.8" />
  <text x="834" y="348" text-anchor="middle" font-family="${F.mono}" font-size="9" font-weight="600" fill="${C.accent}">Abstention</text>

  <!-- Tech Stack Chips & Status -->
  <text x="48" y="420" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">VERIFIED STACK &amp; STATUS: COMPLETED &amp; DEPLOYED (VERCEL)</text>
  ${tags.svg}
`;
  writeSvg('06-surface-ai.svg', surfBody, 960, 490, 'Surface AI Case Study', 'Industrial steel defect inspection with NEU-CLS benchmark and reliability pipeline.');

  // 3. PROTOTYPE ANALYTICS: 30-github-monthly-trends.svg (960x310 — Stripe-style smooth curve + weekday chart)
  const months = [
    ['2026-01', 8], ['2026-02', 8], ['2026-03', 23], ['2026-04', 61],
    ['2026-05', 0], ['2026-06', 3], ['2026-07', 31], ['2026-08', 30],
    ['2026-09', 93], ['2026-10', 66], ['2026-11', 5], ['2026-12', 10]
  ];
  const maxM = 93;
  const cX = 76, cY = 148, cW = 468, cH = 112;
  const pts = months.map(([ym, v], i) => ({
    x: cX + (i / (months.length - 1)) * cW,
    y: cY + cH - (v / maxM) * cH,
    v,
    m: ym.slice(5),
  }));
  // Smooth cubic bezier path
  let pathD = `M ${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i], p1 = pts[i + 1];
    const cx1 = (p0.x + p1.x) / 2;
    pathD += ` C ${cx1.toFixed(1)},${p0.y.toFixed(1)} ${cx1.toFixed(1)},${p1.y.toFixed(1)} ${p1.x.toFixed(1)},${p1.y.toFixed(1)}`;
  }
  const areaD = `${pathD} L ${pts[pts.length - 1].x.toFixed(1)},${cY + cH} L ${pts[0].x.toFixed(1)},${cY + cH} Z`;

  const gridY = [0, 30, 60, 90].map((val) => {
    const gy = cY + cH - (val / maxM) * cH;
    return `<line x1="${cX}" y1="${gy.toFixed(1)}" x2="${cX + cW}" y2="${gy.toFixed(1)}" stroke="${C.border}" stroke-width="0.8" stroke-dasharray="3 3" />
            <text x="${cX - 10}" y="${(gy + 3).toFixed(1)}" text-anchor="end" font-family="${F.mono}" font-size="8.5" fill="${C.muted}">${val}</text>`;
  }).join('');

  const dotSvg = pts.map((p) => `
    <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.v === maxM ? 4.5 : 3}" fill="${p.v === maxM ? C.accent : C.surface}" stroke="${p.v === maxM ? C.surface : C.accent}" stroke-width="1.8" />
    <text x="${p.x.toFixed(1)}" y="${cY + cH + 18}" text-anchor="middle" font-family="${F.mono}" font-size="8.5" fill="${C.muted}">${p.m}</text>
  `).join('');

  const dow = [['Sun', 38], ['Mon', 49], ['Tue', 52], ['Wed', 44], ['Thu', 61], ['Fri', 55], ['Sat', 39]];
  const maxD = 61;
  const dowSvg = dow.map(([d, v], i) => {
    const y = 152 + i * 19;
    const bw = Math.round((v / maxD) * 168);
    return `
    <text x="616" y="${y + 10}" font-family="${F.mono}" font-size="9.5" fill="${C.ink}">${d}</text>
    <rect x="652" y="${y + 1}" width="168" height="10" rx="3" fill="${C.tint}" />
    <rect x="652" y="${y + 1}" width="${bw}" height="10" rx="3" fill="${v === maxD ? C.accent : C.ink}" opacity="${v === maxD ? '1' : '0.75'}" />
    <text x="892" y="${y + 10}" text-anchor="end" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">${v}</text>`;
  }).join('');

  const trendsBody = `
  <defs>
    <linearGradient id="areaCobalt" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${C.accent}" stop-opacity="0.22" />
      <stop offset="100%" stop-color="${C.accent}" stop-opacity="0.01" />
    </linearGradient>
  </defs>
  ${sectionFrame(960, 310, '13', 'GITHUB ANALYTICS · TRENDS', 'Monthly & Weekly Contribution Patterns', 'Verified 12-month contribution curve with peak activity in September 2026 (93 contributions).')}

  <rect x="48" y="122" width="524" height="168" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <text x="68" y="142" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">MONTHLY CONTRIBUTION CURVE (2026)</text>
  ${gridY}
  <path d="${areaD}" fill="url(#areaCobalt)" />
  <path d="${pathD}" fill="none" stroke="${C.accent}" stroke-width="2" />
  ${dotSvg}

  <rect x="592" y="122" width="320" height="168" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <text x="616" y="142" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">WEEKDAY CADENCE</text>
  ${dowSvg}
`;
  writeSvg('30-github-monthly-trends.svg', trendsBody, 960, 310, 'GitHub Monthly and Weekly Trends', 'Smooth area chart of monthly contributions and weekday cadence.');
}

buildPrototypes();
