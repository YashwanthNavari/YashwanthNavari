<p align="center">
  <img src="assets/editorial/archive-cover.svg" width="100%" alt="Navari Yashwanth Reddy — Data Science, AI, Machine Learning, and Software Engineering Portfolio" />
</p>

<p align="center">
  <a href="https://navariyashwanthreddy.vercel.app/">Portfolio</a> &nbsp;·&nbsp;
  <a href="https://www.linkedin.com/in/navari-yashwanth-reddy/">LinkedIn</a> &nbsp;·&nbsp;
  <a href="https://github.com/YashwanthNavari">GitHub</a> &nbsp;·&nbsp;
  <a href="https://hackindia.org/profile/navari_yashwanth_reddy">HackIndia</a> &nbsp;·&nbsp;
  <a href="https://www.wemakedevs.org/yashwanthreddy">WeMakeDevs</a>
</p>

---

## Chapter 01 · Professional Identity & Introduction

I am **Navari Yashwanth Reddy**, a **B.Tech Data Science** student at **Woxsen University** in Hyderabad, Telangana, India. My engineering work connects **Data Science**, **Artificial Intelligence**, **Machine Learning**, **Deep Learning**, **Computer Vision**, **Full-Stack Software Engineering**, **Cloud Engineering**, **DevOps**, and **IoT Systems**.

Across my academic and project work, I focus on building complete, inspectable systems rather than isolated model demonstrations. When I train a computer vision classifier or a tabular risk model, I treat the surrounding software—leakage-controlled data pipelines, spatial or feature-level explainability, typed **FastAPI** or **Express** backends, **SQLite WAL** or **PostgreSQL** persistence, **React / Next.js** operator interfaces, and **AWS / Docker** deployment—as part of the same engineering problem. Alongside software and AI systems, I hold a **Government of India Design Registration (No. 470097-001)** for an **IoT Connectivity Device**.

---

## Chapter 02 · My Engineering Journey

<p align="center">
  <img src="assets/editorial/journey-timeline.svg" width="100%" alt="Navari Yashwanth Reddy Engineering Chronology 2023 to Present" />
</p>

### Academic Foundation (2023)
My engineering progression began in **2023** at **Woxsen University** upon entering the **B.Tech Data Science** program. Early coursework focused on programming fundamentals, discrete logic, data structures, and breaking complex problems into verifiable computational steps.

### Development of Engineering Skills (2024)
In **2024**, I expanded from core syntax into systems-level thinking—studying relational database design, object-oriented design patterns, computer networks, and supervised/unsupervised machine learning. During this period, I completed **14 verified technical certifications** across **Duke University**, **University of Alberta**, **UC Irvine**, **NYU Tandon School of Engineering**, **Fractal Analytics**, **Packt**, **Georgia Tech**, **Technion**, and **HackerRank**, connecting algorithmic theory with **Python**, **Java**, **Go**, **Embedded C**, and **React** implementations.

### Applied Engineering & Hardware Innovation (2025)
In **2025**, my work shifted from standalone exercises to domain-specific engineering systems. I registered the **IoT Connectivity Device** with the Intellectual Property Office, Government of India (**Design Registration No. 470097-001**, August 2025), and built applied machine learning platforms in healthcare (**StrokeGuard.ai**, **Heart Disease Risk Prediction**) and agriculture (**AgriSathi**).

### Production-Oriented Development & Internships (2026)
In **2026**, through industry internships at **Innovexis** and **InAmigos Foundation** as well as national hackathons (**Cloudinary AI Hackathon 2026**, **First Commit — Bharat Builds Tour 2026**), my focus matured into production-oriented engineering: authentication (**JWT**, **Bcrypt**, **RBAC**), automated testing (**Vitest**), **AWS EC2 / Amplify / S3 / CloudWatch** deployment, **Docker Compose** + **Caddy** HTTPS reverse proxying, and model explainability (**Grad-CAM**, **TreeSHAP**).

