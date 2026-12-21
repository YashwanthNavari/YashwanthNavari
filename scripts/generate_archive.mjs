import fs from 'fs';
import path from 'path';

const ROOT = process.cwd();
const ASSETS = path.join(ROOT, 'assets');

const C = {
  bg: '#F5F1E9',
  bg2: '#EAE5DA',
  ink: '#25231F',
  muted: '#77736B',
  border: '#D7D0C3',
  accent: '#803F46',
};

const F = {
  serif: "'Cormorant Garamond', Georgia, 'Times New Roman', serif",
  sans: "'Manrope', 'Segoe UI', Arial, sans-serif",
  dm: "'DM Sans', 'Helvetica Neue', Arial, sans-serif",
  mono: "'IBM Plex Mono', Consolas, 'Liberation Mono', monospace",
};

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapLines(text, maxChars) {
  const words = text.split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length <= maxChars) cur = (cur + ' ' + w).trim();
    else { if (cur) lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines;
}

function textLines(lines, x, y, lh, font, size, fill) {
  return lines.map((l, i) => `<text x="${x}" y="${y + i * lh}" font-family="${font}" font-size="${size}" fill="${fill}">${esc(l)}</text>`).join('\n  ');
}

function writeSvg(rel, body, w, h, title, desc) {
  const full = path.join(ASSETS, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(title)}">
  <title>${esc(title)}</title>
  <desc>${esc(desc)}</desc>
  <rect width="${w}" height="${h}" fill="${C.bg}" />
  ${body}
</svg>\n`;
  fs.writeFileSync(full, svg, 'utf8');
  console.log('Generated:', rel, `(${Buffer.byteLength(svg, 'utf8')} bytes)`);
}

// ============================================================================
// 1. ARCHIVE COVER (Typography + 64x64 Identity Mark + Authentic Signature)
// ============================================================================
function buildCover() {
  const avatarB64 = fs.readFileSync(path.join(ROOT, 'assets/identity/avatar-mark.png')).toString('base64');
  const sigB64 = fs.readFileSync(path.join(process.env.TEMP || '/tmp', 'signature-embed.png')).toString('base64');

  const body = `
  <rect x="0.5" y="0.5" width="959" height="399" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />

  <!-- Top running header -->
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.muted}" letter-spacing="2">THE PERSONAL ARCHIVE · ENGINEERING / INNOVATION / EXECUTION</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.6">CHAPTER 01 // IDENTITY</text>
  <line x1="48" y1="46" x2="912" y2="46" stroke="${C.border}" stroke-width="1" />

  <!-- Small 64x64 favicon-style identity mark + Primary Name -->
  <rect x="48" y="70" width="66" height="66" fill="${C.bg2}" stroke="${C.border}" stroke-width="1" />
  <image href="data:image/png;base64,${avatarB64}" x="49" y="71" width="64" height="64" />

  <text x="134" y="90" font-family="${F.mono}" font-size="10.5" fill="${C.accent}" letter-spacing="2">DATA SCIENCE · APPLIED AI &amp; MACHINE LEARNING · SOFTWARE ENGINEERING</text>
  <text x="134" y="128" font-family="${F.serif}" font-size="40" font-weight="700" fill="${C.ink}" letter-spacing="0.4">Navari Yashwanth Reddy</text>

  <line x1="48" y1="156" x2="120" y2="156" stroke="${C.accent}" stroke-width="2" />
  <line x1="120" y1="156" x2="912" y2="156" stroke="${C.border}" stroke-width="1" />

  <!-- Editorial Thesis + Authentic Signature -->
  <text x="48" y="188" font-family="${F.sans}" font-size="14" fill="${C.ink}">Building inspectable machine learning systems, computer vision pipelines,</text>
  <text x="48" y="210" font-family="${F.sans}" font-size="14" fill="${C.muted}">full-stack web applications, and formally registered connected hardware.</text>

  <image href="data:image/png;base64,${sigB64}" x="650" y="168" width="250" height="72" preserveAspectRatio="xMidYMid meet" />
  <text x="900" y="256" text-anchor="end" font-family="${F.mono}" font-size="9" fill="${C.muted}" letter-spacing="1.2">AUTHENTIC SIGNATURE · EST. 2023</text>

  <!-- 4-Column Structured Metadata Bar -->
  <rect x="48" y="284" width="864" height="76" fill="${C.bg2}" stroke="${C.border}" stroke-width="1" />
  <line x1="264" y1="284" x2="264" y2="360" stroke="${C.border}" stroke-width="1" />
  <line x1="480" y1="284" x2="480" y2="360" stroke="${C.border}" stroke-width="1" />
  <line x1="696" y1="284" x2="696" y2="360" stroke="${C.border}" stroke-width="1" />

  <text x="66" y="308" font-family="${F.mono}" font-size="9.5" fill="${C.muted}" letter-spacing="1.2">UNIVERSITY</text>
  <text x="66" y="332" font-family="${F.dm}" font-size="13.5" font-weight="600" fill="${C.ink}">Woxsen University</text>

  <text x="282" y="308" font-family="${F.mono}" font-size="9.5" fill="${C.muted}" letter-spacing="1.2">ACADEMIC PROGRAM</text>
  <text x="282" y="332" font-family="${F.dm}" font-size="13.5" font-weight="600" fill="${C.ink}">B.Tech Data Science</text>

  <text x="498" y="308" font-family="${F.mono}" font-size="9.5" fill="${C.muted}" letter-spacing="1.2">REGISTERED DESIGN</text>
  <text x="498" y="332" font-family="${F.dm}" font-size="13.5" font-weight="600" fill="${C.accent}">GOI No. 470097-001</text>

  <text x="714" y="308" font-family="${F.mono}" font-size="9.5" fill="${C.muted}" letter-spacing="1.2">LOCATION</text>
  <text x="714" y="332" font-family="${F.dm}" font-size="13.5" font-weight="600" fill="${C.ink}">Hyderabad, India</text>

  <text x="48" y="384" font-family="${F.mono}" font-size="9" fill="${C.muted}" letter-spacing="1.2">NAVARIYASHWANTHREDDY.VERCEL.APP</text>
  <text x="912" y="384" text-anchor="end" font-family="${F.mono}" font-size="9" fill="${C.muted}" letter-spacing="1.2">GITHUB.COM/YASHWANTHNAVARI</text>
