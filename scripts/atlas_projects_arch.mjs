import { C, F, esc, wrapLines, drawLines, writeSvg } from './atlas_core.mjs';

function miniFlow(nodes, y) {
  // 4-node horizontal flow inside x=48..912 (total 864px -> 4 boxes of 192px + 3 arrows of 32px)
  const w = 192, gap = 32, h = 44;
  return nodes.map((label, i) => {
    const x = 48 + i * (w + gap);
    const arrow = i < nodes.length - 1
      ? `<line x1="${x + w}" y1="${y + h / 2}" x2="${x + w + gap - 4}" y2="${y + h / 2}" stroke="${C.accent}" stroke-width="1.2" />
         <polygon points="${x + w + gap},${y + h / 2} ${x + w + gap - 6},${y + h / 2 - 3.5} ${x + w + gap - 6},${y + h / 2 + 3.5}" fill="${C.accent}" />`
      : '';
    return `
  <g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C.bg}" stroke="${i === 0 || i === nodes.length - 1 ? C.accent : C.border}" stroke-width="1" />
    <text x="${x + w / 2}" y="${y + 26}" text-anchor="middle" font-family="${F.mono}" font-size="9.5" font-weight="600" fill="${C.ink}">${esc(label)}</text>
    ${arrow}
  </g>`;
  }).join('');
}