---

## Chapter 03 · Engineering Decision-Making & Development Methodology

Every engineering project I undertake follows a reproducible **development methodology**—from problem framing and split isolation to baseline-vs-transfer ablation, deterministic policy gates, and observable deployment:

1. **Model Selection & Latency Trade-Offs** — Rather than defaulting to the largest backbone, I benchmark lightweight scratch architectures against transfer-learning models on target hardware. In **Surface AI**, comparing a 422K-parameter Custom CNN (`16.9 ms` / `59.2 FPS`, `91.11%` accuracy) against Fine-Tuned EfficientNetB0 (`25.9 ms` / `38.6 FPS`, `98.89%` accuracy) quantifies the exact cost of the final `7.78%` accuracy gain for edge vs. server deployment.
2. **Imbalanced Data & Leakage Prevention** — In clinical and financial risk datasets (**Patient360** at `11.16%` readmission rate; **EMI-IntelliRisk** across `404,800` records), I evaluate with **PR-AUC**, **ROC-AUC**, **Macro-F1**, and recall rather than accuracy alone, and isolate scaling and **SMOTE** resampling strictly inside cross-validation folds.
3. **Model Reliability & Explainability** — Predictions that cannot be inspected or abstained on are brittle in production. I pair vision models with **Grad-CAM** spatial heatmaps and reliability pipelines (`compute_reliability_metrics_v3.py`, consensus arbitration, calibration, OOD/uncertainty estimation, and abstention), and tabular models with **TreeSHAP** attributions.
4. **Backend APIs, Persistence & Maintainability** — I separate typed client state (**React / Next.js / TypeScript**) from stateless or WAL-backed APIs (**FastAPI**, **Express** + **SQLite WAL** or **PostgreSQL**), enforce **JWT / Bcrypt / RBAC** boundaries, and lock critical logic behind automated **Vitest** or **Pytest** suites.
5. **Deployment & Failure Handling** — In **Releascope**, CI/CD logs are redacted before persistence, polled with conditional `ETag` (`304`) caching and Deletion Guards, and gated by deterministic rules so no autonomous AI suggestion can override a failing test suite.

---

## Chapter 04 · Technical Expertise

<p align="center">
  <img src="assets/editorial/technical-foundation.svg" width="100%" alt="14-Category Technical Expertise Matrix for Navari Yashwanth Reddy" />
</p>

- **Programming & Systems:** `Python` for ML/FastAPI services; `TypeScript` and `JavaScript` for React/Next.js and Node.js backends; `SQL` for relational modeling; `Embedded C/C++` for microcontrollers; `Java`, `Go`, and `Rust` (Tauri v2).
- **Data, AI & Vision:** `TensorFlow / Keras`, `PyTorch`, `Scikit-Learn`, `LightGBM`, `XGBoost`, `OpenCV`, `YOLO`, `Grad-CAM`, `SHAP`, `FAISS`, `Faster-Whisper`, `Silero VAD`, `Hadoop`, `Hive`, `PySpark`, `MLflow`.
- **Web, Cloud & DevOps:** `React`, `Next.js`, `FastAPI`, `Flask`, `Express.js`, `PostgreSQL`, `MySQL`, `SQLite (WAL)`, `AWS (EC2, Amplify, S3, CloudWatch)`, `Docker`, `Caddy`, `GitHub Actions`, `Vitest`.

---

## Chapter 05 · Detailed Flagship Project Case Studies

### 01 · Surface AI — Industrial Steel Surface-Defect Inspection & Explainable Vision

<p align="center">
  <a href="https://github.com/YashwanthNavari/Surface-AI">
    <img src="assets/projects/project-surface-ai.svg" width="100%" alt="Surface AI — Industrial Vision and Grad-CAM Case Study" />
  </a>
</p>