`;
  writeSvg('editorial/archive-cover.svg', body, 960, 400, 'Navari Yashwanth Reddy — The Personal Archive Cover', 'Editorial cover with 64x64 identity mark, serif typography, and authentic signature.');
}

// ============================================================================
// 2. JOURNEY TIMELINE (Chapter 02)
// ============================================================================
function buildJourney() {
  const milestones = [
    { yr: '2023', ch: 'I', title: 'Foundations', place: 'Woxsen University', desc: 'Started B.Tech in Data Science. Built foundations in programming, logic, and mathematical modeling.' },
    { yr: '2024', ch: 'II', title: 'Technical Depth', place: '14 Certifications', desc: 'Expanded into data structures, relational databases, machine learning, and object-oriented design.' },
    { yr: '2025', ch: 'III', title: 'Applied Innovation', place: 'Design Reg. 470097-001', desc: 'Registered IoT Connectivity Device (Aug 2025) and built ML systems for healthcare and agri-tech.' },
    { yr: '2026', ch: 'IV', title: 'Systems Execution', place: 'Innovexis · InAmigos', desc: 'Completed Data Science/GenAI and AI Web internships; delivered Surface AI, Patient360, and Releascope.' },
  ];

  let items = '';
  milestones.forEach((m, i) => {
    const x = 48 + i * 222;
    const lines = wrapLines(m.desc, 25);
    items += `
  <g transform="translate(${x}, 102)">
    <circle cx="8" cy="0" r="5" fill="${C.bg}" stroke="${C.accent}" stroke-width="2" />
    <text x="22" y="4" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.2">${m.yr} · STAGE ${m.ch}</text>
    <rect x="0" y="20" width="204" height="196" fill="${C.bg2}" stroke="${C.border}" stroke-width="1" />
    <text x="16" y="48" font-family="${F.serif}" font-size="20" font-weight="700" fill="${C.ink}">${esc(m.title)}</text>
    <text x="16" y="68" font-family="${F.mono}" font-size="9.5" fill="${C.accent}">${esc(m.place)}</text>
    <line x1="16" y1="84" x2="188" y2="84" stroke="${C.border}" stroke-width="1" />
    ${textLines(lines, 16, 108, 18, F.sans, 12, C.muted)}
  </g>`;
  });

  const body = `
  <rect x="0.5" y="0.5" width="959" height="345" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="2">CHAPTER 02 // ENGINEERING CHRONOLOGY</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}">2023 — PRESENT</text>
  <text x="48" y="64" font-family="${F.serif}" font-size="24" font-weight="600" fill="${C.ink}">From Academic Foundations to End-to-End Systems</text>
  <line x1="48" y1="102" x2="912" y2="102" stroke="${C.border}" stroke-width="1" />
  ${items}
