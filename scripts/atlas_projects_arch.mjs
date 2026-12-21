import { C, F, esc, wrapLines, drawLines, icon, tagRow, sectionFrame, writeSvg } from './atlas_design_system.mjs';

function buildProjects() {
  const specs = [
    {
      file: '07-releascope.svg',
      ch: '07', tag: 'DEVOPS · AWS CLOUD · CASE STUDY 02',
      title: 'Releascope — Software Delivery Intelligence',
      sub: 'Deterministic CI/CD failure correlation, AWS EC2/S3/Amplify hosting, and 528/528 Vitest verification.',
      ic: 'cloud',
      problem: 'Fragmented CI/CD logs and ungrounded AI PR bots obscure root-cause regressions and risk approving broken builds.',
      solution: 'Express + TypeScript backend in Docker Compose on AWS EC2 behind Caddy HTTPS, React 18.3 on AWS Amplify, SQLite WAL, S3 AES256/SHA-256 vault, and CloudWatch.',
      rightTitle: 'PRODUCTION INFRASTRUCTURE & GATES',
      stats: [
        ['528 / 528', 'Vitest checks passed'],
        ['47 Rules', 'Deterministic analyzer'],
        ['500 Branches', '30s poller + ETag 304'],
      ],
      flow: ['GitHub Poller', '47-Rule Engine', 'Policy Gate', 'S3 + CloudWatch'],
      tags: ['TypeScript', 'React 18.3', 'Node.js 24', 'SQLite WAL', 'Docker', 'AWS EC2', 'AWS S3', 'Caddy HTTPS'],
      status: 'DEPLOYED ON AWS (AMPLIFY + EC2 + S3)',
    },
    {
      file: '08-ai-clipping-studio.svg',
      ch: '08', tag: 'SPEECH AI · FULL-STACK · CASE STUDY 03',
      title: 'AI Clipping Studio — Speech & Highlight Engine',
      sub: 'Faster-Whisper transcription, Silero VAD segmentation, word-level timestamps, and 7-factor scoring.',
      ic: 'ai',
      problem: 'Extracting high-signal short-form clips from long-form video requires manual scrubbing, transcript alignment, and subjective scoring.',
      solution: 'FastAPI backend integrating Faster-Whisper and Silero VAD for clean speech segmentation, paired with a Next.js 15 review interface and SRT/WebVTT/JSON export.',
      rightTitle: 'SPEECH & HIGHLIGHT PIPELINE',
      stats: [
        ['Faster-Whisper', 'Word-level timestamps'],
        ['Silero VAD', 'Silence & segment filter'],
        ['7-Factor', 'Weighted highlight score'],
      ],
      flow: ['Audio Stream', 'Silero VAD', 'Faster-Whisper', '7-Factor Rank'],
      tags: ['Python', 'FastAPI', 'Next.js 15', 'TypeScript', 'Faster-Whisper', 'Silero VAD', 'SRT / WebVTT'],
      status: 'FEATURE-COMPLETE CORE (RENDERING PLANNED)',
    },
    {
      file: '09-patient360.svg',
      ch: '09', tag: 'BIG DATA · CLINICAL ML · CASE STUDY 04',
      title: 'Patient360 — Distributed Clinical Lakehouse',
      sub: '30-day hospital readmission risk stratification across 101,766 inpatient encounters with SHAP.',
      ic: 'database',
      problem: 'Hospital 30-day readmission models frequently suffer from target leakage and lack clinically interpretable risk attributions.',
      solution: 'Hadoop 3.3.6 (HDFS) + Apache Hive 3.1.3 + PySpark 3.5.1 pipeline feeding leakage-controlled XGBoost and SHAP explanations via FastAPI + React.',
      rightTitle: 'UCI DIABETES 130-US SCALE',
      stats: [
        ['101,766', 'Inpatient encounters'],
        ['71,518', 'Unique patients (10 yrs)'],
        ['11.16%', 'Readmission rate · PR-AUC'],
      ],
      flow: ['Hadoop HDFS', 'Apache Hive', 'PySpark ETL', 'XGBoost + SHAP'],
      tags: ['Python', 'Apache Hadoop', 'Apache Hive', 'PySpark', 'XGBoost', 'SHAP', 'FastAPI', 'React 18'],
      status: 'COMPLETED',
    },
    {
      file: '10-smart-bin-system.svg',
      ch: '10', tag: 'TIME-SERIES ML · IOT · CASE STUDY 05',
      title: 'Smart Bin System — Predictive Waste Forecasting',
      sub: '24-hour ahead fill-level forecasting trained on 876,000 hourly sensor observations.',
      ic: 'iot',
      problem: 'Static municipal waste collection schedules cause bin overflows in high-traffic zones and wasted routes in low-fill areas.',
      solution: 'Trained an XGBoost forecasting model on 876,000 hourly aggregated observations spanning 100 monitored bins over a 24-month collection period.',
      rightTitle: 'TELEMETRY & FORECAST HORIZON',
      stats: [
        ['876,000', 'Hourly observations'],
        ['100 Bins', '24-month collection'],
        ['24 Hours', 'XGBoost forecast horizon'],
      ],
      flow: ['100 Sensor Bins', 'Hourly Aggregation', 'Lag Features', '24h XGBoost'],
      tags: ['Python', 'XGBoost', 'Pandas', 'NumPy', 'Time-Series Forecasting'],
      status: 'COMPLETED ML MODELING PROJECT',
    },
    {
      file: '11-agrisathi.svg',
      ch: '11', tag: 'APPLIED ML · AGRI-TECH · CASE STUDY 06',
      title: 'AgriSathi — Smart Farmer Assistant',
      sub: 'Crop recommendation, leaf pathology diagnosis, and weather advisory with Express + SQLite WAL.',
      ic: 'data',
      problem: 'Smallholder farmers lack unified guidance on soil N-P-K suitability, early crop disease, and weather-aware spraying.',
      solution: 'React 18.3 frontend backed by Express 4.21 + TypeScript, SQLite WAL with migrations, JWT (7d) + 12-round Bcrypt auth, and OpenAPI /api/docs.',
      rightTitle: 'PLATFORM ARCHITECTURE',
      stats: [
        ['Express 4.21', 'TypeScript REST + /api/docs'],
        ['SQLite WAL', 'FKs & schema migrations'],
        ['JWT + Bcrypt', '12-round hashed auth'],
      ],
      flow: ['Soil / Leaf', 'Express + JWT', 'Crop & CNN ML', 'SQLite + Weather'],
      tags: ['TypeScript', 'React 18.3', 'Express 4.21', 'SQLite WAL', 'JWT', 'Scikit-Learn'],
      status: 'COMPLETED & DEPLOYED (GITHUB PAGES)',
    },
    {
      file: '12-supportsphere-ai.svg',
      ch: '12', tag: 'MULTI-AGENT GENAI · CASE STUDY 07',
      title: 'SupportSphere AI — Multi-Agent Support OS',
      sub: 'Six specialized autonomous agents with FAISS vector RAG and real-time WebSocket streaming.',
      ic: 'ai',
      problem: 'Single-prompt customer support chatbots fail on multi-step intent routing, database lookups, and grounded enterprise documentation.',
      solution: 'Six specialized autonomous agents orchestrated with LangChain, FAISS vector RAG knowledge base, FastAPI WebSockets, and React 18.3.',
      rightTitle: 'AGENTIC RAG TOPOLOGY',
      stats: [
        ['6 Agents', 'Modular intent delegation'],
        ['FAISS RAG', 'Semantic doc retrieval'],
        ['WebSockets', 'Real-time token stream'],
      ],
      flow: ['User Query', 'Intent Router', 'FAISS RAG', 'WebSocket UI'],
      tags: ['Python 3.11', 'FastAPI', 'LangChain', 'FAISS', 'React 18.3', 'TypeScript', 'WebSockets'],
      status: 'COMPLETED & DEPLOYED (VERCEL)',
    },
    {
      file: '13-emi-intellirisk.svg',
      ch: '13', tag: 'FINTECH ML · XAI · CASE STUDY 08',
      title: 'EMI-IntelliRisk — FinTech Credit Underwriting',
      sub: 'Dual-engine EMI eligibility classification and regression across 404,800 credit records.',
      ic: 'data',
      problem: 'Opaque credit scoring models prevent auditable underwriting decisions and counterfactual affordability guidance.',
      solution: 'LightGBM & Scikit-Learn models with cost-sensitive calibration, Huber regression, TreeSHAP attribution, MLflow tracking, and Streamlit + SQLite CRUD.',
      rightTitle: 'UNDERWRITING & EXPLAINABILITY',
      stats: [
        ['404,800', 'Consumer credit records'],
        ['Dual Engine', 'LightGBM + Huber reg.'],
        ['TreeSHAP', 'Counterfactual audit'],
      ],
      flow: ['404.8K Records', 'CV Isolation', 'LightGBM + Huber', 'TreeSHAP + MLflow'],
      tags: ['Python', 'LightGBM', 'Scikit-Learn', 'TreeSHAP', 'MLflow', 'Streamlit', 'SQLite'],
      status: 'COMPLETED',
    },
    {
      file: '14-neurovision.svg',
      ch: '14', tag: 'REAL-TIME VISION · CASE STUDY 09',
      title: 'NeuroVision & DeepFER-Live — Vision Systems',
      sub: 'Custom YOLO object detection platform and live 7-class FER-2013 facial emotion CNN.',
      ic: 'vision',
      problem: 'Real-time video analytics require balanced precision/recall and low-latency frame processing on commodity hardware.',
      solution: 'Annotated and augmented custom datasets for YOLO fine-tuning with OpenCV inference, plus a custom FER-2013 CNN in TensorFlow/Keras.',
      rightTitle: 'VISION & EMOTION PIPELINES',
      stats: [
        ['YOLO + OpenCV', 'Custom dataset & mAP'],
        ['FER-2013 CNN', '7-class live emotions'],
        ['React 19 + TS', 'Vite analytics interface'],
      ],
      flow: ['Video Frame', 'OpenCV Prep', 'YOLO / FER CNN', 'Live Overlay'],
      tags: ['Python', 'YOLO', 'OpenCV', 'TensorFlow / Keras', 'React 19', 'TypeScript', 'Vite'],
      status: 'DEPLOYED (NEUROVISION) · COMPLETED (DEEPFER)',
    },
    {
      file: '15-developerzip.svg',
      ch: '15', tag: 'SYSTEMS TOOLING · CASE STUDY 10',
      title: 'DeveloperZip — Native Project Packager',
      sub: 'Cross-platform Tauri v2 and Rust desktop utility for dependency-aware codebase archiving.',
      ic: 'backend',
      problem: 'Archiving or sharing developer repositories manually often includes bloated dependency folders like node_modules and build caches.',
      solution: 'Native Tauri v2 + Rust backend analyzing Node.js, Rust, Python, and Java project structures with a React 18.2 + TypeScript UI.',
      rightTitle: 'NATIVE RUST ARCHITECTURE',
      stats: [
        ['Tauri v2', 'Lightweight native shell'],
        ['Rust Core', 'Fast tree & cache filter'],
        ['Multi-Stack', 'Node, Rust, Python, Java'],
      ],
      flow: ['Project Root', 'Rust Analyzer', 'Bloat Filter', 'Clean Archive'],
      tags: ['Tauri v2', 'Rust', 'React 18.2', 'TypeScript'],
      status: 'COMPLETED & DEPLOYED (GITHUB PAGES + TAURI)',
    },
  ];

  for (const p of specs) {
    const probL = wrapLines(p.problem, 400, 12.5);
    const solL = wrapLines(p.solution, 400, 12.5);
    const statRows = p.stats.map(([val, lbl], i) => {
      const sy = 166 + i * 44;
      return `
  <rect x="524" y="${sy}" width="368" height="36" rx="4" fill="${i === 0 ? C.tintBlue : C.tint}" />
  <text x="538" y="${sy + 22}" font-family="${F.mono}" font-size="11.5" font-weight="700" fill="${i === 0 ? C.accent : C.ink}">${esc(val)}</text>
  <text x="878" y="${sy + 22}" text-anchor="end" font-family="${F.body}" font-size="11.5" fill="${C.muted}">${esc(lbl)}</text>`;
    }).join('');

    const flowBoxes = p.flow.map((lbl, i) => {
      const bx = 524 + i * 94;
      return `
  <rect x="${bx}" y="324" width="86" height="32" rx="4" fill="${i === 3 ? C.tintBlue : C.bg}" stroke="${i === 3 ? C.accentSoft : C.border}" stroke-width="0.8" />
  <text x="${bx + 43}" y="343.5" text-anchor="middle" font-family="${F.mono}" font-size="8.5" font-weight="600" fill="${i === 3 ? C.accent : C.ink}">${esc(lbl)}</text>`;
    }).join('');

    const tags = tagRow(p.tags.map((t, idx) => ({ label: t, accent: idx < 2 })), 48, 434);

    writeSvg(p.file, `
  ${sectionFrame(960, 490, p.ch, p.tag, p.title, p.sub)}

  <rect x="48" y="128" width="436" height="108" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  ${icon(p.ic, 66, 144, C.accent)}
  <text x="92" y="158" font-family="${F.mono}" font-size="10" font-weight="600" fill="${C.accent}">PROBLEM STATEMENT</text>
  ${drawLines(probL, 66, 180, 18, F.body, 12.2, C.ink)}

  <rect x="48" y="248" width="436" height="134" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  ${icon('research', 66, 264, C.accent)}
  <text x="92" y="278" font-family="${F.mono}" font-size="10" font-weight="600" fill="${C.accent}">SOLUTION &amp; CONTRIBUTION</text>
  ${drawLines(solL, 66, 300, 18, F.body, 12.2, C.ink)}

  <rect x="504" y="128" width="408" height="254" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <line x1="504" y1="128" x2="912" y2="128" stroke="${C.accent}" stroke-width="2" />
  <text x="524" y="152" font-family="${F.mono}" font-size="10" font-weight="600" fill="${C.accent}">${esc(p.rightTitle)}</text>
  ${statRows}
  <line x1="524" y1="306" x2="892" y2="306" stroke="${C.border}" stroke-width="1" />
  ${flowBoxes}

  <text x="48" y="420" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">VERIFIED STACK &amp; STATUS: ${esc(p.status)}</text>
  ${tags.svg}
`, 960, 490, p.title, p.sub);
  }
}