- **Project Overview:** An end-to-end manufacturing computer vision platform built to classify six steel surface defect morphologies (*Crazing, Inclusion, Patches, Pitted Surface, Rolled-in Scale, Scratches*) on the **NEU-CLS** benchmark (1,800 grayscale images, stratified 70/15/15 split with 270 untouched test images).
- **Verified Benchmark Results:**
  - **EfficientNetB0 (Fine-Tuned):** **98.89%** test accuracy, **98.89%** Macro F1 (`3/270` misclassified), `25.9 ms` CPU latency (`38.6 FPS`), `4.21M` parameters (`29.2 MB`).
  - **EfficientNetB0 (Frozen):** **98.15%** test accuracy, `31.9 ms` CPU latency (`31.4 FPS`).
  - **Custom 4-Stage CNN (Scratch):** **91.11%** test accuracy, **90.93%** Macro F1, `422,086` parameters (`4.9 MB`), **16.9 ms** CPU latency (**59.2 FPS**) — demonstrating edge suitability.
  - **HOG + GLCM + SVM Baseline:** `92.22%` test accuracy (`10.7 ms`, `93.5 FPS`).
- **Architecture & Engineering Contribution:**
  - Strict training-only augmentation (flips, $\pm 15^\circ$ rotation, $\pm 10\%$ zoom) isolated from validation and test splits.
  - **Multi-Model Consensus Arbitration Engine** comparing predictions across the 3 neural models to flag disagreements for manual inspection.
  - **Grad-CAM Spatial Explainability** overlays verifying attention aligns with physical defect morphologies, exposed via an asynchronous **FastAPI** backend, **React 18 + Vite** workstation, and **SQLite** (`inspections.db`) audit logging.