`;
  writeSvg('editorial/journey-timeline.svg', body, 960, 346, 'Engineering Journey Timeline', 'Chronological progression from 2023 to 2026.');
}

// ============================================================================
// 3. TECHNICAL FOUNDATION (Chapter 04 — 14 Categories, Clean Spacing)
// ============================================================================
function buildFoundation() {
  const cats = [
    ['01 · PROGRAMMING LANGUAGES', 'Python, TypeScript, JavaScript, SQL, Java, Go, Embedded C, Rust'],
    ['02 · DATA SCIENCE & ANALYTICS', 'Pandas, NumPy, Exploratory Data Analysis, Feature Engineering, Apache Hive, PySpark'],
    ['03 · ARTIFICIAL INTELLIGENCE', 'Multi-Agent Orchestration, FAISS Vector RAG, LLM Integration, Intent Routing'],
    ['04 · MACHINE LEARNING', 'Scikit-Learn, LightGBM, XGBoost, SMOTE Calibration, Leakage-Controlled CV, TreeSHAP'],
    ['05 · DEEP LEARNING', 'PyTorch, TensorFlow, Keras, Custom Convolutional Neural Networks, Transfer Learning'],
    ['06 · COMPUTER VISION', 'OpenCV, YOLO Object Detection, Grad-CAM Spatial Explainability, Facial Emotion CNN'],
    ['07 · FRONTEND ENGINEERING', 'React 18 / 19, Vite, Tailwind CSS, Streamlit, HTML5 / CSS3, Tauri v2'],
    ['08 · BACKEND ENGINEERING', 'FastAPI, Flask, Node.js, Express.js, RESTful APIs, WebSockets, Async Coroutines'],
    ['09 · DATABASES', 'PostgreSQL, MySQL, SQLite (WAL Mode), MongoDB, Redis'],
    ['10 · CLOUD ENGINEERING', 'AWS Amplify, AWS EC2, AWS S3, Vercel, GitHub Pages'],
    ['11 · DEVOPS', 'Docker, Linux / Bash, Git, GitHub Actions CI/CD, Vitest, MLflow'],
    ['12 · IOT & EMBEDDED SYSTEMS', 'ESP32, Arduino, UART / SPI / I2C Buses, Duty-Cycled Power, M2M Telemetry'],
    ['13 · SOFTWARE ARCHITECTURE', 'Microservices, Modular APIs, Role-Based Access Control, Deterministic Policy Gates'],
    ['14 · DEVELOPMENT TOOLS', 'VS Code, Postman, Vite, Tauri CLI, Jupyter Notebook'],
  ];

  let rows = '';
  cats.forEach(([k, v], i) => {
    const y = 88 + i * 32;
    rows += `
  <g transform="translate(48, ${y})">
    <line x1="0" y1="0" x2="864" y2="0" stroke="${C.border}" stroke-width="1" />
    <text x="0" y="21" font-family="${F.mono}" font-size="9.5" fill="${C.accent}" letter-spacing="0.8">${esc(k)}</text>
    <text x="256" y="21" font-family="${F.dm}" font-size="12.5" fill="${C.ink}">${esc(v)}</text>
  </g>`;
  });

  const body = `
  <rect x="0.5" y="0.5" width="959" height="559" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="2">CHAPTER 04 // TECHNICAL EXPERTISE</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}">14 VERIFIED CATEGORIES</text>
  <text x="48" y="62" font-family="${F.serif}" font-size="22" font-weight="600" fill="${C.ink}">Verified Languages, Frameworks &amp; Engineering Stack</text>
  ${rows}
  <line x1="48" y1="536" x2="912" y2="536" stroke="${C.border}" stroke-width="1" />
