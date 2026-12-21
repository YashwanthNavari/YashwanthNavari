import fs from 'fs';
import path from 'path';

export const ROOT = process.cwd();
export const ASSETS = path.join(ROOT, 'assets');

export const C = {
  bg: '#F7F8FA',
  surface: '#FFFFFF',
  tint: '#EEF1F6',
  ink: '#151922',
  muted: '#667085',
  border: '#D9DEE7',
  accent: '#3457D5',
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
  // Conservative character width factor (0.54 * fontSize) to guarantee zero right-edge overflow
  const maxChars = Math.max(12, Math.floor(maxWidthPx / (fontSize * 0.54)));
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

export function writeSvg(rel, body, w, h, title, desc) {
  const full = path.join(ASSETS, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(title)}">
  <title>${esc(title)}</title>
  <desc>${esc(desc)}</desc>
  <rect width="${w}" height="${h}" fill="${C.bg}" />
  ${body}
</svg>\n`;
  fs.writeFileSync(full, svg, 'utf8');
  console.log('Generated:', rel, `(${w}x${h}, ${Buffer.byteLength(svg, 'utf8')} bytes)`);
}

export function atlasHeader(sectionNum, sectionTag, title, rightMeta = 'ENGINEERING ATLAS // 2026') {
  return `
  <rect x="0.5" y="0.5" width="959" height="__H__" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="2" x2="960" y2="2" stroke="${C.accent}" stroke-width="2" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.8">SECTION ${esc(sectionNum)} // ${esc(sectionTag)}</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}" letter-spacing="1.2">${esc(rightMeta)}</text>
  <line x1="48" y1="46" x2="912" y2="46" stroke="${C.border}" stroke-width="1" />
  <text x="48" y="80" font-family="${F.display}" font-size="24" font-weight="700" fill="${C.ink}">${esc(title)}</text>
  `;
}

function buildAllCore() {
  const avatarB64 = fs.readFileSync(path.join(ASSETS, 'identity/avatar-atlas.png')).toString('base64');
  const sigB64 = fs.readFileSync(path.join(process.env.TEMP || '/tmp', 'signature-atlas-embed.png')).toString('base64');

  // 00 — MASTER COVER (960x380)
  writeSvg('00-engineering-atlas-cover.svg', `
  <rect x="0.5" y="0.5" width="959" height="379" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <!-- Subtle architectural blueprint grid accents -->
  <line x1="48" y1="0" x2="48" y2="380" stroke="${C.border}" stroke-width="0.6" opacity="0.7" />
  <line x1="912" y1="0" x2="912" y2="380" stroke="${C.border}" stroke-width="0.6" opacity="0.7" />
  <line x1="0" y1="46" x2="960" y2="46" stroke="${C.border}" stroke-width="1" />
  <rect x="48" y="44" width="76" height="3" fill="${C.accent}" />

  <text x="64" y="30" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="2">ENGINEERING ATLAS · PORTFOLIO SPECIFICATION</text>
  <text x="896" y="30" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}" letter-spacing="1.5">REV 2026.12 · HYDERABAD</text>

  <!-- Small 64x64 Identity Mark + Large Display Name -->
  <rect x="64" y="70" width="66" height="66" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <image href="data:image/png;base64,${avatarB64}" x="65" y="71" width="64" height="64" />

  <text x="150" y="90" font-family="${F.mono}" font-size="10.5" fill="${C.accent}" letter-spacing="1.8">DATA SCIENCE · AI &amp; MACHINE LEARNING · SOFTWARE ENGINEERING</text>
  <text x="150" y="130" font-family="${F.display}" font-size="38" font-weight="700" fill="${C.ink}" letter-spacing="-0.5">Navari Yashwanth Reddy</text>

  <line x1="64" y1="158" x2="896" y2="158" stroke="${C.border}" stroke-width="1" />

  <!-- Thesis + Authentic Signature -->
  <text x="64" y="188" font-family="${F.body}" font-size="14" fill="${C.ink}">Architecting leakage-controlled machine learning systems, explainable computer vision</text>
  <text x="64" y="210" font-family="${F.body}" font-size="14" fill="${C.muted}">platforms, full-stack web software, AWS/Docker infrastructure, and registered IoT hardware.</text>

  <image href="data:image/png;base64,${sigB64}" x="644" y="170" width="248" height="68" preserveAspectRatio="xMidYMid meet" />
  <text x="892" y="252" text-anchor="end" font-family="${F.mono}" font-size="9" fill="${C.muted}" letter-spacing="1">AUTHENTIC SIGNATURE</text>

  <!-- 4-Cell Blueprint Metadata Bar -->
  <rect x="64" y="276" width="832" height="72" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <line x1="272" y1="276" x2="272" y2="348" stroke="${C.border}" stroke-width="1" />
  <line x1="480" y1="276" x2="480" y2="348" stroke="${C.border}" stroke-width="1" />
  <line x1="688" y1="276" x2="688" y2="348" stroke="${C.border}" stroke-width="1" />

  <text x="82" y="300" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">INSTITUTION</text>
  <text x="82" y="326" font-family="${F.label}" font-size="13.5" font-weight="700" fill="${C.ink}">Woxsen University</text>

  <text x="290" y="300" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">DEGREE PROGRAM</text>
  <text x="290" y="326" font-family="${F.label}" font-size="13.5" font-weight="700" fill="${C.ink}">B.Tech Data Science</text>

  <text x="498" y="300" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">DESIGN REGISTRATION</text>
  <text x="498" y="326" font-family="${F.label}" font-size="13.5" font-weight="700" fill="${C.accent}">GOI No. 470097-001</text>

  <text x="706" y="300" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">LOCATION</text>
  <text x="706" y="326" font-family="${F.label}" font-size="13.5" font-weight="700" fill="${C.ink}">Hyderabad, India</text>
`, 960, 380, 'Navari Yashwanth Reddy — Engineering Atlas Cover', 'Master cover for Navari Yashwanth Reddy, Data Science, AI/ML, and Software Engineering.');

  // 01 — ABOUT ME (960x310)
  const p1 = wrapLines('I am Navari Yashwanth Reddy, a B.Tech Data Science undergraduate at Woxsen University in Hyderabad, India. My engineering work connects applied machine learning, computer vision, full-stack software development, cloud infrastructure, and connected IoT hardware.', 520, 13.5);
  const p2 = wrapLines('Rather than treating models as isolated experiments, I build the complete engineering system around them: leakage-controlled data pipelines, Grad-CAM and TreeSHAP explainability, typed FastAPI and Express backends, SQLite WAL and PostgreSQL persistence, React and Next.js interfaces, and Dockerized AWS deployments.', 520, 13.5);
  writeSvg('01-about-me.svg', `
  <rect x="0.5" y="0.5" width="959" height="309" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="2" x2="960" y2="2" stroke="${C.accent}" stroke-width="2" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.8">SECTION 01 // ABOUT ME</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}">PROFESSIONAL PROFILE</text>
  <line x1="48" y1="46" x2="912" y2="46" stroke="${C.border}" stroke-width="1" />
  <text x="48" y="82" font-family="${F.display}" font-size="24" font-weight="700" fill="${C.ink}">Connecting Data Science, AI &amp; Systems Engineering</text>

  ${drawLines(p1, 48, 118, 21, F.body, 13.5, C.ink)}
  ${drawLines(p2, 48, 198, 21, F.body, 13.5, C.muted)}

  <!-- Right architectural summary panel -->
  <rect x="616" y="102" width="296" height="176" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <line x1="616" y1="102" x2="912" y2="102" stroke="${C.accent}" stroke-width="2" />
  <text x="636" y="130" font-family="${F.mono}" font-size="9.5" fill="${C.accent}" letter-spacing="1.2">CORE FOCUS</text>
  <text x="636" y="158" font-family="${F.label}" font-size="13" font-weight="600" fill="${C.ink}">· Explainable Computer Vision</text>
  <text x="636" y="184" font-family="${F.label}" font-size="13" font-weight="600" fill="${C.ink}">· Leakage-Controlled Tabular ML</text>
  <text x="636" y="210" font-family="${F.label}" font-size="13" font-weight="600" fill="${C.ink}">· Full-Stack TypeScript &amp; FastAPI</text>
  <text x="636" y="236" font-family="${F.label}" font-size="13" font-weight="600" fill="${C.ink}">· AWS, Docker &amp; CI/CD Assurance</text>
  <text x="636" y="262" font-family="${F.label}" font-size="13" font-weight="600" fill="${C.ink}">· Registered IoT Hardware Design</text>
`, 960, 310, 'About Navari Yashwanth Reddy', 'Professional introduction covering academic background, engineering focus, and systems orientation.');

  // 02 — ENGINEERING JOURNEY (960x350)
  const jStages = [
    { yr: '2023', title: 'B.Tech Foundations', sub: 'Woxsen University', desc: 'Began B.Tech in Data Science. Built fundamentals in programming, discrete logic, and analytical problem decomposition.' },
    { yr: '2024', title: 'Technical Depth', sub: '14 Verified Certifications', desc: 'Expanded into data structures, SQL databases, OOP design patterns, and ML across Duke, Alberta, UC Irvine, and NYU Tandon.' },
    { yr: '2025', title: 'IP & Applied ML', sub: 'GOI Design Reg. 470097-001', desc: 'Registered IoT Connectivity Device (Aug 2025) and built healthcare and agri-tech ML systems.' },
    { yr: '2026', title: 'Production Systems', sub: 'Internships & Hackathons', desc: 'Completed Innovexis and InAmigos internships; engineered Surface AI, Releascope, Patient360, and AI Clipping Studio.' },
  ];
  const jCols = jStages.map((s, i) => {
    const x = 48 + i * 220;
    const lines = wrapLines(s.desc, 176, 12);
    return `
  <g transform="translate(${x}, 116)">
    <circle cx="8" cy="0" r="5" fill="${C.surface}" stroke="${C.accent}" stroke-width="2" />
    <text x="22" y="4" font-family="${F.mono}" font-size="11" font-weight="700" fill="${C.accent}">${s.yr}</text>
    <rect x="0" y="20" width="204" height="190" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
    <text x="16" y="46" font-family="${F.display}" font-size="17" font-weight="700" fill="${C.ink}">${esc(s.title)}</text>
    <text x="16" y="66" font-family="${F.mono}" font-size="9.5" fill="${C.accent}">${esc(s.sub)}</text>
    <line x1="16" y1="80" x2="188" y2="80" stroke="${C.border}" stroke-width="1" />
    ${drawLines(lines, 16, 102, 17.5, F.body, 12, C.muted)}
  </g>`;
  }).join('');

  writeSvg('02-engineering-journey.svg', `
  <rect x="0.5" y="0.5" width="959" height="349" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="2" x2="960" y2="2" stroke="${C.accent}" stroke-width="2" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.8">SECTION 02 // ENGINEERING JOURNEY</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}">2023 — PRESENT</text>
  <line x1="48" y1="46" x2="912" y2="46" stroke="${C.border}" stroke-width="1" />
  <text x="48" y="80" font-family="${F.display}" font-size="24" font-weight="700" fill="${C.ink}">Chronological Progression: Fundamentals to Production</text>
  <line x1="48" y1="116" x2="912" y2="116" stroke="${C.border}" stroke-width="1" />
  ${jCols}
`, 960, 350, 'Engineering Journey Timeline', 'Verified milestones from 2023 B.Tech start to 2026 internships and systems engineering.');

  // 03 — WHAT I BUILD (960x450 — 2x3 architectural grid)
  const domains = [
    { n: '01', t: 'Data Science & Analytics', d: 'Reproducible EDA, feature engineering, Hadoop/Hive/PySpark pipelines, and strict inside-fold split isolation.' },
    { n: '02', t: 'AI & Machine Learning', d: 'Supervised classification, CNNs, transfer learning, SMOTE calibration, Grad-CAM, TreeSHAP, and reliability abstention.' },
    { n: '03', t: 'Full-Stack Engineering', d: 'React 18/19, Next.js 15, TypeScript, FastAPI, Express, JWT/RBAC, WebSockets, and SQLite WAL / PostgreSQL.' },
    { n: '04', t: 'Cloud & DevOps', d: 'AWS EC2, Amplify, S3, CloudWatch, Docker Compose, Caddy automatic HTTPS, and GitHub Actions CI/CD gates.' },
    { n: '05', t: 'IoT & Embedded Systems', d: 'ESP32, Arduino, Embedded C/C++, UART/SPI/I2C serial buses, duty-cycled power, and registered M2M hardware.' },
    { n: '06', t: 'Research & System Design', d: 'Empirical ablations, latency vs. accuracy benchmarking, and risk-calibrated multi-agent orchestration.' },
  ];
  const dBoxes = domains.map((dm, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 48 + col * 294, y = 104 + row * 164;
    const lines = wrapLines(dm.d, 244, 12);
    return `
  <g transform="translate(${x}, ${y})">
    <rect x="0" y="0" width="276" height="146" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
    <line x1="0" y1="0" x2="276" y2="0" stroke="${i === 1 || i === 3 ? C.accent : C.border}" stroke-width="2" />
    <text x="16" y="26" font-family="${F.mono}" font-size="10" fill="${C.accent}">DOMAIN ${dm.n}</text>
    <text x="16" y="50" font-family="${F.display}" font-size="16.5" font-weight="700" fill="${C.ink}">${esc(dm.t)}</text>
    <line x1="16" y1="62" x2="260" y2="62" stroke="${C.border}" stroke-width="1" />
    ${drawLines(lines, 16, 82, 17, F.body, 12, C.muted)}
  </g>`;
  }).join('');

  writeSvg('03-what-i-build.svg', `
  <rect x="0.5" y="0.5" width="959" height="449" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="2" x2="960" y2="2" stroke="${C.accent}" stroke-width="2" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.8">SECTION 03 // WHAT I BUILD &amp; HOW I ENGINEER</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}">06 ENGINEERING DOMAINS</text>
  <line x1="48" y1="46" x2="912" y2="46" stroke="${C.border}" stroke-width="1" />
  <text x="48" y="80" font-family="${F.display}" font-size="24" font-weight="700" fill="${C.ink}">Core Engineering Responsibilities Across the Stack</text>
  ${dBoxes}
`, 960, 450, 'What I Build and How I Engineer', 'Six engineering domains covering data science, AI/ML, full-stack, cloud/DevOps, IoT, and research.');

  // 04 — TECHNICAL EXPERTISE (960x540 — 13 categories)
  const skills = [
    ['PROGRAMMING LANGUAGES', 'Python, TypeScript, JavaScript, SQL, Java, Go, Embedded C/C++, Rust'],
    ['DATA SCIENCE', 'Pandas, NumPy, Exploratory Data Analysis, Feature Engineering, Apache Hadoop, Hive, PySpark'],
    ['MACHINE LEARNING', 'Scikit-Learn, LightGBM, XGBoost, SMOTE Calibration, Leakage-Controlled CV, TreeSHAP'],
    ['DEEP LEARNING', 'TensorFlow, Keras, PyTorch, Custom CNNs, Transfer Learning, Faster-Whisper, Silero VAD'],
    ['COMPUTER VISION', 'OpenCV, EfficientNetB0, YOLO Object Detection, Grad-CAM Spatial Explainability, FER-2013'],
    ['FRONTEND DEVELOPMENT', 'React 18 / 19, Next.js 15, Vite, Tailwind CSS, Streamlit, HTML5 / CSS3, Tauri v2'],
    ['BACKEND DEVELOPMENT', 'FastAPI, Flask, Node.js, Express.js, REST APIs, WebSockets, JWT / Bcrypt / RBAC'],
    ['DATABASES', 'PostgreSQL, MySQL, SQLite (WAL Mode), MongoDB, Redis, FAISS Vector Store'],
    ['CLOUD', 'AWS EC2, AWS Amplify, AWS S3 (AES256), AWS CloudWatch, Vercel, GitHub Pages'],
    ['DEVOPS', 'Docker, Docker Compose, Caddy Automatic HTTPS, GitHub Actions, Vitest, MLflow, Linux'],
    ['IOT', 'ESP32, Arduino, UART / SPI / I2C Serial Buses, Duty-Cycled Power, M2M Telemetry'],
    ['SOFTWARE ARCHITECTURE', 'Microservices, Deterministic Policy Gates, Multi-Model Consensus, Audit Logging'],
    ['DEVELOPMENT TOOLS', 'Git, GitHub, VS Code, Postman, OpenAPI / Swagger, Jupyter Notebook'],
  ];
  const sRows = skills.map(([k, v], i) => `
  <g transform="translate(48, ${102 + i * 32})">
    <line x1="0" y1="0" x2="864" y2="0" stroke="${C.border}" stroke-width="1" />
    <text x="0" y="21" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">${esc(k)}</text>
    <text x="236" y="21" font-family="${F.body}" font-size="12.5" fill="${C.ink}">${esc(v)}</text>
  </g>`).join('');

  writeSvg('04-technical-expertise.svg', `
  <rect x="0.5" y="0.5" width="959" height="539" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="2" x2="960" y2="2" stroke="${C.accent}" stroke-width="2" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.8">SECTION 04 // TECHNICAL EXPERTISE</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}">VERIFIED TECHNOLOGIES</text>
  <line x1="48" y1="46" x2="912" y2="46" stroke="${C.border}" stroke-width="1" />
  <text x="48" y="80" font-family="${F.display}" font-size="24" font-weight="700" fill="${C.ink}">Verified Stack Across 13 Engineering Layers</text>
  ${sRows}
  <line x1="48" y1="518" x2="912" y2="518" stroke="${C.border}" stroke-width="1" />
`, 960, 540, 'Technical Expertise Matrix', 'Thirteen-category verified technology matrix.');

  // 05 — PROJECT PORTFOLIO INDEX (960x450)
  const idxItems = [
    ['01', 'Surface AI', 'INDUSTRIAL VISION · XAI', '98.89% NEU-CLS steel defect classification, Grad-CAM, Reliability Engine'],
    ['02', 'Releascope', 'DEVOPS · AWS CLOUD', '47-rule CI/CD failure analyzer, 528/528 Vitest, EC2/Caddy/S3/CloudWatch'],
    ['03', 'AI Clipping Studio', 'SPEECH AI · FULL-STACK', 'Faster-Whisper, Silero VAD, word timestamps, 7-factor highlight scoring'],
    ['04', 'Patient360', 'BIG DATA · CLINICAL ML', '101,766 encounters on Hadoop/Hive/PySpark + XGBoost + SHAP'],
    ['05', 'Smart Bin System', 'TIME-SERIES ML · IOT', '876,000 hourly observations, 100 bins, 24-hour XGBoost forecasting'],
    ['06', 'AgriSathi', 'AGRI-TECH · FULL-STACK', 'Crop & pathology ML with Express, SQLite WAL, JWT, and OpenAPI docs'],
    ['07', 'SupportSphere AI', 'MULTI-AGENT GENAI', '6-agent customer support OS with FAISS RAG and WebSocket streaming'],
    ['08', 'EMI-IntelliRisk', 'FINTECH ML · XAI', 'LightGBM credit risk across 404,800 records with TreeSHAP and MLflow'],
    ['09', 'NeuroVision & DeepFER', 'REAL-TIME VISION', 'Custom YOLO object detection and FER-2013 facial emotion CNN'],
    ['10', 'DeveloperZip', 'NATIVE DESKTOP TOOLING', 'Tauri v2 + Rust AST/dependency-aware codebase packager'],
  ];
  const idxRows = idxItems.map(([n, name, cat, desc], i) => `
  <g transform="translate(48, ${102 + i * 33})">
    <line x1="0" y1="0" x2="864" y2="0" stroke="${C.border}" stroke-width="1" />
    <text x="0" y="22" font-family="${F.mono}" font-size="10.5" font-weight="700" fill="${C.accent}">${n}</text>
    <text x="36" y="22" font-family="${F.display}" font-size="15" font-weight="700" fill="${C.ink}">${esc(name)}</text>
    <text x="230" y="22" font-family="${F.mono}" font-size="9" fill="${C.muted}">${esc(cat)}</text>
    <text x="415" y="22" font-family="${F.body}" font-size="12" fill="${C.ink}">${esc(desc)}</text>
  </g>`).join('');

  writeSvg('05-project-portfolio-index.svg', `
  <rect x="0.5" y="0.5" width="959" height="449" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="2" x2="960" y2="2" stroke="${C.accent}" stroke-width="2" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.8">SECTION 05 // FLAGSHIP PROJECT INDEX</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}">10 SELECTED SYSTEMS</text>
  <line x1="48" y1="46" x2="912" y2="46" stroke="${C.border}" stroke-width="1" />
  <text x="48" y="80" font-family="${F.display}" font-size="24" font-weight="700" fill="${C.ink}">Curated Engineering Portfolio Index</text>
  ${idxRows}
  <line x1="48" y1="432" x2="912" y2="432" stroke="${C.border}" stroke-width="1" />
`, 960, 450, 'Flagship Project Index', 'Overview index of 10 selected engineering projects.');

  // 23 — PROFESSIONAL EXPERIENCE (960x310)
  writeSvg('23-professional-experience.svg', `
  <rect x="0.5" y="0.5" width="959" height="309" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="2" x2="960" y2="2" stroke="${C.accent}" stroke-width="2" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.8">SECTION 08 // PROFESSIONAL EXPERIENCE</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}">VERIFIED INTERNSHIPS</text>
  <line x1="48" y1="46" x2="912" y2="46" stroke="${C.border}" stroke-width="1" />
  <text x="48" y="80" font-family="${F.display}" font-size="24" font-weight="700" fill="${C.ink}">Industry Internships &amp; Applied Delivery</text>

  <!-- Innovexis -->
  <rect x="48" y="102" width="420" height="182" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <line x1="48" y1="102" x2="468" y2="102" stroke="${C.accent}" stroke-width="2" />
  <text x="68" y="128" font-family="${F.mono}" font-size="9.5" fill="${C.accent}">01 JUL 2026 – 01 OCT 2026 · REMOTE</text>
  <text x="68" y="156" font-family="${F.display}" font-size="20" font-weight="700" fill="${C.ink}">Data Science with Gen AI Intern</text>
  <text x="68" y="176" font-family="${F.label}" font-size="12.5" font-weight="600" fill="${C.muted}">Innovexis Pvt. Ltd. · Completion Cert. + LOR</text>
  <line x1="68" y1="190" x2="448" y2="190" stroke="${C.border}" stroke-width="1" />
  ${drawLines(wrapLines('Built machine learning and deep learning pipelines, LLM-integrated workflows, and Python AI applications over a 3-month verified internship.', 376, 12), 68, 212, 18, F.body, 12, C.ink)}

  <!-- InAmigos -->
  <rect x="492" y="102" width="420" height="182" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <line x1="492" y1="102" x2="912" y2="102" stroke="${C.border}" stroke-width="2" />
  <text x="512" y="128" font-family="${F.mono}" font-size="9.5" fill="${C.accent}">23 JUN 2026 – 06 JUL 2026 · VERIFIED</text>
  <text x="512" y="156" font-family="${F.display}" font-size="20" font-weight="700" fill="${C.ink}">AI Web Development Intern</text>
  <text x="512" y="176" font-family="${F.label}" font-size="12.5" font-weight="600" fill="${C.muted}">InAmigos Foundation (IAF) · Verified Certificate</text>
  <line x1="512" y1="190" x2="892" y2="190" stroke="${C.border}" stroke-width="1" />
  ${drawLines(wrapLines('Engineered responsive React and JavaScript frontend interfaces, integrated REST APIs, and delivered AI-assisted web features.', 376, 12), 512, 212, 18, F.body, 12, C.ink)}
`, 960, 310, 'Professional Experience', 'Verified internships at Innovexis and InAmigos Foundation.');

  // 24 — INNOVATION & PATENT (960x240)
  writeSvg('24-innovation-patent.svg', `
  <rect x="0.5" y="0.5" width="959" height="239" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <rect x="24" y="24" width="912" height="192" fill="${C.surface}" stroke="${C.ink}" stroke-width="1" />
  <line x1="24" y1="24" x2="936" y2="24" stroke="${C.accent}" stroke-width="3" />
  <text x="56" y="58" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.8">SECTION 09 // INNOVATION &amp; INTELLECTUAL PROPERTY</text>
  <text x="56" y="94" font-family="${F.display}" font-size="28" font-weight="700" fill="${C.ink}">IoT Connectivity Device — Registered Design</text>
  <text x="56" y="120" font-family="${F.body}" font-size="13" fill="${C.muted}">Formally registered industrial design bridging edge sensor telemetry, serial bus hardware, and M2M communication.</text>
  <line x1="56" y1="140" x2="904" y2="140" stroke="${C.border}" stroke-width="1" />
  <text x="56" y="164" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">DESIGN REGISTRATION NO.</text>
  <text x="56" y="190" font-family="${F.mono}" font-size="18" font-weight="700" fill="${C.accent}">470097-001</text>
  <text x="310" y="164" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">ISSUING AUTHORITY</text>
  <text x="310" y="190" font-family="${F.label}" font-size="14" font-weight="600" fill="${C.ink}">Intellectual Property Office, Govt. of India</text>
  <text x="700" y="164" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">REGISTRATION DATE</text>
  <text x="700" y="190" font-family="${F.label}" font-size="14" font-weight="600" fill="${C.ink}">August 2025</text>
`, 960, 240, 'Innovation and Patent Registration 470097-001', 'Government of India Design Registration No. 470097-001 for IoT Connectivity Device.');

  // 25 — RESEARCH & PUBLICATIONS (960x260)
  writeSvg('25-research-publications.svg', `
  <rect x="0.5" y="0.5" width="959" height="259" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="2" x2="960" y2="2" stroke="${C.accent}" stroke-width="2" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.8">SECTION 10 // RESEARCH &amp; PUBLICATIONS</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}">EMPIRICAL &amp; MANUSCRIPT WORK</text>
  <line x1="48" y1="46" x2="912" y2="46" stroke="${C.border}" stroke-width="1" />

  <rect x="48" y="68" width="864" height="164" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <line x1="48" y1="68" x2="912" y2="68" stroke="${C.accent}" stroke-width="2" />
  <text x="68" y="94" font-family="${F.mono}" font-size="9.5" fill="${C.accent}" letter-spacing="1.2">ACCEPTED MANUSCRIPT · AWAITING PUBLICATION</text>
  <text x="68" y="122" font-family="${F.display}" font-size="22" font-weight="700" fill="${C.ink}">Risk-Calibrated Adaptive Multi-Agent Orchestration</text>
  <line x1="68" y1="136" x2="892" y2="136" stroke="${C.border}" stroke-width="1" />
  ${drawLines(wrapLines('Investigates adaptive orchestration policies that calibrate multi-agent routing and execution against estimated task risk, addressing compounding upstream errors in tool-augmented LLM workflows. Status: Accepted manuscript (not yet published).', 800, 12.5), 68, 160, 19, F.body, 12.5, C.muted)}
  <text x="68" y="216" font-family="${F.mono}" font-size="10" fill="${C.ink}">APPLIED EMPIRICAL STUDIES: SURFACE AI (NEU-CLS BENCHMARK) · PATIENT360 (LEAKAGE-CONTROLLED CLINICAL ML)</text>
`, 960, 260, 'Research and Publications', 'Accepted manuscript on Risk-Calibrated Adaptive Multi-Agent Orchestration and empirical studies.');

  // 26 — HACKATHONS & ACHIEVEMENTS (960x260)
  writeSvg('26-hackathons-achievements.svg', `
  <rect x="0.5" y="0.5" width="959" height="259" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="2" x2="960" y2="2" stroke="${C.accent}" stroke-width="2" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.8">SECTION 11 // HACKATHONS &amp; TECHNICAL EVENTS</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}">VERIFIED PARTICIPATION</text>
  <line x1="48" y1="46" x2="912" y2="46" stroke="${C.border}" stroke-width="1" />
  <text x="48" y="80" font-family="${F.display}" font-size="24" font-weight="700" fill="${C.ink}">Collaborative Sprints &amp; Engineering Builds</text>

  <rect x="48" y="102" width="276" height="132" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <text x="64" y="126" font-family="${F.mono}" font-size="9" fill="${C.accent}">HACKINDIA · SEP 15, 2026</text>
  <text x="64" y="148" font-family="${F.display}" font-size="16" font-weight="700" fill="${C.ink}">Cloudinary AI Hackathon</text>
  ${drawLines(wrapLines('Team Build Bros: built and deployed SecureFlow AI for AI media tagging, moderation, and optimization.', 240, 11.5), 64, 172, 16, F.body, 11.5, C.muted)}

  <rect x="342" y="102" width="276" height="132" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <text x="358" y="126" font-family="${F.mono}" font-size="9" fill="${C.accent}">WEMAKEDEVS × AWS · SEP 20, 2026</text>
  <text x="358" y="148" font-family="${F.display}" font-size="16" font-weight="700" fill="${C.ink}">First Commit — Bharat Builds</text>
  ${drawLines(wrapLines('Event 01 participant: hands-on collaborative cloud and AI prototyping.', 240, 11.5), 358, 172, 16, F.body, 11.5, C.muted)}

  <rect x="636" y="102" width="276" height="132" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <text x="652" y="126" font-family="${F.mono}" font-size="9" fill="${C.accent}">RELEASCOPE VALIDATION · 2026</text>
  <text x="652" y="148" font-family="${F.display}" font-size="16" font-weight="700" fill="${C.ink}">Winter Hacks Scenario</text>
  ${drawLines(wrapLines('Engineered deterministic CI/CD failure validation for winter-relief-dispatch regression testing.', 240, 11.5), 652, 172, 16, F.body, 11.5, C.muted)}
`, 960, 260, 'Hackathons and Technical Events', 'Verified hackathon participation and scenario builds.');

  // 27 — CERTIFICATIONS (960x320)
  writeSvg('27-certifications.svg', `
  <rect x="0.5" y="0.5" width="959" height="319" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="2" x2="960" y2="2" stroke="${C.accent}" stroke-width="2" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.8">SECTION 12 // VERIFIED CERTIFICATIONS (14 CREDENTIALS)</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}">COURSERA · HACKERRANK</text>
  <line x1="48" y1="46" x2="912" y2="46" stroke="${C.border}" stroke-width="1" />
  <text x="48" y="80" font-family="${F.display}" font-size="24" font-weight="700" fill="${C.ink}">Academic &amp; Technical Credentials by Domain</text>

  <rect x="48" y="102" width="420" height="92" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <text x="64" y="124" font-family="${F.mono}" font-size="9.5" fill="${C.accent}">SOFTWARE &amp; ALGORITHMS</text>
  <text x="64" y="146" font-family="${F.body}" font-size="12" fill="${C.ink}">· Duke University — Java Programming &amp; Problem Solving</text>
  <text x="64" y="164" font-family="${F.body}" font-size="12" fill="${C.ink}">· Univ. of Alberta — Object-Oriented Design &amp; Patterns</text>
  <text x="64" y="182" font-family="${F.body}" font-size="12" fill="${C.ink}">· Packt — DSA in Python · HackerRank — React &amp; Go</text>

  <rect x="492" y="102" width="420" height="92" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <text x="508" y="124" font-family="${F.mono}" font-size="9.5" fill="${C.accent}">IOT &amp; EMBEDDED SYSTEMS</text>
  <text x="508" y="146" font-family="${F.body}" font-size="12" fill="${C.ink}">· UC Irvine — The Arduino Platform &amp; C Programming</text>
  <text x="508" y="164" font-family="${F.body}" font-size="12" fill="${C.ink}">· UC Irvine — Interfacing with Arduino Microcontroller</text>
  <text x="508" y="182" font-family="${F.body}" font-size="12" fill="${C.muted}">Embedded C, GPIO, UART/SPI/I2C hardware buses</text>

  <rect x="48" y="208" width="420" height="90" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <text x="64" y="230" font-family="${F.mono}" font-size="9.5" fill="${C.accent}">SECURITY &amp; EMERGING SYSTEMS</text>
  <text x="64" y="252" font-family="${F.body}" font-size="12" fill="${C.ink}">· NYU Tandon — Cyber Attacks &amp; Defensive Systems</text>
  <text x="64" y="270" font-family="${F.body}" font-size="12" fill="${C.ink}">· Fractal Analytics — Quantum Computing For Everyone</text>
  <text x="64" y="288" font-family="${F.body}" font-size="12" fill="${C.ink}">· Technion — Nanotechnology and Nanosensors</text>

  <rect x="492" y="208" width="420" height="90" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <text x="508" y="230" font-family="${F.mono}" font-size="9.5" fill="${C.accent}">COMMUNICATION &amp; CLOUD EXPOSURE</text>
  <text x="508" y="252" font-family="${F.body}" font-size="12" fill="${C.ink}">· Georgia Tech — Professional Technical Communications</text>
  <text x="508" y="270" font-family="${F.body}" font-size="12" fill="${C.muted}">Plus applied AWS &amp; AI project credentials (14 total)</text>
`, 960, 320, 'Verified Certifications', '14 verified certifications grouped by engineering domain.');

  // 34 — PROFESSIONAL PROFILES HEADER (960x100) + 5 Clickable Buttons
  writeSvg('34-professional-profiles.svg', `
  <rect x="0.5" y="0.5" width="959" height="99" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="2" x2="960" y2="2" stroke="${C.accent}" stroke-width="2" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.8">SECTION 14 // PROFESSIONAL PROFILES</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}">VERIFIED DESTINATIONS</text>
  <text x="48" y="72" font-family="${F.display}" font-size="24" font-weight="700" fill="${C.ink}">Connect &amp; Inspect Live Engineering Work</text>
`, 960, 100, 'Professional Profiles', 'Header for clickable professional profile links.');

  const profiles = [
    ['btn-profile-portfolio.svg', 'PORTFOLIO', 'navariyashwanthreddy.vercel.app'],
    ['btn-profile-linkedin.svg', 'LINKEDIN', 'in/navari-yashwanth-reddy'],
    ['btn-profile-github.svg', 'GITHUB', 'github.com/YashwanthNavari'],
    ['btn-profile-hackindia.svg', 'HACKINDIA', 'navari_yashwanth_reddy'],
    ['btn-profile-wemakedevs.svg', 'WEMAKEDEVS', 'wemakedevs.org/yashwanthreddy'],
  ];
  for (const [fn, label, sub] of profiles) {
    writeSvg(`buttons/${fn}`, `
  <rect x="0.5" y="0.5" width="183" height="55" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="1" x2="184" y2="1" stroke="${C.accent}" stroke-width="2" />
  <text x="14" y="23" font-family="${F.mono}" font-size="10" font-weight="700" fill="${C.accent}" letter-spacing="1">${esc(label)}</text>
  <text x="14" y="42" font-family="${F.mono}" font-size="8.5" fill="${C.ink}">${esc(sub)}</text>
`, 184, 56, label, `Clickable button for ${label}`);
  }

  // Clickable Project Action Buttons
  const pBtns = [
    ['btn-source-code.svg', 'SOURCE CODE', 'View Repository ->', C.ink],
    ['btn-live-demo.svg', 'LIVE DEMO', 'Open Deployment ->', C.accent],
    ['btn-health-api.svg', 'HEALTH API', 'Inspect Endpoint ->', C.ink],
  ];
  for (const [fn, top, sub, col] of pBtns) {
    writeSvg(`buttons/${fn}`, `
  <rect x="0.5" y="0.5" width="219" height="45" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="1" x2="220" y2="1" stroke="${col}" stroke-width="2" />
  <text x="14" y="20" font-family="${F.mono}" font-size="9.5" font-weight="700" fill="${col}" letter-spacing="1">${esc(top)}</text>
  <text x="14" y="36" font-family="${F.label}" font-size="11.5" fill="${C.muted}">${esc(sub)}</text>
`, 220, 46, top, `Button for ${top}`);
  }

  // 35 — SIGNED CONCLUSION (960x180)
  writeSvg('35-signed-conclusion.svg', `
  <rect x="0.5" y="0.5" width="959" height="179" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="2" x2="960" y2="2" stroke="${C.accent}" stroke-width="2" />
  <text x="48" y="36" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.8">SECTION 15 // SIGNED CONCLUSION</text>
  <text x="48" y="78" font-family="${F.serif}" font-size="22" font-style="italic" fill="${C.ink}">"Continuing to build inspectable ML, vision, and cloud-backed software systems."</text>
  <text x="48" y="112" font-family="${F.mono}" font-size="10" fill="${C.muted}">NAVARI YASHWANTH REDDY · B.TECH DATA SCIENCE · WOXSEN UNIVERSITY · HYDERABAD, INDIA</text>
  <text x="48" y="134" font-family="${F.mono}" font-size="9.5" fill="${C.accent}">EMAIL: EKOMOTSU@GMAIL.COM · GOI DESIGN REG. 470097-001</text>
  <image href="data:image/png;base64,${sigB64}" x="660" y="56" width="252" height="72" preserveAspectRatio="xMidYMid meet" />
  <line x1="48" y1="156" x2="912" y2="156" stroke="${C.border}" stroke-width="1" />
`, 960, 180, 'Signed Conclusion', 'Closing editorial block with authentic signature of Navari Yashwanth Reddy.');
}

buildAllCore();