- **Status:** Completed & Deployed · [SOURCE CODE](https://github.com/YashwanthNavari/Surface-AI) &nbsp;|&nbsp; [LIVE DEMO](https://surface-ai-theta.vercel.app)

---

### 02 · Releascope — Evidence-Backed Software Delivery Intelligence & AWS Release Assurance

- **Project Overview:** Built on the DeployPulse engineering core, Releascope correlates real-time **GitHub Actions** CI/CD failures, grounds code modifications using directional diff polarity, executes optional local LLM inference, archives **SHA-256** canonical evidence bundles to **Amazon S3**, and enforces deterministic policy gates.
- **Technical Implementation & Cloud Infrastructure:**
  - **Frontend:** **React 18.3 + Vite** SPA hosted on **AWS Amplify** (`ap-south-1`, Mumbai), featuring a Settings & Runtime Administration Center, Code Studio (with path-traversal protection and TypeScript AST validation), and Releascope Journal.
  - **Backend & Persistence:** **Express + TypeScript** API on **Node.js 24 LTS** with **SQLite WAL** persistence on an EBS volume, running inside **Docker Compose** on **AWS EC2 (`c7i-flex.large`)** behind **Caddy** automatic HTTPS (`127.0.0.1:3001`).
  - **Monitoring & Diagnostics:** 30-second GitHub poller supporting 500-branch discovery, HTTP `304` ETag caching, Deletion Guard, `10 MB` capped log streaming, secret redaction (`sanitizeGitHubMessage()`), and a **47-rule deterministic failure analyzer**.
  - **Cloud Observability & Security:** **AES256 + SHA-256** evidence archival to private **AWS S3**, **CloudWatch** (`awslogs` driver at `/releascope/app`), and optional 100% local **Ollama (`qwen2.5-coder:3b`)** inference with a **6-check unified diff validator**.
  - **Verification:** **528 / 528 passing Vitest tests**, plus validated against both a controlled CRC32 arithmetic defect (`YashwanthNavari/testingfile`) and a simulated Winter Hacks 2026 scenario (`build-bros/winter-relief-dispatch`).
- **Status:** Deployed on AWS · [SOURCE CODE](https://github.com/YashwanthNavari/releascope) &nbsp;|&nbsp; [LIVE DEMO](https://main.d2t0fkmgdd1yme.amplifyapp.com) &nbsp;|&nbsp; [HEALTH API](https://13.206.198.78.sslip.io/api/health)

---

### 03 · AI Clipping Studio — Speech AI Transcription & Highlight Detection Platform

- **Project Overview:** A full-stack speech intelligence and automated video-clipping platform designed to transcribe long-form video/audio, generate word-accurate subtitles, and score high-impact segments for short-form extraction.
- **Completed Architecture & Implementation:**
  - **Backend (`FastAPI`):** Integrates **Faster-Whisper** for high-throughput speech-to-text transcription and **Silero Voice Activity Detection (VAD)** to filter silence and stabilize segmentation.
  - **Timestamp & Subtitle Pipeline:** Generates **word-level timestamps** and exports structured **SRT**, **WebVTT**, and **JSON** transcription outputs.
  - **AI Highlight Detection:** Implements a **seven-factor weighted scoring** engine to rank candidate clip windows by semantic density, pacing, and structural cues.
  - **Frontend (`Next.js 15`):** Interactive interface for uploading media, inspecting word-level transcripts, and reviewing scored highlight candidates.
- **Planned Roadmap (Distinguished from Completed Features):** Automated server-side video rendering and frame-accurate FFmpeg clip export are planned next phases.
- **Status:** Feature-Complete Core Pipeline (Private / Active Development; Automated Video Rendering Planned)

---

### 04 · Patient360 — Distributed Big Data Clinical Lakehouse & Readmission Risk Platform

<p align="center">
  <a href="https://github.com/YashwanthNavari/Patient360-Big-Data-Analytics">
    <img src="assets/projects/project-patient360.svg" width="100%" alt="Patient360 — Clinical Big Data Lakehouse and XGBoost Case Study" />
  </a>
</p>

- **Project Overview:** Scalable clinical lakehouse and explainable AI platform for 30-day hospital readmission risk stratification, processing **101,766 inpatient encounters across 71,518 unique patients** (1999–2008, 130 US hospitals, **UCI Diabetes 130-US** dataset, `11.16%` readmission rate) evaluated with **PR-AUC** and **ROC-AUC**.
- **Technical Implementation:** **Apache Hadoop 3.3.6 (HDFS)** storage, **Apache Hive 3.1.3** data warehousing, and **Apache Spark 3.5.1 / PySpark** feature pipelines feeding leakage-controlled **XGBoost** ensembles with **SHAP** explanations, served via **FastAPI** and **React 18 + TypeScript**.
- **Status:** Completed · [SOURCE CODE](https://github.com/YashwanthNavari/Patient360-Big-Data-Analytics)

---

### 05 · Smart Bin System — Time-Series Waste Fill-Level Forecasting

- **Project Overview:** Predictive waste-management modeling system built to forecast urban bin fill levels 24 hours ahead for route and collection optimization.
- **Technical Implementation:** Trained an **XGBoost** regression/forecasting model on a dataset of **876,000 hourly aggregated observations** spanning **100 monitored bins** over a **24-month collection period**, targeting a **24-hour prediction horizon**.
- **Status:** Completed ML Modeling Project (Documented on [Portfolio](https://navariyashwanthreddy.vercel.app/))

---

### 06–09 · Additional Flagship Systems

<p align="center">
  <img src="assets/projects/project-agrisathi-releascope.svg" width="100%" alt="AgriSathi and Releascope Case Studies" />
</p>

<p align="center">
  <img src="assets/projects/project-supportsphere-emi.svg" width="100%" alt="SupportSphere AI and EMI-IntelliRisk Case Studies" />
</p>

<p align="center">
  <img src="assets/projects/project-neurovision-developerzip.svg" width="100%" alt="NeuroVision, DeepFER-Live, and DeveloperZip Case Studies" />
</p>

| System | Engineering Highlights | Links |
| :--- | :--- | :--- |
| **AgriSathi** | Crop recommendation, leaf pathology diagnosis, Open-Meteo advisory; React 18.3, Express 4.21, SQLite WAL, JWT (7d) + 12-round Bcrypt, OpenAPI `/api/docs`. | [SOURCE CODE](https://github.com/YashwanthNavari/agrisathi--smart-farmer-assistant) · [LIVE DEMO](https://yashwanthnavari.github.io/agrisathi--smart-farmer-assistant/) |
| **SupportSphere AI** | 6-agent autonomous customer support OS with **FAISS** vector RAG, **LangChain**, **FastAPI** WebSocket streaming, and **React 18.3 + TypeScript**. | [SOURCE CODE](https://github.com/YashwanthNavari/SupportSphere-AI) · [LIVE DEMO](https://support-sphere-ai-flax.vercel.app) |
| **EMI-IntelliRisk** | Dual-engine **LightGBM** & **Scikit-Learn** credit underwriting (404,800 records), **TreeSHAP** attribution, **MLflow**, **Streamlit** + SQLite CRUD. | [SOURCE CODE](https://github.com/YashwanthNavari/EMI-IntelliRisk) |
| **NeuroVision & DeepFER-Live** | Custom **YOLO** object detection + **OpenCV** inference platform (`React/Vite/TS`), plus real-time FER-2013 7-emotion CNN (`TensorFlow/Keras`). | [NeuroVision CODE](https://github.com/YashwanthNavari/nuerovision-ml-platform) · [LIVE DEMO](https://yashwanthnavari.github.io/nuerovision-ml-platform/) · [DeepFER CODE](https://github.com/YashwanthNavari/DeepFER-Live) |
| **DeveloperZip** | Native desktop codebase packager in **Tauri v2**, **Rust**, **React 18.2**, and **TypeScript** stripping `node_modules` and build caches. | [SOURCE CODE](https://github.com/YashwanthNavari/DeveloperZip-Intelligent-Project-Packaging-for-Software-Developers) · [LIVE DEMO](https://yashwanthnavari.github.io/DeveloperZip-Intelligent-Project-Packaging-for-Software-Developers/) |
| **Smart Campus Network** | Zero-trust access control & intrusion detection simulation in **Python**, **Scikit-Learn**, and **Streamlit**. | [SOURCE CODE](https://github.com/YashwanthNavari/smart-campus-network) · [LIVE DEMO](https://smart-campus-network-k9feappqfunnympjco6gpfs.streamlit.app/) |
| **SecureFlow AI** | Cloudinary AI media intelligence & processing workflow built for HackIndia 2026. | [SOURCE CODE](https://github.com/YashwanthNavari/pixels-to-products-cloudinary-ai-hackathon-2026-build-bros) · [LIVE DEMO](https://pixels-to-products-cloudinary-ai-ha-sigma.vercel.app) |

---

## Chapter 06 · Systems & Architecture

<p align="center">
  <img src="assets/architecture/ml-vision-workflow.svg" width="100%" alt="Machine Learning and Computer Vision Pipeline Architecture" />
</p>

<p align="center">
  <img src="assets/architecture/fullstack-cloud-iot.svg" width="100%" alt="Full-Stack, Cloud, and IoT-to-Cloud Architecture" />
</p>

---

## Chapter 07 · Professional Experience

### Data Science with Gen AI Intern — **Innovexis**
*01 Jul 2026 – 01 Oct 2026 (3 Months · Remote · Completed & Verified)*
- Developed machine learning and deep learning pipelines alongside LLM-integrated applications using **Python**.
- Contributed to end-to-end model evaluation, prompt/workflow integration, and intelligent application delivery.
- Awarded both an official **Internship Completion Certificate** and an executive **Letter of Recommendation**.

### AI Web Development Intern — **InAmigos Foundation (IAF)**
*23 Jun 2026 – 06 Jul 2026 (Verified Certificate)*
- Engineered responsive **React** and **JavaScript** frontend components and integrated **REST APIs**.
- Connected AI-assisted features into production web workflows, accelerating frontend delivery timelines.

---

## Chapter 08 · Engineering Achievements & Technical Milestones

An index of verified engineering milestones connecting each technical outcome to its experimental context and repository evidence.

| Achievement | Verified Scope & Experimental Context | System / Evidence |
| :--- | :--- | :--- |
| **Industrial Steel-Defect Classification & Reliability** | `98.89%` test accuracy & Macro-F1 (Fine-Tuned EfficientNetB0, `3/270` misclassified on untouched NEU-CLS test split); `59.2 FPS` / `4.9 MB` (Custom 4-Stage CNN); Grad-CAM + `compute_reliability_metrics_v3.py` | [Surface-AI](https://github.com/YashwanthNavari/Surface-AI) |
| **Automated CI/CD Release Assurance on AWS** | `528 / 528` passing Vitest tests; `47`-rule deterministic failure analyzer; Docker Compose + Caddy HTTPS on AWS EC2 + Amplify + AES256 S3 + CloudWatch | [releascope](https://github.com/YashwanthNavari/releascope) |
| **Clinical Big Data Lakehouse & Risk Stratification** | `101,766` inpatient encounters (`71,518` patients, UCI Diabetes 130-US); Hadoop HDFS + Hive + PySpark + leakage-controlled XGBoost + SHAP | [Patient360](https://github.com/YashwanthNavari/Patient360-Big-Data-Analytics) |
| **Speech AI Transcription & Highlight Scoring** | FastAPI + Next.js 15 pipeline with Faster-Whisper, Silero VAD, word-level timestamps (SRT/WebVTT/JSON), and 7-factor weighted highlight scoring *(automated rendering planned)* | AI Clipping Studio *(Private)* |
| **24-Hour Predictive Waste Fill-Level Forecasting** | XGBoost forecasting model trained on `876,000` hourly observations across `100` monitored bins over `24` months for a `24`-hour prediction horizon | [Portfolio](https://navariyashwanthreddy.vercel.app/) |
| **Formal Hardware Intellectual Property** | **Government of India Design Registration No. 470097-001** (*IoT Connectivity Device*, Intellectual Property Office, August 2025) | [Chapter 09](#chapter-08--research-and-recognition) |

---

<a id="chapter-08--research-and-recognition"></a>

## Chapter 09 · Innovation & Intellectual Property

<p align="center">
  <img src="assets/editorial/patent-plate.svg" width="100%" alt="Government of India Design Registration No. 470097-001 — IoT Connectivity Device" />
</p>

- **Registered Design:** *IoT Connectivity Device* — **Design Registration No. 470097-001**
- **Issuing Authority:** Intellectual Property Office, Government of India (**August 2025**)
- **Engineering Significance:** Translates connected-systems architecture—bridging edge sensor telemetry, microcontroller serial buses, and power-conscious M2M communication—into a formally protected hardware design.

---

## Chapter 10 · Research & Publications, Hackathons & Certifications

### Research & Publications
- **Accepted Manuscript (Awaiting Publication): *Risk-Calibrated Adaptive Multi-Agent Orchestration***
  - **Problem Investigated:** Standard multi-agent LLM workflows often route queries with fixed confidence assumptions, compounding errors when upstream tool or retrieval steps are uncertain.
  - **Objective & Proposed Approach:** Investigates adaptive orchestration policies that calibrate routing and execution decisions against estimated task risk, building on deterministic fallback and arbitration patterns.
  - **Status:** Accepted manuscript (not yet published).
- **Applied Empirical Research:** Comparative benchmarking of scratch CNNs vs. transfer learning under CPU latency constraints (**Surface AI**), and leakage-controlled clinical risk modeling (**Patient360**).

### Hackathons & Technical Events
- **Pixels to Products — Cloudinary AI Hackathon 2026** *(HackIndia · Team Build Bros · Sep 15, 2026)* — Built and deployed *SecureFlow AI* for unified AI media tagging, moderation, and transformation.
- **First Commit — Bharat Builds Tour 2026** *(WeMakeDevs × AWS · Sep 20, 2026)* — Participated in Event 01 of the Bharat Builds Tour, collaborating on cloud-backed rapid prototyping.

### Verified Certifications (14 Credentials)

| Domain Group | Certifications & Issuing Organizations | Technical Focus |
| :--- | :--- | :--- |
| **Software & Algorithms** | **Duke University** (*Java Programming: Solving Problems with Software*) · **University of Alberta** (*Object-Oriented Design & Design Patterns*) · **Packt** (*Data Structures & Algorithms Using Python*) · **HackerRank** (*Frontend Developer React*, *Go Basic*) | Data structures, OOP patterns, reactive UI engineering, and systems programming |
| **IoT & Embedded Systems** | **UC Irvine** (*The Arduino Platform & C Programming*, *Interfacing with the Arduino Microcontroller*) | Embedded C firmware, GPIO/serial interfacing, and microcontroller hardware |
| **Security & Emerging Tech** | **NYU Tandon** (*Introduction to Cyber Attacks & Defensive Systems*) · **Fractal Analytics** (*Quantum Computing For Everyone*) · **Technion** (*Nanotechnology and Nanosensors*) | Network defense, threat modeling, and foundational quantum/sensor concepts |
| **Communication** | **Georgia Institute of Technology** (*Professional Technical Communications*) | Technical documentation and engineering specification writing |

---

## Chapter 11 · GitHub Engineering Analytics

Automated daily data report synchronized from the GitHub REST/GraphQL API and contribution calendar. Account-wide GitHub repository metrics (`32` repositories) are tracked separately from curated portfolio project counts (`29` projects).

<p align="center">
  <img src="assets/analytics/analytics-overview.svg" width="100%" alt="GitHub Account Overview Analytics" />
</p>

<p align="center">
  <img src="assets/analytics/contribution-calendar.svg" width="100%" alt="GitHub 365-Day Contribution Calendar" />
</p>

<p align="center">
  <img src="assets/analytics/contribution-trends.svg" width="100%" alt="GitHub Monthly and Weekly Contribution Trends" />
</p>

<p align="center">
  <img src="assets/analytics/language-analysis.svg" width="100%" alt="GitHub Byte-Weighted Language Analysis" />
</p>

<p align="center">
  <img src="assets/analytics/repository-rankings.svg" width="100%" alt="GitHub Repository Rankings and Recent Activity" />
</p>

<p align="center">
  <img src="assets/analytics/development-activity.svg" width="100%" alt="GitHub Development Activity Breakdown" />
</p>

---

## Chapter 12 · Current Direction & Professional Network

I am continuing to build at the intersection of **explainable computer vision**, **speech & multi-agent AI**, **leakage-controlled ML**, and **AWS/Docker production engineering**.

| Platform | Profile Link |
| :--- | :--- |
| **Portfolio** | [navariyashwanthreddy.vercel.app](https://navariyashwanthreddy.vercel.app/) |
| **LinkedIn** | [linkedin.com/in/navari-yashwanth-reddy](https://www.linkedin.com/in/navari-yashwanth-reddy/) |
| **GitHub** | [github.com/YashwanthNavari](https://github.com/YashwanthNavari) |
| **HackIndia** | [hackindia.org/profile/navari_yashwanth_reddy](https://hackindia.org/profile/navari_yashwanth_reddy) |
| **WeMakeDevs** | [wemakedevs.org/yashwanthreddy](https://www.wemakedevs.org/yashwanthreddy) |
| **Email** | [ekomotsu@gmail.com](mailto:ekomotsu@gmail.com) |

---

## Chapter 13 · Signed Conclusion

<p align="center">
  <img src="assets/editorial/signed-colophon.svg" width="100%" alt="Signed Conclusion — Navari Yashwanth Reddy" />
</p>