`;
  writeSvg('editorial/technical-foundation.svg', body, 960, 560, 'Technical Expertise Matrix', 'Fourteen-category engineering stack verified across repositories.');
}

// ============================================================================
// 4. VARIED PROJECT SHOWCASES (Chapter 05 — Non-overlapping, measured spacing)
// ============================================================================
function buildProjects() {
  function flagshipSpread(rel, num, domain, title, subtitle, problem, solution, arch, stack, linkLabel) {
    const probL = wrapLines(problem, 42);
    const solL = wrapLines(solution, 42);
    const body = `
  <rect x="0.5" y="0.5" width="959" height="275" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <rect x="24" y="24" width="248" height="228" fill="${C.bg2}" stroke="${C.border}" stroke-width="1" />
  <line x1="24" y1="24" x2="272" y2="24" stroke="${C.accent}" stroke-width="2.5" />
  <text x="42" y="54" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.5">CASE STUDY ${num}</text>
  <text x="42" y="138" font-family="${F.serif}" font-size="72" font-weight="700" fill="${C.border}">${num}</text>
  <text x="42" y="168" font-family="${F.mono}" font-size="9.5" fill="${C.muted}" letter-spacing="0.8">${esc(domain)}</text>
  <line x1="42" y1="186" x2="254" y2="186" stroke="${C.border}" stroke-width="1" />
  <text x="42" y="212" font-family="${F.mono}" font-size="9.5" fill="${C.ink}">${esc(linkLabel)}</text>
  <text x="42" y="232" font-family="${F.mono}" font-size="9" fill="${C.accent}">CLICK TO OPEN REPOSITORY</text>

  <text x="304" y="52" font-family="${F.serif}" font-size="28" font-weight="700" fill="${C.ink}">${esc(title)}</text>
  <text x="304" y="76" font-family="${F.sans}" font-size="13.5" fill="${C.muted}">${esc(subtitle)}</text>
  <line x1="304" y1="92" x2="928" y2="92" stroke="${C.border}" stroke-width="1" />

  <text x="304" y="114" font-family="${F.mono}" font-size="9.5" fill="${C.accent}" letter-spacing="1.2">PROBLEM STATEMENT</text>
  ${textLines(probL, 304, 134, 17, F.sans, 12.5, C.ink)}

  <text x="626" y="114" font-family="${F.mono}" font-size="9.5" fill="${C.accent}" letter-spacing="1.2">ENGINEERING SOLUTION</text>
  ${textLines(solL, 626, 134, 17, F.sans, 12.5, C.ink)}

  <line x1="304" y1="202" x2="928" y2="202" stroke="${C.border}" stroke-width="1" />
  <text x="304" y="224" font-family="${F.mono}" font-size="10" fill="${C.muted}">ARCHITECTURE: <tspan fill="${C.ink}">${esc(arch)}</tspan></text>
  <text x="304" y="244" font-family="${F.mono}" font-size="10" fill="${C.muted}">TECHNOLOGIES: <tspan fill="${C.accent}">${esc(stack)}</tspan></text>
