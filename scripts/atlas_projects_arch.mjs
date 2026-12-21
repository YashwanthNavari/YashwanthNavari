import { C, F, esc, wrapLines, drawLines, icon, isoCube, tagRow, creativeHeader, writeSvg } from './atlas_creative_ds.mjs';

function customArtwork(kind) {
  if (kind === 'releascope') {
    return `
    <rect x="524" y="162" width="368" height="106" rx="6" fill="url(#diagHatch)" stroke="${C.border}" stroke-width="0.8" />
    ${isoCube(606, 224, 24, C.surface, C.tint, C.tintBlue, C.accentSoft)}
    ${isoCube(708, 224, 24, C.accent, C.accentDark, C.accentMid, C.accentDark)}
    ${isoCube(810, 224, 24, C.surface, C.tint, C.tintBlue, C.accentSoft)}
    <line x1="630" y1="214" x2="684" y2="214" stroke="${C.accent}" stroke-width="1.3" stroke-dasharray="3 2" />
    <line x1="732" y1="214" x2="786" y2="214" stroke="${C.accent}" stroke-width="1.3" stroke-dasharray="3 2" />
    <text x="606" y="258" text-anchor="middle" font-family="${F.mono}" font-size="8.5" fill="${C.ink}">AMPLIFY SPA</text>
    <text x="708" y="258" text-anchor="middle" font-family="${F.mono}" font-size="8.5" font-weight="700" fill="${C.accent}">EC2 + CADDY</text>
    <text x="810" y="258" text-anchor="middle" font-family="${F.mono}" font-size="8.5" fill="${C.ink}">S3 + CW</text>`;
  }
  if (kind === 'clipping') {
    const bars = [18, 34, 52, 28, 64, 42, 74, 58, 30, 68, 48, 24, 56, 38, 22, 46, 62, 32, 20];
    const wv = bars.map((h, i) => `<rect x="${542 + i * 17}" y="${224 - h / 2}" width="9" height="${h}" rx="4.5" fill="${h >= 58 ? C.accent : C.accentSoft}" opacity="${h >= 58 ? '1' : '0.65'}" />`).join('');
    return `
    <rect x="524" y="162" width="368" height="106" rx="6" fill="${C.tint}" stroke="${C.border}" stroke-width="0.8" />
    ${wv}
    <text x="538" y="180" font-family="${F.mono}" font-size="8.5" font-weight="600" fill="${C.accent}">SILERO VAD + WHISPER WAVEFORM</text>`;
  }
  if (kind === 'patient360') {
    return `
    <rect x="524" y="162" width="368" height="106" rx="6" fill="url(#diagHatch)" stroke="${C.border}" stroke-width="0.8" />
    <ellipse cx="600" cy="194" rx="34" ry="11" fill="${C.surface}" stroke="${C.accent}" stroke-width="1.2" />
    <path d="M 566 194 v 38 c 0 6 15 11 34 11 s 34 -5 34 -11 v -38" fill="${C.tintBlue}" stroke="${C.accent}" stroke-width="1.2" />
    <text x="600" y="218" text-anchor="middle" font-family="${F.mono}" font-size="8.5" font-weight="700" fill="${C.accent}">HDFS + HIVE</text>
    <line x1="644" y1="214" x2="684" y2="214" stroke="${C.accent}" stroke-width="1.4" />
    <rect x="688" y="190" width="84" height="48" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
    <text x="730" y="218" text-anchor="middle" font-family="${F.mono}" font-size="8.5" font-weight="700" fill="${C.ink}">PYSPARK</text>
    <line x1="776" y1="214" x2="808" y2="214" stroke="${C.accent}" stroke-width="1.4" />
    <rect x="812" y="190" width="66" height="48" rx="6" fill="${C.tintBlue}" stroke="${C.accentSoft}" stroke-width="1" />
    <text x="845" y="218" text-anchor="middle" font-family="${F.mono}" font-size="8.5" font-weight="700" fill="${C.accent}">XGB+SHAP</text>`;
  }
  if (kind === 'smartbin') {
    return `
    <rect x="524" y="162" width="368" height="106" rx="6" fill="${C.tint}" stroke="${C.border}" stroke-width="0.8" />
    <path d="M 544 246 C 600 242, 636 210, 690 206 C 744 202, 790 176, 872 174" fill="none" stroke="${C.accent}" stroke-width="2.2" />
    <circle cx="690" cy="206" r="4" fill="${C.surface}" stroke="${C.accent}" stroke-width="2" />
    <circle cx="872" cy="174" r="4.5" fill="${C.accent}" />
    <text x="544" y="182" font-family="${F.mono}" font-size="8.5" font-weight="600" fill="${C.accent}">24H FILL-LEVEL FORECAST (876K ROWS)</text>`;
  }
  return `
  <rect x="524" y="162" width="368" height="106" rx="6" fill="url(#diagHatch)" stroke="${C.border}" stroke-width="0.8" />
  <circle cx="600" cy="215" r="22" fill="${C.surface}" stroke="${C.border}" stroke-width="1.2" />
  <circle cx="708" cy="215" r="26" fill="${C.tintBlue}" stroke="${C.accent}" stroke-width="1.5" />
  <circle cx="816" cy="215" r="22" fill="${C.surface}" stroke="${C.border}" stroke-width="1.2" />
  <line x1="622" y1="215" x2="682" y2="215" stroke="${C.accent}" stroke-width="1.4" />
  <line x1="734" y1="215" x2="794" y2="215" stroke="${C.accent}" stroke-width="1.4" />
  <text x="600" y="218" text-anchor="middle" font-family="${F.mono}" font-size="8" fill="${C.ink}">INPUT</text>
  <text x="708" y="218" text-anchor="middle" font-family="${F.mono}" font-size="8.5" font-weight="700" fill="${C.accent}">ENGINE</text>
  <text x="816" y="218" text-anchor="middle" font-family="${F.mono}" font-size="8" fill="${C.ink}">OUTPUT</text>`;
}

