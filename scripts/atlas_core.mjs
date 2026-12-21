import fs from 'fs';
import path from 'path';
import { C, F, ASSETS, esc, wrapLines, drawLines, icon, tagRow, sectionFrame, writeSvg } from './atlas_design_system.mjs';

function buildCore() {
  // 01 — ABOUT ME (960x350)
  const p1 = wrapLines('I am Navari Yashwanth Reddy, a B.Tech Data Science undergraduate at Woxsen University in Hyderabad, India. My engineering work connects applied machine learning, computer vision, full-stack software development, cloud infrastructure, and connected IoT hardware.', 500, 13.5);
  const p2 = wrapLines('Rather than treating models as isolated experiments, I build the complete engineering system around them: leakage-controlled data pipelines, Grad-CAM and TreeSHAP explainability, typed FastAPI and Express backends, SQLite WAL and PostgreSQL persistence, React and Next.js interfaces, and Dockerized AWS deployments.', 500, 13.5);
  const p2Y = 156 + p1.length * 20 + 12;

  writeSvg('01-about-me.svg', `
  ${sectionFrame(960, 350, '01', 'ABOUT ME', 'Connecting Data Science, AI & Systems Engineering', 'First-principles engineering from data pipelines to deployed software and hardware.')}
  <rect x="48" y="128" width="540" height="196" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  ${drawLines(p1, 68, 156, 20, F.body, 13, C.ink)}
  ${drawLines(p2, 68, p2Y, 20, F.body, 13, C.muted)}

  <rect x="608" y="128" width="304" height="196" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <line x1="608" y1="128" x2="912" y2="128" stroke="${C.accent}" stroke-width="2" />
  <text x="628" y="154" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">ENGINEERING DISCIPLINES</text>
  ${icon('vision', 628, 172, C.accent)}<text x="656" y="186" font-family="${F.label}" font-size="12.5" font-weight="600" fill="${C.ink}">Explainable Computer Vision</text>
  ${icon('data', 628, 202, C.accent)}<text x="656" y="216" font-family="${F.label}" font-size="12.5" font-weight="600" fill="${C.ink}">Leakage-Controlled Tabular ML</text>
  ${icon('frontend', 628, 232, C.accent)}<text x="656" y="246" font-family="${F.label}" font-size="12.5" font-weight="600" fill="${C.ink}">Full-Stack TypeScript &amp; FastAPI</text>
  ${icon('cloud', 628, 262, C.accent)}<text x="656" y="276" font-family="${F.label}" font-size="12.5" font-weight="600" fill="${C.ink}">AWS, Docker &amp; CI/CD Assurance</text>
  ${icon('iot', 628, 292, C.accent)}<text x="656" y="306" font-family="${F.label}" font-size="12.5" font-weight="600" fill="${C.ink}">Registered IoT Hardware Design</text>
`, 960, 350, 'About Navari Yashwanth Reddy', 'Professional introduction covering academic background and systems engineering.');

  // 02 — ENGINEERING JOURNEY (960x390 — Vertical Editorial Chapters)
  const stages = [
    { yr: '2023', ic: 'research', title: 'B.Tech Foundations', sub: 'Woxsen University · Data Science', desc: 'Started B.Tech in Data Science. Built foundations in programming, discrete logic, and structured problem decomposition.' },
    { yr: '2024', ic: 'database', title: 'Technical Depth', sub: '14 Verified Certifications', desc: 'Expanded into data structures, SQL databases, OOP patterns, and ML across Duke, Alberta, UC Irvine, and NYU Tandon.' },
    { yr: '2025', ic: 'iot', title: 'IP & Applied ML', sub: 'GOI Design Reg. 470097-001', desc: 'Registered IoT Connectivity Device (Aug 2025) and engineered healthcare and agri-tech ML systems.' },
    { yr: '2026', ic: 'cloud', title: 'Production Systems', sub: 'Innovexis · InAmigos · AWS', desc: 'Completed Data Science/GenAI and AI Web internships; delivered Surface AI, Releascope, Patient360, and AI Clipping Studio.' },
  ];
  const stCards = stages.map((s, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 48 + col * 442, y = 128 + row * 124;
    const lines = wrapLines(s.desc, 326, 12);
    return `
  <g transform="translate(${x}, ${y})">
    <rect x="0" y="0" width="422" height="108" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
    <rect x="0" y="0" width="4" height="108" rx="2" fill="${i >= 2 ? C.accent : C.border}" />
    <rect x="18" y="16" width="52" height="22" rx="4" fill="${C.tintBlue}" />
    <text x="44" y="30.5" text-anchor="middle" font-family="${F.mono}" font-size="10.5" font-weight="700" fill="${C.accent}">${s.yr}</text>
    ${icon(s.ic, 80, 18, C.accent)}
    <text x="106" y="31" font-family="${F.display}" font-size="16" font-weight="700" fill="${C.ink}">${esc(s.title)}</text>
    <text x="18" y="52" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">${esc(s.sub)}</text>
    ${drawLines(lines, 18, 72, 16, F.body, 11.8, C.ink)}
  </g>`;
  }).join('');

  writeSvg('02-engineering-journey.svg', `
  ${sectionFrame(960, 390, '02', 'ENGINEERING JOURNEY', 'Progression from Foundations to Production Systems', 'Verified academic, intellectual property, and industry milestones (2023–2026).')}
  ${stCards}
`, 960, 390, 'Engineering Journey', 'Chronological progression from 2023 to 2026.');

  // 03 — WHAT I BUILD (960x470)
  const domains = [
    { ic: 'data', t: 'Data Science & Analytics', d: 'Reproducible EDA, feature engineering, Hadoop/Hive/PySpark pipelines, and inside-fold split isolation.' },
    { ic: 'ai', t: 'AI & Machine Learning', d: 'Supervised classification, CNNs, transfer learning, SMOTE calibration, Grad-CAM, TreeSHAP, and abstention.' },
    { ic: 'frontend', t: 'Full-Stack Engineering', d: 'React 18/19, Next.js 15, TypeScript, FastAPI, Express, JWT/RBAC, WebSockets, and SQLite WAL / PostgreSQL.' },
    { ic: 'cloud', t: 'Cloud & DevOps', d: 'AWS EC2, Amplify, S3, CloudWatch, Docker Compose, Caddy automatic HTTPS, and GitHub Actions CI/CD.' },
    { ic: 'iot', t: 'IoT & Embedded Systems', d: 'ESP32, Arduino, Embedded C/C++, UART/SPI/I2C serial buses, duty-cycled power, and M2M hardware.' },
    { ic: 'research', t: 'Research & System Design', d: 'Empirical ablations, latency vs. accuracy benchmarking, and risk-calibrated multi-agent orchestration.' },
  ];
  const dCards = domains.map((dm, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 48 + col * 294, y = 128 + row * 162;
    const lines = wrapLines(dm.d, 240, 12);
    return `
  <g transform="translate(${x}, ${y})">
    <rect x="0" y="0" width="276" height="146" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
    <line x1="0" y1="0" x2="276" y2="0" stroke="${i === 1 || i === 3 ? C.accent : C.border}" stroke-width="2" />
    <rect x="16" y="16" width="30" height="30" rx="5" fill="${C.tintBlue}" />
    ${icon(dm.ic, 22, 22, C.accent)}
    <text x="56" y="36" font-family="${F.display}" font-size="15" font-weight="700" fill="${C.ink}">${esc(dm.t)}</text>
    <line x1="16" y1="58" x2="260" y2="58" stroke="${C.border}" stroke-width="1" />
    ${drawLines(lines, 16, 78, 17, F.body, 11.8, C.muted)}
  </g>`;
  }).join('');

  writeSvg('03-what-i-build.svg', `
  ${sectionFrame(960, 470, '03', 'WHAT I BUILD & HOW I ENGINEER', 'Six Core Engineering Domains', 'End-to-end execution across data, intelligence, software, cloud, hardware, and research.')}
  ${dCards}
`, 960, 470, 'What I Build', 'Six engineering domains.');

  // 04 — TECHNICAL EXPERTISE (960x530 — Grouped Panels with Tag Chips)
  const techGroups = [
    { ic: 'backend', title: 'Languages & Backend', x: 48, y: 128, w: 422, h: 118, tags: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Java', 'Go', 'Embedded C', 'Rust', 'FastAPI', 'Express'] },
    { ic: 'ai', title: 'AI, ML & Computer Vision', x: 490, y: 128, w: 422, h: 118, tags: ['TensorFlow', 'PyTorch', 'Scikit-Learn', 'LightGBM', 'XGBoost', 'OpenCV', 'YOLO', 'Grad-CAM', 'TreeSHAP', 'Faster-Whisper'] },
    { ic: 'frontend', title: 'Frontend & Databases', x: 48, y: 260, w: 422, h: 118, tags: ['React 18/19', 'Next.js 15', 'Vite', 'Tailwind', 'Tauri v2', 'PostgreSQL', 'SQLite WAL', 'MySQL', 'FAISS', 'MongoDB'] },
    { ic: 'cloud', title: 'Cloud, DevOps & Big Data', x: 490, y: 260, w: 422, h: 118, tags: ['AWS EC2', 'AWS Amplify', 'AWS S3', 'CloudWatch', 'Docker', 'Caddy HTTPS', 'GitHub Actions', 'Vitest', 'Hadoop', 'PySpark'] },
    { ic: 'iot', title: 'IoT, Embedded & Tooling', x: 48, y: 392, w: 864, h: 110, tags: ['ESP32', 'Arduino', 'UART / SPI / I2C', 'M2M Telemetry', 'JWT / Bcrypt / RBAC', 'OpenAPI / Swagger', 'MLflow', 'Linux / Bash', 'Git'] },
  ];

  const tPanels = techGroups.map((g) => {
    const tr = tagRow(g.tags.map((t, idx) => ({ label: t, accent: idx < 2 })), g.x + 18, g.y + 50, g.x + g.w - 18, 6);
    return `
  <g>
    <rect x="${g.x}" y="${g.y}" width="${g.w}" height="${g.h}" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
    ${icon(g.ic, g.x + 16, g.y + 16, C.accent)}
    <text x="${g.x + 42}" y="${g.y + 30}" font-family="${F.display}" font-size="15.5" font-weight="700" fill="${C.ink}">${esc(g.title)}</text>
    <line x1="${g.x + 16}" y1="${g.y + 42}" x2="${g.x + g.w - 16}" y2="${g.y + 42}" stroke="${C.border}" stroke-width="0.8" />
    ${tr.svg}
  </g>`;
  }).join('');

  writeSvg('04-technical-expertise.svg', `
  ${sectionFrame(960, 530, '04', 'TECHNICAL EXPERTISE', 'Verified Technology Stack', 'Organized by architectural layer — strictly verified across repositories and deployments.')}
  ${tPanels}
`, 960, 530, 'Technical Expertise', 'Grouped technology panels across all engineering layers.');

  // 05 — PROJECT PORTFOLIO INDEX (960x480)
  const idxItems = [
    ['01', 'Surface AI', 'VISION · XAI', '98.89% NEU-CLS steel defect classification, Grad-CAM, Reliability Engine'],
    ['02', 'Releascope', 'DEVOPS · AWS', '47-rule CI/CD failure analyzer, 528/528 Vitest, EC2/Caddy/S3/CloudWatch'],
    ['03', 'AI Clipping Studio', 'SPEECH AI', 'Faster-Whisper, Silero VAD, word timestamps, 7-factor highlight scoring'],
    ['04', 'Patient360', 'BIG DATA · ML', '101,766 encounters on Hadoop/Hive/PySpark + XGBoost + SHAP'],
    ['05', 'Smart Bin System', 'TIME-SERIES', '876,000 hourly observations, 100 bins, 24-hour XGBoost forecasting'],
    ['06', 'AgriSathi', 'AGRI-TECH', 'Crop & pathology ML with Express, SQLite WAL, JWT, and OpenAPI docs'],
    ['07', 'SupportSphere AI', 'GENAI · RAG', '6-agent customer support OS with FAISS RAG and WebSocket streaming'],
    ['08', 'EMI-IntelliRisk', 'FINTECH · XAI', 'LightGBM credit risk across 404,800 records with TreeSHAP and MLflow'],
    ['09', 'NeuroVision & DeepFER', 'VISION', 'Custom YOLO object detection and FER-2013 facial emotion CNN'],
    ['10', 'DeveloperZip', 'DESKTOP', 'Tauri v2 + Rust AST/dependency-aware codebase packager'],
  ];
  const idxRows = idxItems.map(([n, name, cat, desc], i) => {
    const y = 128 + i * 33;
    return `
  <g transform="translate(48, ${y})">
    <rect x="0" y="0" width="864" height="29" rx="4" fill="${i % 2 === 0 ? C.surface : C.bg}" stroke="${C.border}" stroke-width="0.6" />
    <text x="14" y="18.5" font-family="${F.mono}" font-size="10" font-weight="700" fill="${C.accent}">${n}</text>
    <text x="48" y="18.5" font-family="${F.display}" font-size="13.5" font-weight="700" fill="${C.ink}">${esc(name)}</text>
    <rect x="228" y="5" width="108" height="19" rx="3" fill="${C.tintBlue}" />
    <text x="282" y="17.5" text-anchor="middle" font-family="${F.mono}" font-size="8.5" font-weight="600" fill="${C.accent}">${esc(cat)}</text>
    <text x="352" y="18.5" font-family="${F.body}" font-size="11.8" fill="${C.muted}">${esc(desc)}</text>
  </g>`;
  }).join('');

  writeSvg('05-project-portfolio-index.svg', `
  ${sectionFrame(960, 480, '05', 'FLAGSHIP PROJECT INDEX', 'Curated Portfolio of 10 Selected Systems', 'Each system below is documented in an individual architectural case study.')}
  ${idxRows}
`, 960, 480, 'Flagship Project Index', 'Overview index of 10 selected engineering projects.');

  // 23 — PROFESSIONAL EXPERIENCE (960x340)
  writeSvg('23-professional-experience.svg', `
  ${sectionFrame(960, 340, '08', 'PROFESSIONAL EXPERIENCE', 'Industry Internships & Applied Delivery', 'Verified internship roles with completion certificates and executive recommendations.')}

  <rect x="48" y="128" width="420" height="186" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <line x1="48" y1="128" x2="468" y2="128" stroke="${C.accent}" stroke-width="2.5" />
  ${icon('experience', 68, 146, C.accent)}
  <text x="96" y="159" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">01 JUL 2026 – 01 OCT 2026 · REMOTE</text>
  <text x="68" y="186" font-family="${F.display}" font-size="19" font-weight="700" fill="${C.ink}">Data Science with Gen AI Intern</text>
  <text x="68" y="206" font-family="${F.label}" font-size="12" font-weight="600" fill="${C.muted}">Innovexis Pvt. Ltd. · Certificate + LOR</text>
  <line x1="68" y1="220" x2="448" y2="220" stroke="${C.border}" stroke-width="1" />
  ${drawLines(wrapLines('Built ML/DL pipelines, LLM-integrated workflows, and Python AI applications across a 3-month verified internship.', 376, 12), 68, 242, 18, F.body, 12, C.ink)}

  <rect x="492" y="128" width="420" height="186" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <line x1="492" y1="128" x2="912" y2="128" stroke="${C.border}" stroke-width="2.5" />
  ${icon('frontend', 512, 146, C.accent)}
  <text x="540" y="159" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">23 JUN 2026 – 06 JUL 2026 · VERIFIED</text>
  <text x="512" y="186" font-family="${F.display}" font-size="19" font-weight="700" fill="${C.ink}">AI Web Development Intern</text>
  <text x="512" y="206" font-family="${F.label}" font-size="12" font-weight="600" fill="${C.muted}">InAmigos Foundation (IAF) · Certificate</text>
  <line x1="512" y1="220" x2="892" y2="220" stroke="${C.border}" stroke-width="1" />
  ${drawLines(wrapLines('Engineered responsive React and JavaScript interfaces, integrated REST APIs, and delivered AI-assisted web features.', 376, 12), 512, 242, 18, F.body, 12, C.ink)}
`, 960, 340, 'Professional Experience', 'Verified internships at Innovexis and InAmigos Foundation.');

  // 24 — INNOVATION & PATENT (960x260)
  writeSvg('24-innovation-patent.svg', `
  ${sectionFrame(960, 260, '09', 'INNOVATION & INTELLECTUAL PROPERTY', 'IoT Connectivity Device — Registered Design', 'Formally registered hardware design bridging edge sensor telemetry and M2M connectivity.')}
  <rect x="48" y="128" width="864" height="106" rx="6" fill="${C.surface}" stroke="${C.ink}" stroke-width="1" />
  <line x1="48" y1="128" x2="912" y2="128" stroke="${C.accent}" stroke-width="2.5" />
  ${icon('iot', 72, 150, C.accent)}
  <text x="104" y="158" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">DESIGN REGISTRATION NO.</text>
  <text x="104" y="186" font-family="${F.mono}" font-size="22" font-weight="700" fill="${C.accent}">470097-001</text>

  <line x1="320" y1="144" x2="320" y2="216" stroke="${C.border}" stroke-width="1" />
  <text x="344" y="158" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">ISSUING AUTHORITY</text>
  <text x="344" y="184" font-family="${F.display}" font-size="16" font-weight="700" fill="${C.ink}">Intellectual Property Office, Govt. of India</text>
  <text x="344" y="206" font-family="${F.body}" font-size="12" fill="${C.muted}">Hardware-oriented connected device architecture</text>

  <line x1="704" y1="144" x2="704" y2="216" stroke="${C.border}" stroke-width="1" />
  <text x="728" y="158" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">REGISTRATION DATE</text>
  <text x="728" y="184" font-family="${F.display}" font-size="18" font-weight="700" fill="${C.ink}">August 2025</text>
`, 960, 260, 'Innovation and Patent Registration 470097-001', 'Government of India Design Registration No. 470097-001.');

  // 25 — RESEARCH & PUBLICATIONS (960x280)
  writeSvg('25-research-publications.svg', `
  ${sectionFrame(960, 280, '10', 'RESEARCH & PUBLICATIONS', 'Risk-Calibrated Adaptive Multi-Agent Orchestration', 'Academic manuscript work alongside empirical vision and clinical ML benchmarking.')}
  <rect x="48" y="128" width="864" height="128" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <line x1="48" y1="128" x2="912" y2="128" stroke="${C.accent}" stroke-width="2" />
  ${icon('research', 68, 146, C.accent)}
  <rect x="96" y="144" width="248" height="20" rx="3" fill="${C.tintBlue}" />
  <text x="220" y="157.5" text-anchor="middle" font-family="${F.mono}" font-size="9" font-weight="600" fill="${C.accent}">ACCEPTED MANUSCRIPT · NOT YET PUBLISHED</text>
  ${drawLines(wrapLines('Investigates adaptive orchestration policies that calibrate multi-agent routing and execution against estimated task risk, addressing compounding errors in tool-augmented LLM workflows.', 800, 12.5), 68, 186, 18, F.body, 12.5, C.ink)}
  <text x="68" y="236" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">EMPIRICAL BENCHMARKS: SURFACE AI (NEU-CLS) · PATIENT360 (UCI DIABETES 130-US)</text>
`, 960, 280, 'Research and Publications', 'Accepted manuscript on Risk-Calibrated Adaptive Multi-Agent Orchestration.');

  // 26 — HACKATHONS & ACHIEVEMENTS (960x290)
  writeSvg('26-hackathons-achievements.svg', `
  ${sectionFrame(960, 290, '11', 'HACKATHONS & TECHNICAL EVENTS', 'Collaborative Sprints & Engineering Builds', 'Verified hackathon participation and scenario-based system validation.')}

  <rect x="48" y="128" width="276" height="136" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <text x="64" y="152" font-family="${F.mono}" font-size="9" font-weight="600" fill="${C.accent}">HACKINDIA · SEP 15, 2026</text>
  <text x="64" y="176" font-family="${F.display}" font-size="16" font-weight="700" fill="${C.ink}">Cloudinary AI Hackathon</text>
  ${drawLines(wrapLines('Team Build Bros: built and deployed SecureFlow AI for unified AI media tagging, moderation, and optimization.', 240, 11.5), 64, 200, 17, F.body, 11.5, C.muted)}

  <rect x="342" y="128" width="276" height="136" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <text x="358" y="152" font-family="${F.mono}" font-size="9" font-weight="600" fill="${C.accent}">WEMAKEDEVS × AWS · SEP 20, 2026</text>
  <text x="358" y="176" font-family="${F.display}" font-size="16" font-weight="700" fill="${C.ink}">First Commit — Bharat Builds</text>
  ${drawLines(wrapLines('Event 01 participant: hands-on collaborative cloud and AI prototyping.', 240, 11.5), 358, 200, 17, F.body, 11.5, C.muted)}

  <rect x="636" y="128" width="276" height="136" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <text x="652" y="152" font-family="${F.mono}" font-size="9" font-weight="600" fill="${C.accent}">RELEASCOPE VALIDATION · 2026</text>
  <text x="652" y="176" font-family="${F.display}" font-size="16" font-weight="700" fill="${C.ink}">Winter Hacks Scenario</text>
  ${drawLines(wrapLines('Engineered deterministic CI/CD failure validation for winter-relief-dispatch regression testing.', 240, 11.5), 652, 200, 17, F.body, 11.5, C.muted)}
`, 960, 290, 'Hackathons and Achievements', 'Verified hackathon participation and engineering builds.');

  // 27 — CERTIFICATIONS (960x340)
  writeSvg('27-certifications.svg', `
  ${sectionFrame(960, 340, '12', 'VERIFIED CERTIFICATIONS', '14 Academic & Technical Credentials', 'Grouped by software engineering, IoT hardware, security, and technical communication.')}

  <rect x="48" y="128" width="420" height="92" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <text x="64" y="150" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">SOFTWARE &amp; ALGORITHMS</text>
  <text x="64" y="172" font-family="${F.body}" font-size="12" fill="${C.ink}">· Duke University — Java Programming &amp; Problem Solving</text>
  <text x="64" y="190" font-family="${F.body}" font-size="12" fill="${C.ink}">· Univ. of Alberta — Object-Oriented Design &amp; Patterns</text>
  <text x="64" y="208" font-family="${F.body}" font-size="12" fill="${C.ink}">· Packt — DSA in Python · HackerRank — React &amp; Go</text>

  <rect x="492" y="128" width="420" height="92" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <text x="508" y="150" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">IOT &amp; EMBEDDED SYSTEMS</text>
  <text x="508" y="172" font-family="${F.body}" font-size="12" fill="${C.ink}">· UC Irvine — The Arduino Platform &amp; C Programming</text>
  <text x="508" y="190" font-family="${F.body}" font-size="12" fill="${C.ink}">· UC Irvine — Interfacing with Arduino Microcontroller</text>
  <text x="508" y="208" font-family="${F.body}" font-size="12" fill="${C.muted}">Embedded C, GPIO, UART/SPI/I2C hardware buses</text>

  <rect x="48" y="232" width="420" height="90" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <text x="64" y="254" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">SECURITY &amp; EMERGING SYSTEMS</text>
  <text x="64" y="276" font-family="${F.body}" font-size="12" fill="${C.ink}">· NYU Tandon — Cyber Attacks &amp; Defensive Systems</text>
  <text x="64" y="294" font-family="${F.body}" font-size="12" fill="${C.ink}">· Fractal Analytics — Quantum Computing For Everyone</text>
  <text x="64" y="312" font-family="${F.body}" font-size="12" fill="${C.ink}">· Technion — Nanotechnology and Nanosensors</text>

  <rect x="492" y="232" width="420" height="90" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <text x="508" y="254" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">COMMUNICATION &amp; CLOUD EXPOSURE</text>
  <text x="508" y="276" font-family="${F.body}" font-size="12" fill="${C.ink}">· Georgia Tech — Professional Technical Communications</text>
  <text x="508" y="294" font-family="${F.body}" font-size="12" fill="${C.muted}">Applied AWS &amp; AI credentials (14 verified total)</text>
`, 960, 340, 'Verified Certifications', '14 verified certifications grouped by domain.');

  // 34 — PROFESSIONAL PROFILES + Buttons
  writeSvg('34-professional-profiles.svg', `
  ${sectionFrame(960, 130, '14', 'PROFESSIONAL PROFILES', 'Connect & Inspect Live Engineering Work', 'Click any profile module below to open the corresponding verified destination.')}
`, 960, 130, 'Professional Profiles', 'Header for clickable professional profile buttons.');

  const profiles = [
    ['btn-profile-portfolio.svg', 'PORTFOLIO', 'navariyashwanthreddy.vercel.app', 'frontend'],
    ['btn-profile-linkedin.svg', 'LINKEDIN', 'in/navari-yashwanth-reddy', 'experience'],
    ['btn-profile-github.svg', 'GITHUB', 'github.com/YashwanthNavari', 'github'],
    ['btn-profile-hackindia.svg', 'HACKINDIA', 'navari_yashwanth_reddy', 'ai'],
    ['btn-profile-wemakedevs.svg', 'WEMAKEDEVS', 'wemakedevs.org/yashwanthreddy', 'cloud'],
  ];
  for (const [fn, label, sub, ic] of profiles) {
    writeSvg(`buttons/${fn}`, `
  <rect width="184" height="58" fill="${C.bg}" />
  <rect x="0.5" y="0.5" width="183" height="57" rx="5" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="1" x2="184" y2="1" stroke="${C.accent}" stroke-width="2" />
  ${icon(ic, 12, 12, C.accent)}
  <text x="36" y="25" font-family="${F.mono}" font-size="10" font-weight="700" fill="${C.accent}">${esc(label)}</text>
  <text x="12" y="45" font-family="${F.mono}" font-size="8.5" fill="${C.ink}">${esc(sub)}</text>
`, 184, 58, label, `Clickable button for ${label}`);
  }

  const pBtns = [
    ['btn-source-code.svg', 'SOURCE CODE', 'View Repository ->', C.ink, 'github'],
    ['btn-live-demo.svg', 'LIVE DEMO', 'Open Deployment ->', C.accent, 'cloud'],
    ['btn-health-api.svg', 'HEALTH API', 'Inspect Endpoint ->', C.ink, 'backend'],
  ];
  for (const [fn, top, sub, col, ic] of pBtns) {
    writeSvg(`buttons/${fn}`, `
  <rect width="220" height="48" fill="${C.bg}" />
  <rect x="0.5" y="0.5" width="219" height="47" rx="5" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="1" x2="220" y2="1" stroke="${col}" stroke-width="2" />
  ${icon(ic, 12, 14, col)}
  <text x="36" y="22" font-family="${F.mono}" font-size="9.5" font-weight="700" fill="${col}">${esc(top)}</text>
  <text x="36" y="38" font-family="${F.label}" font-size="11" fill="${C.muted}">${esc(sub)}</text>
`, 220, 48, top, `Button for ${top}`);
  }

  // 35 — SIGNED CONCLUSION (960x190)
  const sigB64 = fs.readFileSync(path.join(process.env.TEMP || '/tmp', 'signature-atlas-embed.png')).toString('base64');
  writeSvg('35-signed-conclusion.svg', `
  ${sectionFrame(960, 190, '15', 'SIGNED CONCLUSION', 'Continuing to Build Inspectable, Reliable Systems', '')}
  <rect x="48" y="106" width="864" height="64" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <text x="68" y="132" font-family="${F.mono}" font-size="10" fill="${C.ink}">NAVARI YASHWANTH REDDY · B.TECH DATA SCIENCE · WOXSEN UNIVERSITY</text>
  <text x="68" y="152" font-family="${F.mono}" font-size="9.5" fill="${C.accent}">HYDERABAD, INDIA · EKOMOTSU@GMAIL.COM · GOI DESIGN REG. 470097-001</text>
  <image href="data:image/png;base64,${sigB64}" x="668" y="110" width="224" height="56" preserveAspectRatio="xMidYMid meet" />
`, 960, 190, 'Signed Conclusion', 'Closing block with authentic signature.');
}

buildCore();