function buildProjectCaseStudies() {
  const projects = [
    {
      file: '06-surface-ai.svg',
      num: '01',
      title: 'Surface AI — Industrial Steel-Defect Inspection',
      domain: 'COMPUTER VISION · XAI · RELIABILITY',
      status: 'COMPLETED & DEPLOYED (VERCEL)',
      problem: 'Manual visual inspection of rolled steel surfaces misses subtle micro-defects under varying illumination and lacks quantitative reproducibility.',
      objective: 'Automate 6-class NEU-CLS defect classification (1,800 images, 270 untouched test split) while pairing predictions with spatial Grad-CAM and reliability gating.',
      solution: 'Benchmarked Custom 4-Stage CNN (91.11%, 59.2 FPS, 4.9 MB) vs. Fine-Tuned EfficientNetB0 (98.89% test accuracy, 98.89% Macro F1, 25.9 ms), exposed via FastAPI + React + SQLite.',
      contribution: 'Enforced strict training-only augmentation, multi-model 3/3 consensus arbitration, Grad-CAM heatmaps, and reliability metrics (calibration, OOD, uncertainty, abstention).',
      stack: 'Python · TensorFlow 2.16 · FastAPI · React 18 · OpenCV · SQLite (inspections.db)',
      flow: ['NEU-CLS Image', '3-Model Inference', 'Consensus & Reliability', 'Grad-CAM + SQLite'],
    },
    {
      file: '07-releascope.svg',
      num: '02',
      title: 'Releascope — Software Delivery Intelligence',
      domain: 'DEVOPS · AWS INFRASTRUCTURE · CI/CD',
      status: 'DEPLOYED ON AWS (AMPLIFY + EC2 + S3)',
      problem: 'Fragmented CI/CD logs and ungrounded AI PR bots obscure root-cause regressions and risk approving broken builds.',
      objective: 'Correlate GitHub Actions failures with directional diff polarity and deterministic policy gates so engineers ship with auditable evidence.',
      solution: 'Express + TypeScript backend in Docker Compose on AWS EC2 behind Caddy HTTPS, React 18.3 on AWS Amplify, SQLite WAL, S3 AES256/SHA-256 vault, and CloudWatch.',
      contribution: 'Built 47-rule deterministic failure analyzer, 30s GitHub poller (500-branch ETag 304 + Deletion Guard), optional local Ollama with 6-check diff validator, and 528/528 Vitest suite.',
      stack: 'TypeScript · React 18 · Node.js 24 · SQLite WAL · Docker · AWS EC2/S3/Amplify · Caddy',
      flow: ['GitHub Poller (30s)', '47-Rule Analyzer', 'Policy Gate + Ollama', 'S3 Vault + CloudWatch'],
    },
    {
      file: '08-ai-clipping-studio.svg',
      num: '03',
      title: 'AI Clipping Studio — Speech AI & Highlights',
      domain: 'SPEECH AI · NLP · FULL-STACK',
      status: 'FEATURE-COMPLETE CORE (RENDERING PLANNED)',
      problem: 'Extracting high-signal short-form clips from long-form video requires manual scrubbing, transcript alignment, and subjective scoring.',
      objective: 'Automate accurate speech transcription, word-level subtitle generation, and multi-factor highlight ranking.',
      solution: 'FastAPI backend integrating Faster-Whisper and Silero VAD for clean speech segmentation, paired with a Next.js 15 review interface.',
      contribution: 'Implemented word-level timestamp alignment, SRT/WebVTT/JSON export pipelines, and a 7-factor weighted highlight scoring engine; automated video rendering is planned.',
      stack: 'Python · FastAPI · Next.js 15 · TypeScript · Faster-Whisper · Silero VAD',
      flow: ['Media Audio', 'Silero VAD + Whisper', 'Word Timestamps', '7-Factor Scoring'],
    },
    {
      file: '09-patient360.svg',
      num: '04',
      title: 'Patient360 — Distributed Clinical Lakehouse',
      domain: 'BIG DATA · HEALTHCARE ML · XAI',
      status: 'COMPLETED',
      problem: 'Hospital 30-day readmission models frequently suffer from target leakage and lack clinically interpretable risk attributions.',
      objective: 'Process 101,766 inpatient encounters across 71,518 patients (UCI Diabetes 130-US, 11.16% positive rate) with strict leakage control.',
      solution: 'Distributed Hadoop 3.3.6 (HDFS) + Apache Hive 3.1.3 + PySpark 3.5.1 pipeline feeding XGBoost and SHAP explanations, served via FastAPI + React.',
      contribution: 'Engineered end-to-end clinical lakehouse ETL, inside-fold preprocessing, PR-AUC / ROC-AUC evaluation under class imbalance, and SHAP patient risk breakdown.',
      stack: 'Python · Apache Hadoop · Apache Hive · PySpark · XGBoost · SHAP · FastAPI · React 18',
      flow: ['HDFS (101,766 Rows)', 'Hive + PySpark ETL', 'Leakage-Free XGBoost', 'SHAP + FastAPI'],
    },
    {
      file: '10-smart-bin-system.svg',
      num: '05',
      title: 'Smart Bin System — Predictive Waste Forecasting',
      domain: 'TIME-SERIES ML · IOT ANALYTICS',
      status: 'COMPLETED ML MODELING PROJECT',
      problem: 'Static municipal waste collection schedules cause bin overflows in high-traffic zones and wasted routes in low-fill areas.',
      objective: 'Predict bin fill levels across a 24-hour forecasting horizon to enable data-driven collection routing.',
      solution: 'Trained an XGBoost forecasting model on 876,000 hourly aggregated observations spanning 100 monitored bins over a 24-month period.',
      contribution: 'Engineered temporal lag/rolling features from 24-month sensor telemetry and calibrated 24-hour ahead XGBoost fill-level predictions.',
      stack: 'Python · XGBoost · Pandas · NumPy · Time-Series Feature Engineering',
      flow: ['100 Monitored Bins', '876,000 Hourly Rows', 'Temporal Features', '24h XGBoost Forecast'],
    },
    {
      file: '11-agrisathi.svg',
      num: '06',
      title: 'AgriSathi — Smart Farmer Assistant',
      domain: 'APPLIED ML · AGRI-TECH · FULL-STACK',
      status: 'COMPLETED & DEPLOYED (GITHUB PAGES)',
      problem: 'Smallholder farmers lack unified, accessible guidance on soil N-P-K suitability, early crop disease, and weather-aware spraying.',
      objective: 'Combine crop recommendation, plant pathology classification, and agro-weather advisory in a resilient web application.',
      solution: 'React 18.3 frontend backed by Express 4.21 + TypeScript, SQLite WAL with migrations, JWT (7d) + 12-round Bcrypt auth, and OpenAPI /api/docs.',
      contribution: 'Built multi-model ML inference, Open-Meteo weather integration, and relational SQLite persistence with health/readiness probes.',
      stack: 'TypeScript · React 18.3 · Express 4.21 · SQLite WAL · JWT · Scikit-Learn',
      flow: ['Soil & Leaf Input', 'Express + JWT API', 'Crop & Pathology ML', 'SQLite + Advisory UI'],
    },
    {
      file: '12-supportsphere-ai.svg',
      num: '07',
      title: 'SupportSphere AI — Multi-Agent Support OS',
      domain: 'MULTI-AGENT GENAI · VECTOR RAG',
      status: 'COMPLETED & DEPLOYED (VERCEL)',
      problem: 'Single-prompt customer support chatbots fail on multi-step intent routing, database lookups, and grounded enterprise documentation.',
      objective: 'Deliver sub-second intent routing and grounded multi-agent resolution with real-time token streaming.',
      solution: 'Six specialized autonomous agents orchestrated with LangChain, FAISS vector RAG knowledge base, FastAPI WebSockets, and React 18.3.',
      contribution: 'Architected modular agent delegation, FAISS semantic indexing, and real-time WebSocket state visualization.',
      stack: 'Python 3.11 · FastAPI · LangChain · FAISS · React 18.3 · TypeScript · WebSockets',
      flow: ['User Query', 'Intent Router Agent', 'FAISS Vector RAG', 'WebSocket Stream'],
    },
    {
      file: '13-emi-intellirisk.svg',
      num: '08',
      title: 'EMI-IntelliRisk — FinTech Credit Underwriting',
      domain: 'FINTECH ML · EXPLAINABLE AI',
      status: 'COMPLETED',
      problem: 'Opaque credit scoring models prevent auditable underwriting decisions and counterfactual affordability guidance.',
      objective: 'Build dual-engine EMI eligibility classification and continuous affordable EMI regression across 404,800 consumer credit records.',
      solution: 'LightGBM & Scikit-Learn models with cost-sensitive calibration, Huber regression, TreeSHAP attribution, MLflow tracking, and Streamlit + SQLite CRUD.',
      contribution: 'Implemented leakage-free pipeline, TreeSHAP counterfactual stress-testing, and MLflow experiment logging.',
      stack: 'Python · LightGBM · Scikit-Learn · TreeSHAP · MLflow · Streamlit · SQLite',
      flow: ['404,800 Credit Rows', 'Leakage-Free Split', 'LightGBM + Huber', 'TreeSHAP + Streamlit'],
    },
    {
      file: '14-neurovision.svg',
      num: '09',
      title: 'NeuroVision & DeepFER-Live — Real-Time Vision',
      domain: 'OBJECT DETECTION · EMOTION CNN',
      status: 'DEPLOYED (NEUROVISION) · COMPLETED (DEEPFER)',
      problem: 'Real-time video analytics require balanced precision/recall and low-latency frame processing on standard hardware.',
      objective: 'Deliver custom YOLO object detection (NeuroVision) and live 7-class facial emotion classification (DeepFER-Live).',
      solution: 'Annotated and augmented custom datasets for YOLO fine-tuning with OpenCV inference, plus a custom FER-2013 CNN in TensorFlow/Keras.',
      contribution: 'Trained and evaluated mAP detection models and integrated real-time OpenCV webcam bounding-box pipelines.',
      stack: 'Python · YOLO · OpenCV · TensorFlow / Keras · React 19 · TypeScript · Vite',
      flow: ['Video / Webcam Frame', 'OpenCV Preprocess', 'YOLO / FER-2013 CNN', 'Live Overlay UI'],
    },
    {
      file: '15-developerzip.svg',
      num: '10',
      title: 'DeveloperZip — Native Project Packager',
      domain: 'SYSTEMS TOOLING · DESKTOP APP',
      status: 'COMPLETED & DEPLOYED (GITHUB PAGES + TAURI)',
      problem: 'Archiving or sharing developer repositories manually often includes bloated dependency folders like node_modules and build caches.',
      objective: 'Provide a fast, cross-platform desktop utility that inspects project trees and strips non-essential build artifacts safely.',
      solution: 'Native Tauri v2 + Rust backend analyzing Node.js, Rust, Python, and Java project structures with a React 18.2 + TypeScript UI.',
      contribution: 'Built Rust directory walker and artifact filter rules preserving repository integrity while reducing bundle size.',
      stack: 'Tauri v2 · Rust · React 18.2 · TypeScript',
      flow: ['Project Directory', 'Rust Tree Analyzer', 'Artifact Filter Rules', 'Clean Zip Archive'],
    },
  ];

  for (const p of projects) {
    const probL = wrapLines(p.problem, 400, 12);
    const objL = wrapLines(p.objective, 400, 12);
    const solL = wrapLines(p.solution, 400, 12);
    const contL = wrapLines(p.contribution, 400, 12);

    const r1H = Math.max(probL.length, objL.length) * 17 + 34;
    const r2Y = 122 + r1H + 14;
    const r2H = Math.max(solL.length, contL.length) * 17 + 34;
    const flowY = r2Y + r2H + 18;
    const stackY = flowY + 66;
    const totalH = stackY + 26;

    const body = `
  <rect x="0.5" y="0.5" width="959" height="${totalH - 1}" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="2" x2="960" y2="2" stroke="${C.accent}" stroke-width="2" />

  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.6">CASE STUDY ${p.num} // ${esc(p.domain)}</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">${esc(p.status)}</text>
  <line x1="48" y1="46" x2="912" y2="46" stroke="${C.border}" stroke-width="1" />
  <text x="48" y="82" font-family="${F.display}" font-size="24" font-weight="700" fill="${C.ink}">${esc(p.title)}</text>
  <line x1="48" y1="98" x2="912" y2="98" stroke="${C.border}" stroke-width="1" />

  <!-- Row 1: Problem & Objective -->
  <rect x="48" y="114" width="420" height="${r1H}" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <text x="64" y="136" font-family="${F.mono}" font-size="9.5" fill="${C.accent}">PROBLEM</text>
  ${drawLines(probL, 64, 156, 17, F.body, 12, C.ink)}

  <rect x="492" y="114" width="420" height="${r1H}" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <text x="508" y="136" font-family="${F.mono}" font-size="9.5" fill="${C.accent}">OBJECTIVE</text>
  ${drawLines(objL, 508, 156, 17, F.body, 12, C.ink)}

  <!-- Row 2: Solution & Engineering Contribution -->
  <rect x="48" y="${r2Y}" width="420" height="${r2H}" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <text x="64" y="${r2Y + 22}" font-family="${F.mono}" font-size="9.5" fill="${C.accent}">SOLUTION &amp; ARCHITECTURE</text>
  ${drawLines(solL, 64, r2Y + 42, 17, F.body, 12, C.ink)}

  <rect x="492" y="${r2Y}" width="420" height="${r2H}" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
  <text x="508" y="${r2Y + 22}" font-family="${F.mono}" font-size="9.5" fill="${C.accent}">ENGINEERING CONTRIBUTION</text>
  ${drawLines(contL, 508, r2Y + 42, 17, F.body, 12, C.ink)}

  <!-- Architecture Mini Flow -->
  ${miniFlow(p.flow, flowY)}

  <!-- Stack Footer -->
  <text x="48" y="${stackY}" font-family="${F.mono}" font-size="10" fill="${C.muted}">STACK: <tspan fill="${C.ink}">${esc(p.stack)}</tspan></text>
`;
    writeSvg(p.file, body, 960, totalH, p.title, p.objective);
  }
}