function buildProjectsV3() {
  const specs = [
    {
      file: '07-releascope.svg', ch: '07', tag: 'DEVOPS · AWS CLOUD · CASE STUDY 02',
      titleBold: 'Releascope —', titleItalic: 'Release Assurance',
      sub: 'Deterministic CI/CD failure correlation, AWS EC2/S3/Amplify hosting, and 528/528 Vitest verification.',
      ic: 'cloud', art: 'releascope',
      problem: 'Fragmented CI/CD logs and ungrounded AI PR bots obscure root-cause regressions and risk approving broken builds.',
      solution: 'Express + TypeScript backend in Docker Compose on AWS EC2 behind Caddy HTTPS, React 18.3 on AWS Amplify, SQLite WAL, S3 AES256/SHA-256 vault, and CloudWatch.',
      stats: [['528 / 528', 'Vitest passed'], ['47 Rules', 'Failure analyzer']],
      tags: ['TypeScript', 'React 18.3', 'Node.js 24', 'SQLite WAL', 'Docker', 'AWS EC2', 'AWS S3', 'Caddy HTTPS'],
      status: 'DEPLOYED ON AWS (AMPLIFY + EC2 + S3)',
    },
    {
      file: '08-ai-clipping-studio.svg', ch: '08', tag: 'SPEECH AI · FULL-STACK · CASE STUDY 03',
      titleBold: 'AI Clipping Studio —', titleItalic: 'Speech & Highlights',
      sub: 'Faster-Whisper transcription, Silero VAD segmentation, word-level timestamps, and 7-factor scoring.',
      ic: 'ai', art: 'clipping',
      problem: 'Extracting high-signal short-form clips from long-form video requires manual scrubbing, transcript alignment, and subjective scoring.',
      solution: 'FastAPI backend integrating Faster-Whisper and Silero VAD for clean speech segmentation, paired with a Next.js 15 review interface and SRT/WebVTT/JSON export.',
      stats: [['Faster-Whisper', 'Word timestamps'], ['7-Factor', 'Highlight scoring']],
      tags: ['Python', 'FastAPI', 'Next.js 15', 'TypeScript', 'Faster-Whisper', 'Silero VAD', 'SRT / WebVTT'],
      status: 'FEATURE-COMPLETE CORE (RENDERING PLANNED)',
    },
    {
      file: '09-patient360.svg', ch: '09', tag: 'BIG DATA · CLINICAL ML · CASE STUDY 04',
      titleBold: 'Patient360 —', titleItalic: 'Clinical Lakehouse',
      sub: '30-day hospital readmission risk stratification across 101,766 inpatient encounters with SHAP.',
      ic: 'database', art: 'patient360',
      problem: 'Hospital 30-day readmission models frequently suffer from target leakage and lack clinically interpretable risk attributions.',
      solution: 'Hadoop 3.3.6 (HDFS) + Apache Hive 3.1.3 + PySpark 3.5.1 pipeline feeding leakage-controlled XGBoost and SHAP explanations via FastAPI + React.',
      stats: [['101,766', 'Inpatient encounters'], ['71,518', 'Unique patients']],
      tags: ['Python', 'Apache Hadoop', 'Apache Hive', 'PySpark', 'XGBoost', 'SHAP', 'FastAPI', 'React 18'],
      status: 'COMPLETED',
    },
    {
      file: '10-smart-bin-system.svg', ch: '10', tag: 'TIME-SERIES ML · IOT · CASE STUDY 05',
      titleBold: 'Smart Bin System —', titleItalic: 'Waste Forecasting',
      sub: '24-hour ahead fill-level forecasting trained on 876,000 hourly sensor observations.',
      ic: 'iot', art: 'smartbin',
      problem: 'Static municipal waste collection schedules cause bin overflows in high-traffic zones and wasted routes in low-fill areas.',
      solution: 'Trained an XGBoost forecasting model on 876,000 hourly aggregated observations spanning 100 monitored bins over a 24-month collection period.',
      stats: [['876,000', 'Hourly rows (100 bins)'], ['24 Hours', 'Forecast horizon']],
      tags: ['Python', 'XGBoost', 'Pandas', 'NumPy', 'Time-Series Forecasting'],
      status: 'COMPLETED ML MODELING PROJECT',
    },
    {
      file: '11-agrisathi.svg', ch: '11', tag: 'APPLIED ML · AGRI-TECH · CASE STUDY 06',
      titleBold: 'AgriSathi —', titleItalic: 'Smart Farmer Assistant',
      sub: 'Crop recommendation, leaf pathology diagnosis, and weather advisory with Express + SQLite WAL.',
      ic: 'data', art: 'node',
      problem: 'Smallholder farmers lack unified guidance on soil N-P-K suitability, early crop disease, and weather-aware spraying.',
      solution: 'React 18.3 frontend backed by Express 4.21 + TypeScript, SQLite WAL with migrations, JWT (7d) + 12-round Bcrypt auth, and OpenAPI /api/docs.',
      stats: [['Express 4.21', 'REST + /api/docs'], ['SQLite WAL', 'JWT + 12-round Bcrypt']],
      tags: ['TypeScript', 'React 18.3', 'Express 4.21', 'SQLite WAL', 'JWT', 'Scikit-Learn'],
      status: 'COMPLETED & DEPLOYED (GITHUB PAGES)',
    },
    {
      file: '12-supportsphere-ai.svg', ch: '12', tag: 'MULTI-AGENT GENAI · CASE STUDY 07',
      titleBold: 'SupportSphere AI —', titleItalic: 'Multi-Agent OS',
      sub: 'Six specialized autonomous agents with FAISS vector RAG and real-time WebSocket streaming.',
      ic: 'ai', art: 'node',
      problem: 'Single-prompt customer support chatbots fail on multi-step intent routing, database lookups, and grounded enterprise documentation.',
      solution: 'Six specialized autonomous agents orchestrated with LangChain, FAISS vector RAG knowledge base, FastAPI WebSockets, and React 18.3.',
      stats: [['6 Agents', 'Modular delegation'], ['FAISS RAG', 'WebSocket stream']],
      tags: ['Python 3.11', 'FastAPI', 'LangChain', 'FAISS', 'React 18.3', 'TypeScript', 'WebSockets'],
      status: 'COMPLETED & DEPLOYED (VERCEL)',
    },
    {
      file: '13-emi-intellirisk.svg', ch: '13', tag: 'FINTECH ML · XAI · CASE STUDY 08',
      titleBold: 'EMI-IntelliRisk —', titleItalic: 'Credit Underwriting',
      sub: 'Dual-engine EMI eligibility classification and regression across 404,800 credit records.',
      ic: 'data', art: 'node',
      problem: 'Opaque credit scoring models prevent auditable underwriting decisions and counterfactual affordability guidance.',
      solution: 'LightGBM & Scikit-Learn models with cost-sensitive calibration, Huber regression, TreeSHAP attribution, MLflow tracking, and Streamlit + SQLite CRUD.',
      stats: [['404,800', 'Credit records'], ['TreeSHAP', 'MLflow + Huber reg.']],
      tags: ['Python', 'LightGBM', 'Scikit-Learn', 'TreeSHAP', 'MLflow', 'Streamlit', 'SQLite'],
      status: 'COMPLETED',
    },
    {
      file: '14-neurovision.svg', ch: '14', tag: 'REAL-TIME VISION · CASE STUDY 09',
      titleBold: 'NeuroVision &', titleItalic: 'DeepFER-Live',
      sub: 'Custom YOLO object detection platform and live 7-class FER-2013 facial emotion CNN.',
      ic: 'vision', art: 'node',
      problem: 'Real-time video analytics require balanced precision/recall and low-latency frame processing on commodity hardware.',
      solution: 'Annotated and augmented custom datasets for YOLO fine-tuning with OpenCV inference, plus a custom FER-2013 CNN in TensorFlow/Keras.',
      stats: [['YOLO + OpenCV', 'Custom mAP tuning'], ['FER-2013 CNN', '7-class live emotion']],
      tags: ['Python', 'YOLO', 'OpenCV', 'TensorFlow / Keras', 'React 19', 'TypeScript', 'Vite'],
      status: 'DEPLOYED (NEUROVISION) · COMPLETED (DEEPFER)',
    },
    {
      file: '15-developerzip.svg', ch: '15', tag: 'SYSTEMS TOOLING · CASE STUDY 10',
      titleBold: 'DeveloperZip —', titleItalic: 'Project Packager',
      sub: 'Cross-platform Tauri v2 and Rust desktop utility for dependency-aware codebase archiving.',
      ic: 'backend', art: 'node',
      problem: 'Archiving or sharing developer repositories manually often includes bloated dependency folders like node_modules and build caches.',
      solution: 'Native Tauri v2 + Rust backend analyzing Node.js, Rust, Python, and Java project structures with a React 18.2 + TypeScript UI.',
      stats: [['Tauri v2', 'Native desktop shell'], ['Rust Core', 'AST & cache filter']],
      tags: ['Tauri v2', 'Rust', 'React 18.2', 'TypeScript'],
      status: 'COMPLETED & DEPLOYED (GITHUB PAGES + TAURI)',
    },
  ];

  for (const p of specs) {
    const probL = wrapLines(p.problem, 400, 12.2);
    const solL = wrapLines(p.solution, 400, 12.2);
    const tags = tagRow(p.tags.map((t, idx) => ({ label: t, accent: idx < 2 })), 48, 456);

    writeSvg(p.file, `
  ${creativeHeader(960, 510, p.ch, p.tag, p.titleBold, p.titleItalic, p.sub)}

  <rect x="48" y="128" width="436" height="114" rx="8" fill="${C.surface}" stroke="${C.border}" stroke-width="1" filter="url(#elev)" />
  ${icon(p.ic, 66, 144, C.accent)}
  <text x="92" y="158" font-family="${F.mono}" font-size="10" font-weight="600" fill="${C.accent}">PROBLEM STATEMENT</text>
  ${drawLines(probL, 66, 180, 18, F.body, 12.2, C.ink)}

  <rect x="48" y="256" width="436" height="154" rx="8" fill="${C.surface}" stroke="${C.border}" stroke-width="1" filter="url(#elev)" />
  ${icon('research', 66, 272, C.accent)}
  <text x="92" y="286" font-family="${F.mono}" font-size="10" font-weight="600" fill="${C.accent}">SOLUTION &amp; ENGINEERING CONTRIBUTION</text>
  ${drawLines(solL, 66, 308, 18, F.body, 12.2, C.ink)}

  <rect x="504" y="128" width="408" height="282" rx="8" fill="${C.surface}" stroke="${C.border}" stroke-width="1" filter="url(#elev)" />
  <line x1="504" y1="128" x2="912" y2="128" stroke="${C.accent}" stroke-width="2.5" />
  <text x="524" y="150" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.accent}">SYSTEM ILLUSTRATION &amp; METRICS</text>
  ${customArtwork(p.art)}

  <rect x="524" y="282" width="178" height="108" rx="6" fill="${C.tintBlue}" />
  <text x="538" y="308" font-family="${F.mono}" font-size="9" fill="${C.muted}">PRIMARY METRIC</text>
  <text x="538" y="344" font-family="${F.syne}" font-size="20" font-weight="800" fill="${C.accent}">${esc(p.stats[0][0])}</text>
  <text x="538" y="370" font-family="${F.body}" font-size="11.5" fill="${C.ink}">${esc(p.stats[0][1])}</text>

  <rect x="714" y="282" width="178" height="108" rx="6" fill="${C.tint}" />
  <text x="728" y="308" font-family="${F.mono}" font-size="9" fill="${C.muted}">ARCHITECTURE</text>
  <text x="728" y="344" font-family="${F.syne}" font-size="20" font-weight="800" fill="${C.ink}">${esc(p.stats[1][0])}</text>
  <text x="728" y="370" font-family="${F.body}" font-size="11.5" fill="${C.muted}">${esc(p.stats[1][1])}</text>

  <text x="48" y="446" font-family="${F.mono}" font-size="9" fill="${C.muted}">STATUS: ${esc(p.status)}</text>
  ${tags.svg}
`, 960, 510, `${p.titleBold} ${p.titleItalic}`, p.sub);
  }
}