`;
    writeSvg(rel, body, 960, 276, `${title} Case Study`, subtitle);
  }

  flagshipSpread(
    'projects/project-surface-ai.svg', '01', 'INDUSTRIAL VISION · XAI', 'Surface AI',
    'Steel surface-defect classification with spatial Grad-CAM explainability.',
    'Manual inspection of rolled steel misses micro-defects under varying light.',
    'Trained custom CNN and transfer-learning models with consensus and Grad-CAM.',
    'React UI -> FastAPI Inference -> Multi-Model Consensus + Grad-CAM',
    'Python · TensorFlow · FastAPI · React · Grad-CAM',
    'LIVE // SURFACE-AI-THETA.VERCEL.APP'
  );

  flagshipSpread(
    'projects/project-patient360.svg', '02', 'BIG DATA · CLINICAL ML', 'Patient360',
    'Distributed clinical lakehouse for 30-day hospital readmission risk.',
    'Readmission models often suffer from target leakage and opaque predictions.',
    'Built an HDFS + Hive + PySpark pipeline feeding XGBoost with SHAP.',
    'Hadoop HDFS -> Hive -> PySpark -> XGBoost + SHAP -> FastAPI',
    'Python · Hadoop · Hive · PySpark · XGBoost · SHAP · FastAPI',
    'SOURCE // PATIENT360-BIG-DATA-ANALYTICS'
  );

  function dualSpread(rel, left, right) {
    function col(p, x) {
      const probL = wrapLines(p.problem, 45);
      const solL = wrapLines(p.solution, 45);
      return `
  <g transform="translate(${x}, 20)">
    <rect x="0" y="0" width="444" height="278" fill="${C.bg2}" stroke="${C.border}" stroke-width="1" />
    <line x1="0" y1="0" x2="444" y2="0" stroke="${C.accent}" stroke-width="2" />
    <text x="20" y="28" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.4">CASE STUDY ${p.num}</text>
    <text x="424" y="28" text-anchor="end" font-family="${F.mono}" font-size="9" fill="${C.muted}">${esc(p.domain)}</text>
    <text x="20" y="58" font-family="${F.serif}" font-size="24" font-weight="700" fill="${C.ink}">${esc(p.title)}</text>
    <text x="20" y="80" font-family="${F.sans}" font-size="12" fill="${C.muted}">${esc(p.sub)}</text>
    <line x1="20" y1="94" x2="424" y2="94" stroke="${C.border}" stroke-width="1" />
    <text x="20" y="116" font-family="${F.mono}" font-size="9" fill="${C.accent}" letter-spacing="1">PROBLEM</text>
    ${textLines(probL, 20, 134, 16, F.sans, 12, C.ink)}
    <text x="20" y="182" font-family="${F.mono}" font-size="9" fill="${C.accent}" letter-spacing="1">ENGINEERING APPROACH</text>
    ${textLines(solL, 20, 200, 16, F.sans, 12, C.ink)}
    <line x1="20" y1="240" x2="424" y2="240" stroke="${C.border}" stroke-width="1" />
    <text x="20" y="260" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">${esc(p.stack)}</text>
  </g>`;
    }

    const body = `
  <rect x="0.5" y="0.5" width="959" height="317" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  ${col(left, 24)}
  ${col(right, 492)}