function buildArchitectures() {
  const diagrams = [
    {
      file: '16-ai-ml-pipeline.svg', num: '16', tag: 'ARCHITECTURE // ML LIFECYCLE',
      title: 'Leakage-Controlled ML & Reliability Pipeline',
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
      title: 'Industrial Inspection & Spatial Explainability',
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
      title: 'Typed Client, Authenticated API & WAL Persistence',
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
      title: 'Split AWS Production Topology (ap-south-1)',
      sub: 'Amplify edge SPA paired with Dockerized EC2 API, Caddy TLS, S3 vault, and CloudWatch.',
      nodes: [
        ['frontend', '01 · EDGE SPA', 'AWS Amplify', 'React 18 Vite bundle', 'Global CDN + HTTPS'],
        ['cloud', '02 · PROXY', 'Caddy TLS (443)', 'Automatic HTTPS certs', 'Reverse proxy to :3001'],
        ['devops', '03 · COMPUTE', 'AWS EC2 + Docker', 'c7i-flex.large Compose', 'Express + EBS volume'],
        ['database', '04 · VAULT & LOGS', 'S3 + CloudWatch', 'AES256 + SHA-256 S3', 'awslogs /releascope/app'],
      ],
      foot: 'APPLIED IN: RELEASCOPE PRODUCTION DEPLOYMENT (AWS AMPLIFY + EC2 + S3 + CLOUDWATCH)',
    },
    {
      file: '20-iot-architecture.svg', num: '20', tag: 'ARCHITECTURE // IOT & EMBEDDED',
      title: 'Connected Device Telemetry & Hardware Design',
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
      title: 'Deterministic CI/CD Diagnostics & Policy Gates',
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
      title: 'Distributed Clinical Lakehouse & Feature Pipeline',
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
      const x = 48 + i * 222, y = 132, w = 198, h = 128;
      const arr = i < 3
        ? `<line x1="${x + w}" y1="${y + h / 2}" x2="${x + w + 20}" y2="${y + h / 2}" stroke="${C.accent}" stroke-width="1.4" />
           <polygon points="${x + w + 24},${y + h / 2} ${x + w + 18},${y + h / 2 - 4} ${x + w + 18},${y + h / 2 + 4}" fill="${C.accent}" />`
        : '';
      return `
  <g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
    <line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="${i === 0 || i === 3 ? C.accent : C.border}" stroke-width="2" />
    ${icon(ic, x + 14, y + 14, C.accent)}
    <text x="${x + 38}" y="${y + 27}" font-family="${F.mono}" font-size="9" font-weight="600" fill="${C.accent}">${esc(tag)}</text>
    <text x="${x + 14}" y="${y + 52}" font-family="${F.display}" font-size="15.5" font-weight="700" fill="${C.ink}">${esc(title)}</text>
    <line x1="${x + 14}" y1="${y + 64}" x2="${x + w - 14}" y2="${y + 64}" stroke="${C.border}" stroke-width="1" />
    <text x="${x + 14}" y="${y + 84}" font-family="${F.body}" font-size="11.5" fill="${C.muted}">${esc(l1)}</text>
    <text x="${x + 14}" y="${y + 104}" font-family="${F.body}" font-size="11.5" fill="${C.muted}">${esc(l2)}</text>
    ${arr}
  </g>`;
    }).join('');

    writeSvg(d.file, `
  ${sectionFrame(960, 300, d.num, d.tag, d.title, d.sub)}
  ${boxes}
  <text x="48" y="284" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">${esc(d.foot)}</text>
`, 960, 300, d.title, d.sub);
  }
}

buildProjects();
buildArchitectures();