function buildArchitecturesV3() {
  const diagrams = [
    {
      file: '16-ai-ml-pipeline.svg', num: '16', tag: 'ARCHITECTURE // ML LIFECYCLE',
      titleBold: 'Leakage-Controlled', titleItalic: 'ML Pipeline',
      sub: 'End-to-end training, inside-fold resampling, calibration, and abstention workflow.',
      nodes: [
        ['data', '01 · PARTITION', 'Stratified Split', '70/15/15 or k-fold CV', 'Untouched test holdout'],
        ['ai', '02 · PREPROCESS', 'Inside-Fold Scaling', 'SMOTE resampling', 'Zero target leakage'],
        ['research', '03 · MODELING', 'Train & Calibrate', 'XGBoost / LightGBM / CNN', 'OOD & uncertainty'],
        ['vision', '04 · EVALUATE', 'Metrics & XAI', 'PR-AUC / Macro-F1', 'TreeSHAP & Abstention'],
      ],
      foot: 'APPLIED IN: SURFACE AI · PATIENT360 · EMI-INTELLIRISK · SMART BIN SYSTEM',
    },
    {
      file: '17-computer-vision-architecture.svg', num: '17', tag: 'ARCHITECTURE // COMPUTER VISION',
      titleBold: 'Industrial Inspection &', titleItalic: 'Explainability',
      sub: 'Multi-model inference tier with consensus arbitration and Grad-CAM audit logging.',
      nodes: [
        ['vision', '01 · INPUT', 'Image / Frame', '224x224 normalization', 'Training-only aug.'],
        ['ai', '02 · BACKBONES', 'Multi-Model Tier', 'Custom CNN (59.2 FPS)', 'EfficientNetB0 (98.89%)'],
        ['research', '03 · ARBITRATION', 'Consensus Engine', '3/3 agreement check', 'Disagreement flagging'],
        ['database', '04 · XAI & AUDIT', 'Grad-CAM + DB', 'Spatial defect heatmap', 'SQLite inspections.db'],
      ],
      foot: 'APPLIED IN: SURFACE AI · NEUROVISION · DEEPFER-LIVE',
    },
    {
      file: '18-fullstack-architecture.svg', num: '18', tag: 'ARCHITECTURE // FULL-STACK',
      titleBold: 'Typed Client, API &', titleItalic: 'WAL Storage',
      sub: 'Separation of reactive TypeScript state, JWT/RBAC APIs, and ACID/vector storage.',
      nodes: [
        ['frontend', '01 · CLIENT', 'React / Next.js', 'TypeScript + Tailwind', 'Streaming & polling UI'],
        ['backend', '02 · GATEWAY', 'Auth & Validation', 'JWT + Bcrypt + RBAC', 'OpenAPI / Zod schemas'],
        ['ai', '03 · SERVICES', 'FastAPI / Express', 'Async coroutines', 'WebSocket telemetry'],
        ['database', '04 · STORAGE', 'Relational & Vector', 'SQLite WAL / PostgreSQL', 'FAISS semantic index'],
      ],
      foot: 'APPLIED IN: AGRISATHI · SUPPORTSPHERE AI · AI CLIPPING STUDIO · RELEASCOPE',
    },
    {
      file: '19-cloud-infrastructure.svg', num: '19', tag: 'ARCHITECTURE // CLOUD INFRASTRUCTURE',
      titleBold: 'Split AWS Production', titleItalic: 'Topology',
      sub: 'Amplify edge SPA paired with Dockerized EC2 API, Caddy TLS, S3 vault, and CloudWatch.',
      nodes: [
        ['frontend', '01 · EDGE SPA', 'AWS Amplify', 'React 18 Vite bundle', 'Global CDN + HTTPS'],
        ['cloud', '02 · PROXY', 'Caddy TLS (443)', 'Automatic HTTPS certs', 'Reverse proxy to :3001'],
        ['docker', '03 · COMPUTE', 'AWS EC2 + Docker', 'c7i-flex.large Compose', 'Express + EBS volume'],
        ['database', '04 · VAULT & LOGS', 'S3 + CloudWatch', 'AES256 + SHA-256 S3', 'awslogs /releascope/app'],
      ],
      foot: 'APPLIED IN: RELEASCOPE PRODUCTION DEPLOYMENT (AWS AMPLIFY + EC2 + S3 + CLOUDWATCH)',
    },
    {
      file: '20-iot-architecture.svg', num: '20', tag: 'ARCHITECTURE // IOT & EMBEDDED',
      titleBold: 'Connected Device', titleItalic: 'Telemetry',
      sub: 'Physical sensor polling over serial buses to power-managed M2M cloud ingestion.',
      nodes: [
        ['iot', '01 · SENSORS', 'Physical Edge', 'Environmental & load', 'Hardware polling'],
        ['backend', '02 · FIRMWARE', 'Embedded C / ESP32', 'UART / SPI / I2C buses', 'Duty-cycled sleep'],
        ['cloud', '03 · PROTOCOL', 'M2M Connectivity', 'GOI Reg. 470097-001', 'Resilient payload frame'],
        ['data', '04 · INGESTION', 'Cloud Telemetry', 'Time-series storage', '24h ML forecasting'],
      ],
      foot: 'APPLIED IN: GOI DESIGN REGISTRATION NO. 470097-001 · SMART BIN SYSTEM',
    },
    {
      file: '21-devops-lifecycle.svg', num: '21', tag: 'ARCHITECTURE // DEVOPS LIFECYCLE',
      titleBold: 'Deterministic CI/CD', titleItalic: 'Policy Gates',
      sub: 'Conditional GitHub polling, secret redaction, 47-rule classification, and release locks.',
      nodes: [
        ['github', '01 · POLLER', 'GitHub REST API', '500-branch discovery', 'ETag 304 + Deletion Guard'],
        ['backend', '02 · REDACTOR', 'Security Hygiene', '10 MB log stream cap', 'Token/key sanitization'],
        ['devops', '03 · ANALYZER', '47-Rule Engine', 'Directional diff grounder', '6-check patch validator'],
        ['cloud', '04 · RELEASE GATE', 'Human Authority', '528/528 Vitest suite', 'BLOCKS on CI failure'],
      ],
      foot: 'APPLIED IN: RELEASCOPE · DEPLOYPULSE · GITHUB ACTIONS AUTOMATION',
    },
    {
      file: '22-data-engineering-pipeline.svg', num: '22', tag: 'ARCHITECTURE // DATA ENGINEERING',
      titleBold: 'Distributed Clinical', titleItalic: 'Lakehouse',
      sub: 'HDFS ingestion, Hive schema warehousing, PySpark ETL, and SHAP-explained XGBoost.',
      nodes: [
        ['database', '01 · STORAGE', 'Apache Hadoop', 'HDFS distributed store', '101,766 encounters'],
        ['data', '02 · WAREHOUSE', 'Apache Hive 3.1.3', 'Schema-on-read tables', 'Partitioned queries'],
        ['devops', '03 · TRANSFORM', 'PySpark 3.5.1', 'Distributed feature ETL', '71,518 unique patients'],
        ['ai', '04 · RISK ENGINE', 'XGBoost + SHAP', 'PR-AUC / ROC-AUC', 'FastAPI risk scoring'],
      ],
      foot: 'APPLIED IN: PATIENT360 BIG DATA HEALTHCARE ANALYTICS',
    },
  ];

  for (const d of diagrams) {
    const boxes = d.nodes.map(([ic, tag, title, l1, l2], i) => {
      const x = 48 + i * 222, y = 132, w = 198, h = 130;
      const arr = i < 3
        ? `<line x1="${x + w}" y1="${y + h / 2}" x2="${x + w + 20}" y2="${y + h / 2}" stroke="${C.accent}" stroke-width="1.5" />
           <polygon points="${x + w + 24},${y + h / 2} ${x + w + 18},${y + h / 2 - 4} ${x + w + 18},${y + h / 2 + 4}" fill="${C.accent}" />`
        : '';
      return `
  <g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${C.surface}" stroke="${C.border}" stroke-width="1" filter="url(#elev)" />
    <line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="${i === 0 || i === 3 ? C.accent : C.border}" stroke-width="2.5" />
    ${icon(ic, x + 14, y + 14, C.accent)}
    <text x="${x + 38}" y="${y + 27}" font-family="${F.mono}" font-size="9" font-weight="600" fill="${C.accent}">${esc(tag)}</text>
    <text x="${x + 14}" y="${y + 54}" font-family="${F.bricolage}" font-size="15.5" font-weight="700" fill="${C.ink}">${esc(title)}</text>
    <line x1="${x + 14}" y1="${y + 66}" x2="${x + w - 14}" y2="${y + 66}" stroke="${C.border}" stroke-width="0.8" />
    <text x="${x + 14}" y="${y + 86}" font-family="${F.body}" font-size="11.5" fill="${C.muted}">${esc(l1)}</text>
    <text x="${x + 14}" y="${y + 106}" font-family="${F.body}" font-size="11.5" fill="${C.muted}">${esc(l2)}</text>
    ${arr}
  </g>`;
    }).join('');

    writeSvg(d.file, `
  ${creativeHeader(960, 306, d.num, d.tag, d.titleBold, d.titleItalic, d.sub)}
  ${boxes}
  <text x="48" y="288" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">${esc(d.foot)}</text>
`, 960, 306, `${d.titleBold} ${d.titleItalic}`, d.sub);
  }
}

buildProjectsV3();
buildArchitecturesV3();