`;
    writeSvg(rel, body, 960, 318, `${left.title} and ${right.title}`, `${left.sub} and ${right.sub}`);
  }

  dualSpread(
    'projects/project-agrisathi-releascope.svg',
    {
      num: '03', domain: 'APPLIED ML · AGRI-TECH', title: 'AgriSathi',
      sub: 'ML-driven agricultural decision & pathology engine.',
      problem: 'Farmers lack unified guidance on soil N-P-K and early leaf disease.',
      solution: 'Combines crop recommendation models, leaf pathology vision, and Express APIs.',
      stack: 'TypeScript · React · Express · SQLite · ML',
    },
    {
      num: '04', domain: 'DEVOPS · AWS', title: 'Releascope',
      sub: 'Evidence-backed CI/CD release assurance platform.',
      problem: 'Scattered build logs and regressions obscure release readiness.',
      solution: 'Deterministic policy gates with SQLite WAL, AWS, and 528 Vitest checks.',
      stack: 'TypeScript · React · Node.js · SQLite · AWS',
    }
  );

  dualSpread(
    'projects/project-supportsphere-emi.svg',
    {
      num: '05', domain: 'MULTI-AGENT GENAI', title: 'SupportSphere AI',
      sub: 'Autonomous customer support OS with FAISS RAG.',
      problem: 'Single-prompt bots fail on multi-step routing and grounded docs.',
      solution: 'Six-agent orchestration, FAISS semantic retrieval, and WebSockets.',
      stack: 'Python · FastAPI · React · TypeScript · FAISS',
    },
    {
      num: '06', domain: 'FINTECH ML · XAI', title: 'EMI-IntelliRisk',
      sub: 'Credit underwriting & EMI risk classification.',
      problem: 'Opaque credit models prevent transparent underwriting decisions.',
      solution: 'LightGBM classification & regression with TreeSHAP and MLflow.',
      stack: 'Python · LightGBM · Scikit-Learn · TreeSHAP',
    }
  );

  dualSpread(
    'projects/project-neurovision-developerzip.svg',
    {
      num: '07', domain: 'REAL-TIME VISION', title: 'NeuroVision & DeepFER',
      sub: 'YOLO object detection and live emotion CNN.',
      problem: 'Edge vision must balance precision with real-time frame rates.',
      solution: 'Custom dataset annotation, YOLO fine-tuning, and FER-2013 CNN.',
      stack: 'Python · YOLO · OpenCV · Keras · TypeScript',
    },
    {
      num: '08', domain: 'NATIVE DESKTOP TOOLING', title: 'DeveloperZip',
      sub: 'AST-aware codebase packager in Tauri v2 & Rust.',
      problem: 'Manual archiving bundles heavy dependency trees like node_modules.',
      solution: 'Native Rust directory analyzer stripping build caches cleanly.',
      stack: 'Tauri v2 · Rust · React · TypeScript',
    }
  );
}

// ============================================================================
// 5. ARCHITECTURE, PATENT & SIGNED COLOPHON
// ============================================================================
function buildArchitectureAndColophon() {
  function stage(x, y, w, h, tag, title, l1, l2, accent = false) {
    return `
  <g transform="translate(${x}, ${y})">
    <rect x="0" y="0" width="${w}" height="${h}" fill="${C.bg2}" stroke="${C.border}" stroke-width="1" />
    ${accent ? `<line x1="0" y1="0" x2="${w}" y2="0" stroke="${C.accent}" stroke-width="2" />` : ''}
    <text x="14" y="22" font-family="${F.mono}" font-size="9.5" fill="${C.accent}" letter-spacing="1.2">${esc(tag)}</text>
    <text x="14" y="46" font-family="${F.serif}" font-size="17" font-weight="700" fill="${C.ink}">${esc(title)}</text>
    <line x1="14" y1="58" x2="${w - 14}" y2="58" stroke="${C.border}" stroke-width="1" />
    <text x="14" y="78" font-family="${F.sans}" font-size="11.5" fill="${C.muted}">${esc(l1)}</text>
    <text x="14" y="96" font-family="${F.sans}" font-size="11.5" fill="${C.muted}">${esc(l2)}</text>
  </g>`;
  }
  const arr = (x1, y, x2) => `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${C.accent}" stroke-width="1.2" /><polygon points="${x2},${y} ${x2 - 6},${y - 3.5} ${x2 - 6},${y + 3.5}" fill="${C.accent}" />`;

  const mlBody = `
  <rect x="0.5" y="0.5" width="959" height="229" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="2">CHAPTER 06 // ARCHITECTURE I — ML &amp; COMPUTER VISION PIPELINE</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}">LEAKAGE-CONTROLLED</text>
  ${stage(48, 56, 196, 118, '01 · INGESTION', 'Splits &amp; Lakehouse', 'Stratified CV isolation', 'HDFS / Hive / Pandas', true)}
  ${arr(244, 115, 272)}
  ${stage(272, 56, 196, 118, '02 · PREPROCESS', 'Features &amp; Balance', 'SMOTE inside CV folds', 'Augmentation &amp; scaling')}
  ${arr(468, 115, 496)}
  ${stage(496, 56, 196, 118, '03 · MODEL &amp; XAI', 'Training &amp; Attribution', 'CNN / YOLO / XGBoost', 'Grad-CAM &amp; TreeSHAP')}
  ${arr(692, 115, 720)}
  ${stage(720, 56, 192, 118, '04 · SERVING', 'Inference &amp; UI', 'FastAPI / Streamlit', 'Calibrated thresholds', true)}
  <text x="48" y="204" font-family="${F.mono}" font-size="10" fill="${C.muted}">IMPLEMENTED IN: SURFACE AI · PATIENT360 · EMI-INTELLIRISK · NEUROVISION</text>
`;
  writeSvg('architecture/ml-vision-workflow.svg', mlBody, 960, 230, 'ML and Computer Vision Architecture', 'Four-stage leakage-controlled machine learning and computer vision pipeline.');

  const iotBody = `
  <rect x="0.5" y="0.5" width="959" height="229" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="2">CHAPTER 06 // ARCHITECTURE II — FULL-STACK, CLOUD &amp; IOT-TO-CLOUD</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}">EDGE TO CLOUD</text>
  ${stage(48, 56, 196, 118, '01 · EDGE NODE', 'Embedded Hardware', 'ESP32 / Embedded C', 'UART / SPI / I2C buses', true)}
  ${arr(244, 115, 272)}
  ${stage(272, 56, 196, 118, '02 · TELEMETRY', 'M2M &amp; Gateways', 'Duty-cycled power', 'Resilient compression')}
  ${arr(468, 115, 496)}
  ${stage(496, 56, 196, 118, '03 · SERVICES', 'APIs &amp; Persistence', 'FastAPI / Node.js REST', 'PostgreSQL / SQLite WAL')}
  ${arr(692, 115, 720)}
  ${stage(720, 56, 192, 118, '04 · CLOUD &amp; UI', 'AWS &amp; Clients', 'React / TypeScript', 'AWS Amplify / EC2 / S3', true)}
  <text x="48" y="204" font-family="${F.mono}" font-size="10" fill="${C.muted}">IMPLEMENTED IN: DESIGN REG. 470097-001 · RELEASCOPE · SUPPORTSPHERE AI</text>
`;
  writeSvg('architecture/fullstack-cloud-iot.svg', iotBody, 960, 230, 'Full-Stack, Cloud, and IoT Architecture', 'End-to-end architecture from embedded sensors to cloud APIs and React clients.');

  // Signed Conclusion Colophon
  const sigB64 = fs.readFileSync(path.join(process.env.TEMP || '/tmp', 'signature-embed.png')).toString('base64');
  const colBody = `
  <rect x="0.5" y="0.5" width="959" height="179" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <line x1="48" y1="28" x2="912" y2="28" stroke="${C.border}" stroke-width="1" />
  <text x="48" y="58" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="2">CHAPTER 12 // SIGNED CONCLUSION</text>
  <text x="48" y="92" font-family="${F.serif}" font-size="22" font-style="italic" fill="${C.ink}">"Engineering is turning first principles into inspectable, reliable systems."</text>
  <text x="48" y="120" font-family="${F.mono}" font-size="10" fill="${C.muted}">NAVARI YASHWANTH REDDY · B.TECH DATA SCIENCE · WOXSEN UNIVERSITY · HYDERABAD</text>
  <image href="data:image/png;base64,${sigB64}" x="660" y="64" width="248" height="72" preserveAspectRatio="xMidYMid meet" />
  <line x1="48" y1="152" x2="912" y2="152" stroke="${C.border}" stroke-width="1" />
`;
  writeSvg('editorial/signed-colophon.svg', colBody, 960, 180, 'Signed Conclusion Colophon', 'Closing editorial colophon with authentic signature of Navari Yashwanth Reddy.');
}

buildCover();
buildJourney();
buildFoundation();
buildProjects();
buildArchitectureAndColophon();