function buildArchitectureDiagrams() {
  const diagrams = [
    {
      file: '16-ai-ml-pipeline.svg',
      num: '16',
      tag: 'ARCHITECTURE // MACHINE LEARNING LIFECYCLE',
      title: 'Leakage-Controlled ML & Reliability Pipeline',
      nodes: [
        ['01 · PARTITION', 'Stratified Split', '70/15/15 or k-fold CV', 'Untouched test holdout'],
        ['02 · PREPROCESS', 'Inside-Fold Scaling', 'SMOTE resampling', 'Zero target leakage'],
        ['03 · MODELING', 'Train & Calibrate', 'XGBoost / LightGBM / CNN', 'OOD & uncertainty'],
        ['04 · EVALUATE', 'Metrics & XAI', 'PR-AUC / Macro-F1', 'TreeSHAP & Abstention'],
      ],
      foot: 'APPLIED IN: SURFACE AI · PATIENT360 · EMI-INTELLIRISK · SMART BIN SYSTEM',
    },
    {
      file: '17-computer-vision-architecture.svg',
      num: '17',
      tag: 'ARCHITECTURE // COMPUTER VISION',
      title: 'Industrial Inspection & Spatial Explainability Flow',
      nodes: [
        ['01 · INPUT', 'Image / Frame', '224x224 normalization', 'Training-only aug.'],
        ['02 · BACKBONES', 'Multi-Model Tier', 'Custom CNN (59.2 FPS)', 'EfficientNetB0 (98.89%)'],
        ['03 · ARBITRATION', 'Consensus Engine', '3/3 agreement check', 'Disagreement flagging'],
        ['04 · XAI & AUDIT', 'Grad-CAM + DB', 'Spatial defect heatmap', 'SQLite inspections.db'],
      ],
      foot: 'APPLIED IN: SURFACE AI · NEUROVISION · DEEPFER-LIVE',
    },
    {
      file: '18-fullstack-architecture.svg',
      num: '18',
      tag: 'ARCHITECTURE // FULL-STACK APPLICATION',
      title: 'Typed Client, Authenticated API & WAL Persistence',
      nodes: [
        ['01 · CLIENT', 'React / Next.js', 'TypeScript + Tailwind', 'Streaming & polling UI'],
        ['02 · GATEWAY', 'Auth & Validation', 'JWT + Bcrypt + RBAC', 'OpenAPI / Zod schemas'],
        ['03 · SERVICES', 'FastAPI / Express', 'Async coroutines', 'WebSocket telemetry'],
        ['04 · STORAGE', 'Relational & Vector', 'SQLite WAL / PostgreSQL', 'FAISS semantic index'],
      ],
      foot: 'APPLIED IN: AGRISATHI · SUPPORTSPHERE AI · AI CLIPPING STUDIO · RELEASCOPE',
    },
    {
      file: '19-cloud-infrastructure.svg',
      num: '19',
      tag: 'ARCHITECTURE // CLOUD DEPLOYMENT',
      title: 'Split AWS Production Topology (ap-south-1)',
      nodes: [
        ['01 · EDGE SPA', 'AWS Amplify', 'React 18 Vite bundle', 'Global CDN + HTTPS'],
        ['02 · PROXY', 'Caddy TLS (443)', 'Automatic HTTPS certs', 'Reverse proxy to :3001'],
        ['03 · COMPUTE', 'AWS EC2 + Docker', 'c7i-flex.large Compose', 'Express + EBS volume'],
        ['04 · VAULT & LOGS', 'S3 + CloudWatch', 'AES256 + SHA-256 S3', 'awslogs /releascope/app'],
      ],
      foot: 'APPLIED IN: RELEASCOPE PRODUCTION DEPLOYMENT (AWS AMPLIFY + EC2 + S3 + CLOUDWATCH)',
    },
    {
      file: '20-iot-architecture.svg',
      num: '20',
      tag: 'ARCHITECTURE // IOT & EMBEDDED',
      title: 'Connected Device Telemetry & Hardware Design',
      nodes: [
        ['01 · SENSORS', 'Physical Edge', 'Environmental & load', 'Hardware polling'],
        ['02 · FIRMWARE', 'Embedded C / ESP32', 'UART / SPI / I2C buses', 'Duty-cycled sleep'],
        ['03 · PROTOCOL', 'M2M Connectivity', 'GOI Reg. 470097-001', 'Resilient payload frame'],
        ['04 · INGESTION', 'Cloud Telemetry', 'Time-series storage', '24h ML forecasting'],
      ],
      foot: 'APPLIED IN: GOI DESIGN REGISTRATION NO. 470097-001 · SMART BIN SYSTEM',
    },
    {
      file: '21-devops-lifecycle.svg',
      num: '21',
      tag: 'ARCHITECTURE // DEVOPS & RELEASE ASSURANCE',
      title: 'Deterministic CI/CD Diagnostics & Policy Gates',
      nodes: [
        ['01 · POLLER', 'GitHub REST API', '500-branch discovery', 'ETag 304 + Deletion Guard'],
        ['02 · REDACTOR', 'Security Hygiene', '10 MB log stream cap', 'Token/key sanitization'],
        ['03 · ANALYZER', '47-Rule Engine', 'Directional diff grounder', '6-check patch validator'],
        ['04 · RELEASE GATE', 'Human Authority', '528/528 Vitest suite', 'BLOCKS on CI failure'],
      ],
      foot: 'APPLIED IN: RELEASCOPE · DEPLOYPULSE · GITHUB ACTIONS AUTOMATION',
    },
    {
      file: '22-data-engineering-pipeline.svg',
      num: '22',
      tag: 'ARCHITECTURE // DATA ENGINEERING WORKFLOW',
      title: 'Distributed Clinical Lakehouse & Feature Pipeline',
      nodes: [
        ['01 · STORAGE', 'Apache Hadoop', 'HDFS distributed store', '101,766 encounters'],
        ['02 · WAREHOUSE', 'Apache Hive 3.1.3', 'Schema-on-read tables', 'Partitioned queries'],
        ['03 · TRANSFORM', 'PySpark 3.5.1', 'Distributed feature ETL', '71,518 unique patients'],
        ['04 · RISK ENGINE', 'XGBoost + SHAP', 'PR-AUC / ROC-AUC', 'FastAPI risk scoring'],
      ],
      foot: 'APPLIED IN: PATIENT360 BIG DATA HEALTHCARE ANALYTICS',
    },
  ];

  for (const d of diagrams) {
    const boxes = d.nodes.map(([tag, title, l1, l2], i) => {
      const x = 48 + i * 222, y = 104, w = 198, h = 114;
      const arr = i < 3
        ? `<line x1="${x + w}" y1="${y + h / 2}" x2="${x + w + 20}" y2="${y + h / 2}" stroke="${C.accent}" stroke-width="1.3" />
           <polygon points="${x + w + 24},${y + h / 2} ${x + w + 18},${y + h / 2 - 3.5} ${x + w + 18},${y + h / 2 + 3.5}" fill="${C.accent}" />`
        : '';
      return `
  <g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${C.surface}" stroke="${C.border}" stroke-width="1" />
    <line x1="${x}" y1="${y}" x2="${x + w}" y2="${y}" stroke="${i === 0 || i === 3 ? C.accent : C.border}" stroke-width="2" />
    <text x="${x + 14}" y="${y + 22}" font-family="${F.mono}" font-size="9" fill="${C.accent}">${esc(tag)}</text>
    <text x="${x + 14}" y="${y + 44}" font-family="${F.display}" font-size="16" font-weight="700" fill="${C.ink}">${esc(title)}</text>
    <line x1="${x + 14}" y1="${y + 56}" x2="${x + w - 14}" y2="${y + 56}" stroke="${C.border}" stroke-width="1" />
    <text x="${x + 14}" y="${y + 76}" font-family="${F.body}" font-size="11.5" fill="${C.muted}">${esc(l1)}</text>
    <text x="${x + 14}" y="${y + 96}" font-family="${F.body}" font-size="11.5" fill="${C.muted}">${esc(l2)}</text>
    ${arr}
  </g>`;
    }).join('');

    writeSvg(d.file, `
  <rect x="0.5" y="0.5" width="959" height="259" fill="${C.bg}" stroke="${C.border}" stroke-width="1" />
  <line x1="0" y1="2" x2="960" y2="2" stroke="${C.accent}" stroke-width="2" />
  <text x="48" y="34" font-family="${F.mono}" font-size="10" fill="${C.accent}" letter-spacing="1.6">SECTION ${d.num} // ${esc(d.tag)}</text>
  <text x="912" y="34" text-anchor="end" font-family="${F.mono}" font-size="10" fill="${C.muted}">SYSTEM ARCHITECTURE</text>
  <line x1="48" y1="46" x2="912" y2="46" stroke="${C.border}" stroke-width="1" />
  <text x="48" y="80" font-family="${F.display}" font-size="22" font-weight="700" fill="${C.ink}">${esc(d.title)}</text>
  ${boxes}
  <text x="48" y="242" font-family="${F.mono}" font-size="9.5" fill="${C.muted}">${esc(d.foot)}</text>
`, 960, 260, d.title, d.tag);
  }
}

buildProjectCaseStudies();
buildArchitectureDiagrams();
