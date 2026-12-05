const BASE_PATH = import.meta.env.BASE_URL || '/';

export const projectsData = [
  {
    id: 'autovaluate-ai',
    title: 'AutoValuate AI — Dual-Engine Valuation Suite',
    url: 'https://github.com/harshitthek/used-bike-price',
    githubUrl: 'https://github.com/harshitthek/used-bike-price',
    demoUrl: 'https://moto-value-ai.vercel.app/',
    hasLiveDemo: true,
    img: `${BASE_PATH}projects/used-bike-price.jpg`,
    blueprintIcon: '🏎️',
    num: 'PORT_01 / ML_STACKING',
    category: 'ml-models',
    categoryLabel: 'DUAL-ENGINE STACKING ML',
    desc: 'Enterprise vehicle valuation suite trained on 40,000+ Indian market transactions, achieving 97.4% R² on motorcycles and 97.3% R² on passenger cars with 5-year forward TCO simulators and SHA-256 certificates.',
    longDesc:
      'Full-stack enterprise automotive resale intelligence platform trained on 40,000+ real-world vehicle listings across India. Features dual CatBoost and XGBoost gradient-boosted stacking ensembles with native categorical brand embeddings, 5-year forward TCO & fuel lifecycle simulator, dealership fleet batch appraisals (up to 50 vehicles), immutable SHA-256 cryptographic valuation certificates, real-time Population Stability Index (PSI) drift monitoring, and 102 passing automated unit tests (58 Pytest + 44 Vitest).',
    tags: ['CATBOOST', 'XGBOOST', 'FASTAPI', 'REACT 19', '5-YR TCO', 'DOCKER', '102 TESTS'],
    badge: '🏎️ PORT_01',
    stats: {
      stat1: '97.4% / 97.3%',
      stat1Lbl: 'R² CONFIDENCE',
      stat2: '40,000+ Rows',
      stat2Lbl: 'DATASET SIZE',
      stat3: '102 Passed',
      stat3Lbl: 'PYTEST & VITEST'
    },
    highlights: [
      'Dual-Engine Stacking Regressors (CatBoost + XGBoost) trained on 32k motorcycles and 8k cars',
      '5-Year Total Cost of Ownership (TCO) lifecycle simulator with interactive depreciation curves',
      'Dealership Fleet Batch Appraisal endpoint evaluating up to 50 vehicles simultaneously',
      'Cryptographic SHA-256 valuation certificates persisted in async SQLite and verifiable via 8-char hash ID',
      'Real-time Population Stability Index (PSI) drift monitoring with zero-downtime hot model reloading'
    ],
    hasInteractiveModal: 'ml-sim',
    statusTag: 'LIVE_VERCEL_APP'
  },
  {
    id: 'securemailscope',
    title: 'SecureMailScope — Encrypted Email Forensics (NTRO)',
    url: 'https://github.com/harshitthek/SecureMailScope',
    githubUrl: 'https://github.com/harshitthek/SecureMailScope',
    demoUrl: 'https://harshitthek.is-a.dev/mailscope',
    hasLiveDemo: true,
    img: `${BASE_PATH}projects/securemailscope.jpg`,
    blueprintIcon: '🔐',
    num: 'PORT_02 / CRYPTO_FORENSICS',
    category: 'systems',
    categoryLabel: 'PASSIVE WIRE & PQC FORENSICS',
    desc: 'Passive network forensic workstation auditing encrypted email transport (SMTP/IMAP/POP3), detecting STRIPTLS downgrades, JA3 fingerprints, X.509 posture, and Post-Quantum Cryptography (ML-KEM) readiness.',
    longDesc:
      'Enterprise-grade passive network forensic framework engineered for Smart India Hackathon (SIH 2026) sponsored by NTRO. Evaluates encrypted mail transport across SMTP, SMTPS, IMAP, IMAPS, POP3, and POP3S from out-of-band PCAPs or live wire taps without active packet injection or payload decryption. Features an interactive 3D WebGL wire topology view, MITRE D3FEND threat matrix, NIST SP 800-52r2 scoring, JA3 fingerprinting, and Post-Quantum Cryptography (PQC) / HNDL risk assessment.',
    tags: ['TYPESCRIPT', 'PYTHON', 'PCAP FORENSICS', 'TLS 1.3', 'PQC / ML-KEM', 'MITRE D3FEND'],
    badge: '🔐 PORT_02',
    stats: {
      stat1: 'Zero-Inject',
      stat1Lbl: 'PASSIVE SENSOR',
      stat2: 'PQC / ML-KEM',
      stat2Lbl: 'CRYPTO AUDIT',
      stat3: 'NIST 800-52r2',
      stat3Lbl: 'COMPLIANCE'
    },
    highlights: [
      'Passive PCAP & wire-tap stream reassembly across ports 25, 465, 587, 143, 993, 110, and 995',
      'Real-time detection of AiTM STRIPTLS downgrade attacks, deprecated SSL/TLS, and static RSA',
      'X.509 DER certificate inspection, JA3 client fingerprinting, and MITRE D3FEND mapping',
      'Interactive 3D WebGL network topology and compliance diff ledger live on harshitthek.is-a.dev/mailscope'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: 'LIVE_FORENSICS_HUB'
  },
  {
    id: 'sql-engine',
    title: 'Neural Text-to-SQL Engine (Qwen2.5-Coder)',
    url: 'https://github.com/harshitthek/SQL_Engine',
    githubUrl: 'https://github.com/harshitthek/SQL_Engine',
    demoUrl: 'https://text-to-sql.here-2007.workers.dev/',
    hasLiveDemo: true,
    img: null,
    blueprintIcon: '🗄️',
    num: 'PORT_03 / TEXT_TO_SQL',
    category: 'ml-models',
    categoryLabel: 'QLORA FINE-TUNED LLM & FASTAPI',
    desc: 'Production Text-to-SQL semantic parser fine-tuned on Yale Spider with Qwen2.5-Coder-1.5B (QLoRA NF4), multi-database dialect execution, rate-limited FastAPI serving, and 233 passing tests.',
    longDesc:
      'End-to-end Text-to-SQL platform trained with QLoRA (4-bit NF4 double quantization, 8-bit Paged AdamW) across Dual NVIDIA T4 GPUs on the Yale Spider benchmark. Strictly isolates inference from database credentials while adapting dialects across SQLite, PostgreSQL, MySQL, and Supabase APIs. Served via Cloudflare Workers and Hugging Face Spaces with sub-3GB RAM CPU weight streaming and 233 passing automated unit & Playwright browser tests.',
    tags: ['PYTORCH', 'QWEN2.5-CODER', 'QLORA', 'FASTAPI', 'GRADIO', 'POSTGRESQL', '233 TESTS'],
    badge: '🗄️ PORT_03',
    stats: {
      stat1: '233 Passed',
      stat1Lbl: 'PYTEST & E2E',
      stat2: 'Qwen2.5-1.5B',
      stat2Lbl: 'QLORA FINE-TUNED',
      stat3: '4 Dialects',
      stat3Lbl: 'SQL EXECUTION'
    },
    highlights: [
      'Distributed DDP QLoRA fine-tuning of Qwen2.5-Coder-1.5B on Yale Spider relational schemas',
      'Sub-3GB RAM CPU weight streaming (low_cpu_mem_usage) with standalone FP16 Kaggle weights',
      'Credential-isolated execution across SQLite, PostgreSQL, MySQL, and passwordless Supabase API',
      'SlowAPI rate-limited FastAPI backend paired with a dual-theme Gradio workstation UI'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: '233_TESTS_PASSING'
  },
  {
    id: 'codebrain',
    title: 'CodeBrain — Multi-Agent QA & Release Guardian',
    url: 'https://github.com/harshitthek/CodeBrain',
    githubUrl: 'https://github.com/harshitthek/CodeBrain',
    demoUrl: 'https://codebrainagent.vercel.app/',
    hasLiveDemo: true,
    img: `${BASE_PATH}projects/codebrain.jpg`,
    blueprintIcon: '🧠',
    num: 'PORT_04 / AGENT_QA',
    category: 'ai-agents',
    categoryLabel: 'ACTOR-CRITIC QA AGENTS',
    desc: 'Autonomous quality engineering platform decomposing PRDs & OpenAPI specs via bounded Actor-Critic LLM reflection loops to synthesize and execute closed-loop HTTP/REST test suites.',
    longDesc:
      'CodeBrain coordinates 6 specialized Django 6 / LangChain / Pydantic v2 agents through a bounded Actor-Critic reflection engine until test rubric convergence (>= 85.0 score). Features async HTTPX execution with DNS-pinned SSRF protection, zero-Docker SQLite Hybrid RAG, automated tutorial notebook AST audits, Fetch AgentChatProtocol 0.3.0 Release Guardian integration, and enterprise JUnit XML / XMind / Excel exports.',
    tags: ['PYTHON 3.12', 'DJANGO 6', 'LANGCHAIN', 'PYDANTIC V2', 'ACTOR-CRITIC', 'RAG'],
    badge: '🧠 PORT_04',
    stats: {
      stat1: '6 Agents',
      stat1Lbl: 'ACTOR-CRITIC LOOP',
      stat2: '61/61 Passed',
      stat2Lbl: 'PYTEST SUITE',
      stat3: 'Hybrid RAG',
      stat3Lbl: 'SQLITE MEMORY'
    },
    highlights: [
      'Bounded Actor-Critic reflection engine iterating generated test suites until >= 85.0 rubric score',
      'Live asynchronous HTTPX API assertion runner protected with DNS-pinned SSRF safeguards',
      'Fetch AgentChatProtocol 0.3.0 Release Guardian integration for interactive human-approved QA runs',
      'Multi-format enterprise exporters for JUnit XML, XMind mind-maps, sanitized Excel workbooks, and JSON'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: 'LIVE_VERCEL_APP'
  },
  {
    id: 'bug-whisper',
    title: 'Bug Whisper — Neural Python Debugger Studio',
    url: 'https://github.com/harshitthek/bug-whisper',
    githubUrl: 'https://github.com/harshitthek/bug-whisper',
    demoUrl: 'https://pypi.org/project/bugwhisper/',
    hasLiveDemo: true,
    img: `${BASE_PATH}projects/bug-whisper.jpg`,
    blueprintIcon: '🐛',
    num: 'PORT_05 / CODE_REPAIR',
    category: 'ai-agents',
    categoryLabel: 'PYODIDE WASM & QWEN 3B LORA',
    desc: 'AI Python debugging studio & PyPI package pairing deterministic CPython/Pyodide WebAssembly execution with a fine-tuned Qwen 2.5 Coder 3B repair model and 2-stage AST verification.',
    longDesc:
      'Published on PyPI as `bugwhisper` with model weights hosted on Kaggle (`bug-whisper-qwen25-coder-3b`). Separates deterministic runtime execution (in-browser Pyodide CPython 3.12 Wasm WebWorker or local CPython) from neural patch synthesis, verifying every candidate patch across Static AST compilation and Dynamic regression sandbox re-execution before surfacing 1-click green/red Monaco DiffEditor patches.',
    tags: ['REACT 19', 'FASTAPI', 'PYODIDE WASM', 'QWEN2.5-3B', 'PYPI', '93 TESTS'],
    badge: '🐛 PORT_05',
    stats: {
      stat1: '93/93 Passed',
      stat1Lbl: 'TEST SUITE',
      stat2: 'PyPI Live',
      stat2Lbl: 'BUGWHISPER PKG',
      stat3: '2-Stage AST',
      stat3Lbl: 'ZERO REGRESSION'
    },
    highlights: [
      'Browser-native Pyodide CPython 3.12 WebAssembly execution capturing exact offending stack frames in 0ms',
      'Fine-tuned Qwen 2.5 Coder 3B LoRA trained on real Git traceback commits for minimal diff repair',
      'Two-stage static AST + dynamic re-execution verification loop guaranteeing zero regressions',
      'Installable `bugwhisper` PyPI CLI and interactive React 19 Monaco DiffEditor workbench'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: 'PYPI_PUBLISHED'
  },
  {
    id: 'paint-code-rl',
    title: 'Paint-Code-RL — GRPO Creative Coding Agent',
    url: 'https://github.com/harshitthek/paint-code-rl',
    githubUrl: 'https://github.com/harshitthek/paint-code-rl',
    demoUrl: 'https://huggingface.co/HarshittheK/paint-code-rl-lora',
    hasLiveDemo: true,
    img: null,
    blueprintIcon: '🎨',
    num: 'PORT_06 / GRPO_RL',
    category: 'ai-agents',
    categoryLabel: 'RLVR & VISUAL REWARD MATRIX',
    desc: 'Research platform training Qwen2.5-Coder LLMs via Group Relative Policy Optimization (GRPO) and a 5-tier Puppeteer WebGL visual reward matrix to generate p5.js & p5.brush art.',
    longDesc:
      'Pioneers Reinforcement Learning with Verifiable Visual Rewards for executable generative art (`p5.js` and `p5.brush`). An ephemeral sandboxed Puppeteer WebGL2/SwiftShader renderer executes candidate code streams and feeds a 5-tier reward matrix (Compile, CLIP PromptAlignment, Laplacian edge richness, BrushUtilization, Aesthetic harmony) into a critic-free GRPO trainer with Qwen2-VL-2B pairwise judging and 149 passing tests.',
    tags: ['GRPO RL', 'PYTORCH', 'QWEN2-VL', 'P5.JS', 'PUPPETEER WEBGL', '149 TESTS'],
    badge: '🎨 PORT_06',
    stats: {
      stat1: '149/149 Passed',
      stat1Lbl: 'PYTEST & WEBGL',
      stat2: '5-Tier Matrix',
      stat2Lbl: 'VISUAL REWARD',
      stat3: 'HF LoRA',
      stat3Lbl: 'PUBLISHED WEIGHTS'
    },
    highlights: [
      'Sandboxed headless Puppeteer WebGL2 renderer validating p5.js/p5.brush scripts with strict anti-cheat defenses',
      '5-tier composite reward combining AST compilation, CLIP semantic alignment, Laplacian variance, and brush mechanics',
      'Critic-free Group Relative Policy Optimization (GRPO) supporting Apple Silicon M4 MPS and Dual T4 Kaggle GPUs',
      '149/149 passing tests across Python hardening suites, WebGL corpus checks, and adversarial rollout stress tests'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: '149_TESTS_PASSING'
  },
  {
    id: 'resilient',
    title: 'Resilient AI Benchmark & Remediation',
    url: 'https://github.com/harshitthek/resilient',
    githubUrl: 'https://github.com/harshitthek/resilient',
    demoUrl: 'https://harshitthek.github.io/resilient/',
    hasLiveDemo: true,
    img: `${BASE_PATH}projects/resilient.jpg`,
    blueprintIcon: '🤖',
    num: 'PORT_07 / AI_PIPELINE',
    category: 'ai-agents',
    categoryLabel: 'EMPIRICAL BENCHMARK & PIPELINE',
    desc: 'Autonomous Open-Source AI Coding Agent Leaderboard & Control Center dispatching agents in isolated git sandboxes to resolve real unit-tested GitHub issues across 47+ repositories.',
    longDesc:
      'Resilient is an enterprise-grade autonomous pipeline and empirical benchmarking platform that scans trending GitHub repositories, dispatches multi-vendor AI coding agents in isolated branch sandboxes, executes local test suites (pytest, npm, cargo, go), enforces 24h rolling rate caps, and submits authenticated pull requests upstream using a dedicated GitHub App (RS256 JWT auth). Served live with Control Center radar & telemetry.',
    tags: ['AI AGENTS', 'FASTAPI', 'THREE.JS', 'PYTEST (59 PASSED)', 'GITHUB APP', 'DOCKER'],
    badge: '🤖 PORT_07',
    stats: {
      stat1: '59/59 Passed',
      stat1Lbl: 'PYTEST SUITE',
      stat2: '0.98 Score',
      stat2Lbl: 'TOP CONSENSUS',
      stat3: 'RS256 JWT',
      stat3Lbl: 'GITHUB APP AUTH'
    },
    highlights: [
      'Autonomous issue discovery scanning GitHub repositories for reproducible unit test failures',
      'Isolated git fork sandboxes preventing untrusted code execution leaks across agent runs',
      'Multi-model capability radar comparing Claude, GPT, Qwen, DeepSeek, Cerebras, and Gemini agents',
      'Authenticated upstream PR submission via GitHub App RS256 JWTs and live GitHub Pages Control Center'
    ],
    hasInteractiveModal: 'architecture',
    statusTag: 'LIVE_CONTROL_CENTER'
  },
  {
    id: 'focusgate',
    title: 'FocusGate — Unified Inbox & AI Router',
    url: 'https://github.com/harshitthek/focusgate',
    githubUrl: 'https://github.com/harshitthek/focusgate',
    demoUrl: 'https://github.com/harshitthek/focusgate',
    hasLiveDemo: false,
    img: `${BASE_PATH}projects/focusgate.jpg`,
    blueprintIcon: '🎛️',
    num: 'PORT_08 / GO_SYSTEMS',
    category: 'systems',
    categoryLabel: 'GO BINARY & TWO-STAGE AI',
    desc: 'Single-binary Go + SQLite notification gateway targeting 32 MiB RAM, consolidating GitHub, IMAP email, Slack, RSS, and webhooks with rules-first + TypeSafe Jev focus routing.',
    longDesc:
      'FocusGate unifies GitHub Notifications, read-only IMAP mailboxes (`BODY.PEEK`), Slack signed events, webhooks, and RSS/Atom feeds into one web PWA and Android inbox. Operates under a strict 32 MiB Go soft memory budget using a 2-stage router (local YAML regex rules first, TypeSafe Jev judgment for ambiguous items) with Deep Work & DND breakthrough gating and reliable Android delivery via ntfy.',
    tags: ['GO', 'SQLITE', 'PWA', 'KOTLIN / ANDROID', 'JEV AI', '32 MIB RAM'],
    badge: '🎛️ PORT_08',
    stats: {
      stat1: '32 MiB',
      stat1Lbl: 'GO MEMORY TARGET',
      stat2: '2-Stage AI',
      stat2Lbl: 'RULES + JEV',
      stat3: 'Web + Android',
      stat3Lbl: 'NTFY DELIVERY'
    },
    highlights: [
      'Single static Go binary polling RSS, GitHub, read-only IMAP, Slack events, and webhooks concurrently',
      'Two-stage triage with 0 MB local AI RAM: deterministic YAML rules first, parallel Jev verdicts second',
      'Focus modes (`normal`, `deep_work`, `dnd`) holding noise for scheduled digests while passing critical alerts',
      'Embedded interactive PWA paired with Kotlin Android client and zero-idle-RAM Windows toast notifications'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: 'GO_SINGLE_BINARY'
  },
  {
    id: 'holyhand',
    title: 'HolyHand — Windows Dynamic Island AI',
    url: 'https://github.com/harshitthek/HolyHand',
    githubUrl: 'https://github.com/harshitthek/HolyHand',
    demoUrl: 'https://github.com/harshitthek/HolyHand',
    hasLiveDemo: false,
    img: null,
    blueprintIcon: '✦',
    num: 'PORT_09 / DESKTOP_AI',
    category: 'ai-agents',
    categoryLabel: '.NET 8 WPF & COM AUTOMATION',
    desc: 'Windows-native AI desktop assistant docked as a top acrylic Dynamic Island featuring batched COM UIA3 accessibility tree traversal, offline Whisper STT, OCR, and HITL safety gates.',
    longDesc:
      'Architected in C# on .NET 8 LTS with clean 3-layer separation (`App`, `Platform`, `Core`). Summoned instantaneously via low-level keyboard chords (`WH_KEYBOARD_LL` with Start Menu suppression `VK 0xE8`) into an acrylic Dynamic Island command center. Combines `FlaUI.UIA3` batched COM accessibility inspection, `Whisper.net` offline voice-to-text, `Windows.Media.Ocr`, Jev action scoring, and an unbypassable Guardian modal for irreversible operations.',
    tags: ['C#', '.NET 8', 'WPF', 'FLAUI UIA3', 'WHISPER.NET', 'WIN32 HOOKS'],
    badge: '✦ PORT_09',
    stats: {
      stat1: '.NET 8 / WPF',
      stat1Lbl: 'NATIVE DESKTOP',
      stat2: 'Whisper + OCR',
      stat2Lbl: 'OFFLINE PERCEPTION',
      stat3: 'UIA3 + HITL',
      stat3Lbl: 'GUARDIAN GATE'
    },
    highlights: [
      'Top-docked acrylic Dynamic Island cycling across Idle, Command, Execution pulses, and NixOS-style badges',
      'Zero-latency `WH_KEYBOARD_LL` chord summoning (`Ctrl+Win`, `Alt+Space`) with Start Menu suppression',
      'High-throughput COM UI automation via `FlaUI.UIA3` paired with offline `Whisper.net` & Windows OCR',
      'Guardian safety subsystem enforcing secret sanitization and mandatory confirmation above 0.50 risk'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: 'WINDOWS_NATIVE_AI'
  },
  {
    id: 'matiks',
    title: 'Matiks v2.0 — Real-Time SSE Math Arena',
    url: 'https://github.com/harshitthek/Matiks',
    githubUrl: 'https://github.com/harshitthek/Matiks',
    demoUrl: 'https://matiks-usarfoss.vercel.app/',
    hasLiveDemo: true,
    img: `${BASE_PATH}projects/matiks.jpg`,
    blueprintIcon: '🧮',
    num: 'PORT_10 / REALTIME_WEB',
    category: 'web-3d',
    categoryLabel: 'SSE STREAMING & REFLEX ARENA',
    desc: 'Team-synchronized speed arithmetic combat platform using Server-Sent Events (SSE) circular replay buffers, O(1) difficulty-calibrated generators, and 101 passing tests.',
    longDesc:
      'Built for live college hackathon tournaments featuring synchronized 120-second 15-question speed arithmetic sprints in a locked 100dvh zero-scroll reflex arena. Implements resilient Server-Sent Events (`text/event-stream`) with 64-bit monotonic event IDs and `Last-Event-ID` circular replay recovery, O(1) carry/borrow-calibrated question synthesis (0.11ms/paper), streak multipliers, Prometheus metrics, and anti-screen-peeking podium reveals.',
    tags: ['TYPESCRIPT', 'SSE STREAMING', 'REACT', 'PROMETHEUS', '101 TESTS', 'VERCEL'],
    badge: '🧮 PORT_10',
    stats: {
      stat1: '101/101',
      stat1Lbl: 'TESTS PASSING',
      stat2: '0.11ms',
      stat2Lbl: 'O(1) PAPER GEN',
      stat3: 'SSE Replay',
      stat3Lbl: 'REAL-TIME SYNC'
    },
    highlights: [
      'Zero-luck difficulty-calibrated question generator balancing no-carry, ones-carry, and double-carry bounds',
      'Resilient SSE synchronization with monotonic event IDs, 100-event replay buffer, and Caddy/Nginx configs',
      'Four-panel system covering Admin Control, Team Lobby, 100dvh Combat Arena, and 4K Projector Leaderboard',
      'Debounced atomic disk snapshots, dispute replay inspector, and RFC-4180 formula-safe CSV exports'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: 'LIVE_VERCEL_APP'
  },
  {
    id: 'zoraveth',
    title: 'Zoraveth — Isometric 2D Fantasy Action-RPG',
    url: 'https://github.com/harshitthek/zoraveth',
    githubUrl: 'https://github.com/harshitthek/zoraveth',
    demoUrl: 'https://github.com/harshitthek/zoraveth',
    hasLiveDemo: false,
    img: `${BASE_PATH}projects/zoraveth.jpg`,
    blueprintIcon: '🗡️',
    num: 'PORT_11 / GAME_DEV',
    category: 'web-3d',
    categoryLabel: 'GODOT 4.7 & GDSCRIPT RPG',
    desc: 'Open-source single-player isometric 2D fantasy action-RPG built in Godot 4.7.2 featuring custom 64x32 diamond terrain geometry, handcrafted sprite scenes, NPC dialogue, and interior worlds.',
    longDesc:
      'Zoraveth is an original open-source fantasy world engineered in Godot 4.7.2 with structured architecture documentation, lore bible, and custom 2:1 isometric tile grids (`64x32`). Includes handcrafted character and environment sprites, Y-sorted forest landmarks, cozy log cabin safe-haven interiors with doorway transitions, interactable Moonleaf herbs & runestones, and branching NPC dialogue UI.',
    tags: [
      'GODOT 4.7',
      'GDSCRIPT',
      'ISOMETRIC 2D',
      'SPRITE ART',
      'GAME ARCHITECTURE',
      'APACHE-2.0'
    ],
    badge: '🗡️ PORT_11',
    stats: {
      stat1: 'Godot 4.7.2',
      stat1Lbl: 'GAME ENGINE',
      stat2: '64×32 Iso',
      stat2Lbl: '2:1 DIAMOND GRID',
      stat3: 'Apache-2.0',
      stat3Lbl: 'OPEN SOURCE'
    },
    highlights: [
      'Custom 64x32 2:1 isometric diamond grid renderer (`isometric_ground.gd`) and bounded forest world coordinator',
      'Handcrafted PNG asset pipeline covering characters, pine/ancient landmarks, glowing herbs, and cabin interiors',
      'Stateful doorway scene transitions between exterior forest wilderness and hearth-lit safe-haven cabin',
      'Modular branching NPC dialogue panel, contextual exploration HUD, and full technical requirements traceability'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: 'GODOT_4_7_RPG'
  },
  {
    id: 'phishshield-ai',
    title: 'PhishShield AI — Threat Intelligence Engine',
    url: 'https://github.com/harshitthek/AI-Powered-Phishing-Detection',
    githubUrl: 'https://github.com/harshitthek/AI-Powered-Phishing-Detection',
    demoUrl: 'https://github.com/harshitthek/AI-Powered-Phishing-Detection',
    hasLiveDemo: false,
    img: `${BASE_PATH}projects/phishshield-ai.jpg`,
    blueprintIcon: '🛡️',
    num: 'PORT_12 / CYBER_AI',
    category: 'ml-models',
    categoryLabel: 'PHISHING INTELLIGENCE & HEURISTICS',
    desc: 'Real-time email security engine combining Random Forest (250 Estimators) & sublinear TF-IDF NLP with a 15-dimensional heuristic feature matrix, Shannon entropy, and brand typosquatting detectors.',
    longDesc:
      'PhishShield AI is an intelligent security analysis system designed to intercept email phishing attacks, Business Email Compromise (BEC), credential harvesting, and malicious hyperlink vectors. Combines sublinear TF-IDF text representations with 15 structural heuristic features (raw IP hosting, high-risk TLDs, typosquatting targeting 50+ global brands, Shannon domain entropy) yielding 94.29% 5-fold CV accuracy and 100% holdout test accuracy with explainable diagnostic logs.',
    tags: ['PYTHON 3.9+', 'RANDOM FOREST', 'TF-IDF', 'FASTAPI', 'TAILWIND CSS', 'SHANNON ENTROPY'],
    badge: '🛡️ PORT_12',
    stats: {
      stat1: '94.29% CV Acc',
      stat1Lbl: '5-FOLD STRATIFIED',
      stat2: '15 Features',
      stat2Lbl: 'HEURISTIC MATRIX',
      stat3: '100% Holdout',
      stat3Lbl: 'TEST ACCURACY'
    },
    highlights: [
      'Dual-Engine ML Pipeline combining TF-IDF N-grams with a 15-dimensional heuristic feature matrix',
      'Deep URL Inspector scanning for direct IP hosting, high-risk TLDs (.xyz, .top), and payload links (.exe, .zip)',
      'Brand Typosquatting Detection identifying homoglyphs and lookalikes targeting 50+ global enterprises',
      'Shannon Domain Entropy analysis calculating statistical randomness to detect DGAs'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: '94.3%_CV_ACCURACY'
  },
  {
    id: 'finvaria-app',
    title: 'Finvaria — Youth Empowerment & On-Device AI',
    url: 'https://github.com/harshitthek/Finvaria-App',
    githubUrl: 'https://github.com/harshitthek/Finvaria-App',
    demoUrl: 'https://github.com/harshitthek/Finvaria-App',
    hasLiveDemo: false,
    img: `${BASE_PATH}projects/finvaria-app.jpg`,
    blueprintIcon: '📱',
    num: 'PORT_13 / ON_DEVICE_AI',
    category: 'ai-agents',
    categoryLabel: 'ON-DEVICE LLM & KOTLIN APP',
    desc: 'Comprehensive Android app empowering Indian youth with offline, on-device AI guidance on loans, legal rights, and education across 11 Indian languages.',
    longDesc:
      'Built for the Startup Hackathon 2.0 with 100% Kotlin and Jetpack Compose (Material 3). Addresses youth information asymmetry across education loans (SBI Scholar, Vidyalakshmi), legal rights (consumer, employment, cyber crime), and scholarships. Features a 100% private, on-device local LLM (RunAnywhere SDK / Llama.cpp ARM64) executing on-device inferences with dynamic knowledge-base prompt injection across 11 Indian languages.',
    tags: ['KOTLIN', 'JETPACK COMPOSE', 'ON-DEVICE LLM', 'LLAMA.CPP', '11 LANGUAGES', 'MATERIAL 3'],
    badge: '📱 PORT_13',
    stats: {
      stat1: '100% Kotlin',
      stat1Lbl: 'JETPACK COMPOSE',
      stat2: 'On-Device AI',
      stat2Lbl: 'PRIVATE LLM',
      stat3: '11 Languages',
      stat3Lbl: 'MULTILINGUAL'
    },
    highlights: [
      '100% On-Device AI inference running directly on mobile CPU/GPU via Llama.cpp ARM64 optimization',
      'Dynamic Contextual Prompting injecting verified legal & financial knowledge bases into LLM context',
      'Multilingual support across English, Hindi, Hinglish, Bengali, Marathi, Telugu, Tamil, Gujarati, and more',
      'Clean Architecture & MVVM with Kotlin Coroutines, Flow, and DataStore'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: 'ANDROID_LOCAL_AI'
  },
  {
    id: 'pageshield',
    title: 'Page Shield — Privacy Defender & Form AI',
    url: 'https://github.com/harshitthek/pageshield',
    githubUrl: 'https://github.com/harshitthek/pageshield',
    demoUrl: 'https://github.com/harshitthek/pageshield',
    hasLiveDemo: false,
    img: `${BASE_PATH}projects/pageshield.jpg`,
    blueprintIcon: '🥷',
    num: 'PORT_14 / EXTENSION',
    category: 'systems',
    categoryLabel: 'MANIFEST V3 & STEALTH AI',
    desc: 'Dual-layer Chrome Extension (MV3) disguised as a privacy defender with an ultra-stealthy LLM form solver powered by Groq Llama 3.3 70B & Gemini 2.0 Flash Lite.',
    longDesc:
      'High-performance Manifest V3 Chrome Extension featuring a dual persona: a sleek ad & tracker protection popup on the surface paired with an intelligent Google Forms autofiller inside. Powered by Groq Llama 3.3 70B and Gemini 2.0 Flash Lite with dual-speed human typing simulation (keystrokes + chunk pasting), rolling context memory, secret version badge drawer, and zero-DevTools-log execution.',
    tags: ['MANIFEST V3', 'GROQ LLAMA 3.3 70B', 'GEMINI 2.0 FLASH', 'JAVASCRIPT', 'STEALTH MODE'],
    badge: '🥷 PORT_14',
    stats: {
      stat1: '0 DevTools Logs',
      stat1Lbl: 'STEALTH MODE',
      stat2: 'Groq 70B AI',
      stat2Lbl: 'INFERENCE ENGINE',
      stat3: 'Dual-Speed',
      stat3Lbl: 'HUMAN TYPING'
    },
    highlights: [
      'Disguised ad-blocker UI with secret triple-click version badge configuration drawer',
      'Groq Llama 3.3 70B & Gemini 2.0 Flash Lite integration for deep semantic answering and code generation',
      'Dual-speed human typing simulation: randomized keystroke delays for short answers and chunk pasting for long answers',
      'Universal input parsing supporting textareas, radio groups, checkboxes, dropdowns, scales, and matrix grids'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: 'MANIFEST_V3'
  },
  {
    id: 'shieldblock',
    title: 'ShieldBlock — Next-Gen MV3 Blocker',
    url: 'https://github.com/harshitthek/ShieldBlock',
    githubUrl: 'https://github.com/harshitthek/ShieldBlock',
    demoUrl: 'https://github.com/harshitthek/ShieldBlock',
    hasLiveDemo: false,
    img: `${BASE_PATH}projects/shieldblock.jpg`,
    blueprintIcon: '🛡️',
    num: 'PORT_15 / CYBER_SEC',
    category: 'systems',
    categoryLabel: 'MANIFEST V3 & PRIVACY ENGINE',
    desc: 'High-performance Manifest V3 ad, tracker, and anti-adblock blocker with native DNR engine, 16x Spotify/YouTube ad speed bypass, and real-time network logger.',
    longDesc:
      'Ultra-fast Chrome extension engineered for Manifest V3. Intercepts ads, telemetry, and trackers at the browser network core using native declarativeNetRequest (DNR) without consuming main-thread CPU. Features a 16x Spotify & YouTube ad speed accelerator, live streaming network debug logger, element zapper/picker, anti-adblock overlay cleaner, and zero-innerHTML security.',
    tags: ['MANIFEST V3', 'DECLARATIVE NET REQUEST', 'CHROME API', 'JAVASCRIPT', 'CYBERSECURITY'],
    badge: '🛡️ PORT_15',
    stats: {
      stat1: '0% Main CPU',
      stat1Lbl: 'DNR ENGINE',
      stat2: '16x Speed',
      stat2Lbl: 'AD ACCELERATOR',
      stat3: 'Zero-innerHTML',
      stat3Lbl: 'SECURITY'
    },
    highlights: [
      'Native declarativeNetRequest (DNR) network blocking eliminating main-thread CPU & RAM overhead',
      'Main World window.Audio proxy interceptor bypassing Spotify & YouTube ads at 16x speed',
      'Real-time network streaming debug logger displaying blocked rules and resource types',
      'Strict DOM node creation (zero innerHTML) eliminating cross-site scripting (XSS) vectors'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: 'MANIFEST_V3'
  },
  {
    id: 'oraclaim',
    title: 'OraClaim — Cloud Auto-Provisioning Engine',
    url: 'https://github.com/harshitthek/oraclaim',
    githubUrl: 'https://github.com/harshitthek/oraclaim',
    demoUrl: 'https://github.com/harshitthek/oraclaim',
    hasLiveDemo: false,
    img: null,
    blueprintIcon: '⚡',
    num: 'PORT_16 / DISTRIBUTED',
    category: 'systems',
    categoryLabel: 'OCI SDK & MULTI-WORKER DAEMON',
    desc: 'Intelligent, ban-resistant multi-worker auto-provisioning engine securing Oracle Cloud Always-Free ARM Ampere (4 OCPU, 24GB RAM) & AMD compute instances with phase-locked cadence and AIMD backoff.',
    longDesc:
      'High-performance distributed automation engine engineered to secure out-of-capacity Oracle Cloud Always-Free compute nodes the millisecond capacity drops. Features phase-locked multi-worker interleaving, AIMD adaptive rate-limit threat broadcasting, persistent HTTP connection pooling (<0.6s cycle latency), wildcard fault domain rotation, self-healing systemd Linux daemon (<60MB RAM footprint), and atomic mutual exclusion locks.',
    tags: ['PYTHON 3.9+', 'OCI SDK', 'SYSTEMD DAEMON', 'ASYNCIO', 'AIMD BACKOFF', 'DOCKER'],
    badge: '⚡ PORT_16',
    stats: {
      stat1: '<0.6s',
      stat1Lbl: 'CYCLE LATENCY',
      stat2: '<60MB RAM',
      stat2Lbl: 'DAEMON FOOTPRINT',
      stat3: 'Phase-Locked',
      stat3Lbl: 'WORKER CADENCE'
    },
    highlights: [
      'Phase-locked multi-worker coordinator maintaining equidistant API polling without collisions',
      'AIMD adaptive threat broadcast preventing HTTP 429 rate-limit bans across Availability Domains',
      'Self-healing Linux systemd daemon auto-managing low-memory footprint on 1GB instances',
      'Atomic mutual-exclusion locks terminating all worker threads immediately once capacity is claimed'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: 'OCI_SDK_ENGINE'
  },
  {
    id: 'vintage-music-player',
    title: 'Bonfire Radio — 50s-20s Vintage Player',
    url: 'https://github.com/harshitthek/Vintage-Music-Player',
    githubUrl: 'https://github.com/harshitthek/Vintage-Music-Player',
    demoUrl: 'https://vintage-music-player-three.vercel.app/',
    hasLiveDemo: true,
    img: `${BASE_PATH}projects/vintage-music-player.jpg`,
    blueprintIcon: '📻',
    num: 'PORT_17 / AUDIO_WEB',
    category: 'web-3d',
    categoryLabel: 'ITUNES API & GLASS AUDIO UI',
    desc: 'Vintage-style decade exploration music streaming app (1950s to 2020s) with iTunes Search API integration, 30s audio previews, glassmorphism tape-deck UI, and custom playlist queues.',
    longDesc:
      'Bonfire Radio (बोनफायर नाइट्स) is a nostalgic web music player exploring 7 decades of musical evolution from the 1950s to the 2020s. Features real-time iTunes Search API audio streams, 30-second preview caching, random decade discovery engine, local file import support, and responsive glassmorphic tape-deck aesthetics live on Vercel.',
    tags: ['JAVASCRIPT', 'HTML5 AUDIO', 'ITUNES API', 'CSS3 GLASSMORPHISM', 'WEB AUDIO', 'VERCEL'],
    badge: '📻 PORT_17',
    stats: {
      stat1: '7 Decades',
      stat1Lbl: '1950s – 2020s',
      stat2: 'iTunes API',
      stat2Lbl: 'STREAM ENGINE',
      stat3: 'Zero-Dep',
      stat3Lbl: 'VANILLA JS'
    },
    highlights: [
      'Decade-based music exploration engine querying 70 years of global music archives',
      'Real-time iTunes Search API integration with seamless 30-second audio stream previews',
      'Custom glassmorphic floating audio bar with autoplay next-track queue and keyboard hotkeys',
      'Local audio file import support allowing users to stream their own offline music library'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: 'LIVE_VERCEL_APP'
  },
  {
    id: 'support-ticket-dispatcher',
    title: 'Customer Support Ticket Dispatcher ML',
    url: 'https://github.com/harshitthek/Customer-Support-Ticket-Dispatcher-ML',
    githubUrl: 'https://github.com/harshitthek/Customer-Support-Ticket-Dispatcher-ML',
    demoUrl: 'https://github.com/harshitthek/Customer-Support-Ticket-Dispatcher-ML',
    hasLiveDemo: false,
    img: `${BASE_PATH}projects/support-ticket-dispatcher.jpg`,
    blueprintIcon: '📩',
    num: 'PORT_18 / DEEP_LEARNING',
    category: 'ml-models',
    categoryLabel: 'BERT NLP & INTELLIGENT DISPATCHER',
    desc: 'Deep learning NLP classification engine using fine-tuned BERT transformers to intelligently route incoming customer emails to teams and predict real-time urgency scores.',
    longDesc:
      'Automated deep learning support ticket routing and triage system. Powered by fine-tuned BERT transformer neural networks trained to understand customer semantic intent, categorize queries across technical, billing, logistics, and account teams, and compute calibrated urgency probability scores to prioritize mission-critical escalations.',
    tags: ['BERT', 'TRANSFORMERS', 'PYTORCH', 'FASTAPI', 'STREAMLIT', 'NLP CLASSIFIER'],
    badge: '📩 PORT_18',
    stats: {
      stat1: 'BERT Transformer',
      stat1Lbl: 'NLP MODEL',
      stat2: '<120ms',
      stat2Lbl: 'INFERENCE TIME',
      stat3: 'Multi-Class',
      stat3Lbl: 'TEAM ROUTING'
    },
    highlights: [
      'Fine-tuned BERT self-attention transformer architecture for deep textual semantic comprehension',
      'Multi-class departmental routing classifying emails to Technical, Billing, Logistics, and Accounts',
      'Calibrated urgency scoring engine prioritizing critical service-level agreement (SLA) issues',
      'FastAPI REST inference microservice coupled with interactive Streamlit operational dashboard'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: 'BERT_TRANSFORMER'
  },
  {
    id: 'soup-rag-prototype',
    title: 'Soup RAG — Dense Retrieval & LoRA Benchmark',
    url: 'https://github.com/harshitthek/soup-rag-prototype',
    githubUrl: 'https://github.com/harshitthek/soup-rag-prototype',
    demoUrl: 'https://github.com/harshitthek/soup-rag-prototype',
    hasLiveDemo: false,
    img: null,
    blueprintIcon: '🔎',
    num: 'PORT_19 / RAG_BENCHMARK',
    category: 'ml-models',
    categoryLabel: 'LORA EMBEDDING & IR EVAL',
    desc: 'Controlled RAG experimentation suite benchmarking 9 dense & lexical retrievers on 54 held-out queries, tuning all-MiniLM-L6-v2 with LoRA (0.65% params) via TripletMarginLoss.',
    longDesc:
      'Empirical dense retrieval benchmark built around Soup CLI technical Markdown documentation (1,068 ATX-heading chunks). Evaluates BM25, frozen encoders (MiniLM, E5-small), synthetic query generators, and Soup-trained LoRA embedding adapters (r=16, 147,456 trainable parameters) mined with section-deduplicated hard negatives. Lifts MiniLM Hit@1 from 0.5741 to 0.6852 and MRR@10 from 0.6928 to 0.7681.',
    tags: [
      'PYTHON',
      'SENTENCE-TRANSFORMERS',
      'LORA EMBEDDINGS',
      'BM25',
      'RAG EVAL',
      'TRIPLET LOSS'
    ],
    badge: '🔎 PORT_19',
    stats: {
      stat1: '9 Retrievers',
      stat1Lbl: 'BENCHMARKED',
      stat2: '+11.1% Hit@1',
      stat2Lbl: 'LORA MINI-LM GAIN',
      stat3: '0.7681 MRR',
      stat3Lbl: 'FROZEN E5: 0.7834'
    },
    highlights: [
      'Controlled benchmark comparing 9 retrievers across 54 owner-approved queries on 4 held-out documents',
      'Section-deduplicated hard-negative cosine mining preventing sibling-paragraph false negatives',
      'LoRA fine-tuning (147K params = 0.65% of base) lifting MiniLM MRR@10 from 0.6928 to 0.7681',
      'Reproducible Markdown ATX chunking pipeline paired with leave-one-document-out bootstrap analyses'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: 'RETRIEVAL_EVAL'
  },
  {
    id: 'soup-dpo-takehome',
    title: 'Saiga-8B DPO Alignment & Layer Streaming',
    url: 'https://github.com/harshitthek/soup-dpo-takehome',
    githubUrl: 'https://github.com/harshitthek/soup-dpo-takehome',
    demoUrl: 'https://github.com/harshitthek/soup-dpo-takehome',
    hasLiveDemo: false,
    img: null,
    blueprintIcon: '🧪',
    num: 'PORT_20 / LLM_DPO',
    category: 'ml-models',
    categoryLabel: '8B DPO TRAINING & DEBIASING',
    desc: 'Direct Preference Optimization (DPO) alignment of 8.03B Saiga Llama-3 on a single Tesla T4 GPU peaking at 4.5 GB VRAM via NF4 Layer Streaming, complete with length-bias debiasing audit.',
    longDesc:
      'End-to-end LLM alignment experiment and diagnostic audit training `saiga_llama3_8b` (8.03B parameters) on Russian customer support DPO pairs inside a 16 GB Tesla T4 memory envelope (4,511 MiB observed peak VRAM across 1,576 `nvidia-smi` samples). Verified 5.24M non-zero LoRA weights, 62.5% generation shift, and diagnosed a 0.698 Cohen-d length bias resulting in a clean debiased remediation dataset.',
    tags: ['DPO', 'LLAMA-3 8B', 'NF4 QUANTIZATION', 'LAYER STREAMING', 'TESLA T4', 'DATASET AUDIT'],
    badge: '🧪 PORT_20',
    stats: {
      stat1: '8.03B Params',
      stat1Lbl: 'SAIGA LLAMA3',
      stat2: '4.5 GB Peak',
      stat2Lbl: 'TESLA T4 VRAM',
      stat3: '0.69 -> 0.37',
      stat3Lbl: 'DPO LOSS'
    },
    highlights: [
      'Trained an 8.03B parameter Llama-3 model under 4,511 MiB peak VRAM via NF4 Layer Streaming BETA',
      'Standalone verification confirming 5,242,880 non-zero LoRA parameters and 62.5% generation shift',
      'Rigorous scientific audit catching broken downstream task scoring (NO-SHIP verdict) and length bias',
      'Constructed remediated dataset reducing Cohen-d length bias (0.698 -> 0.252) with 0% near-duplicates'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: 'DPO_ALIGNMENT'
  },
  {
    id: 'yggdrasil-platform',
    title: 'Yggdrasil (World Tree) Platform',
    url: 'https://github.com/harshitthek/Yggdrasil',
    githubUrl: 'https://github.com/harshitthek/Yggdrasil',
    demoUrl: 'https://github.com/harshitthek/Yggdrasil',
    hasLiveDemo: false,
    img: null,
    blueprintIcon: '🌲',
    num: 'PORT_21 / ARCHITECTURE',
    category: 'systems',
    categoryLabel: 'DISCORD PLATFORM & ENCRYPTED API',
    desc: 'Self-hosted modular Discord platform with Fastify REST API, encrypted AES-256-GCM sessions with HKDF key derivation, and multi-source audio streaming.',
    longDesc:
      'World Tree is an enterprise-grade modular backend platform running on antiX Linux. Features a single-process architecture where Discord.js and Fastify coexist with strict service boundaries, AES-256-GCM encrypted session tokens with HKDF key derivation, Discord OAuth2 + PKCE authentication, and MongoDB Atlas persistence.',
    tags: ['NODE.JS', 'FASTIFY', 'DISCORD.JS', 'AES-256-GCM', 'HKDF', 'MONGODB'],
    badge: '🌲 PORT_21',
    stats: {
      stat1: 'Node.js / Fastify',
      stat1Lbl: 'RUNTIME ENGINE',
      stat2: 'AES-256-GCM',
      stat2Lbl: 'ENCRYPTION',
      stat3: 'MIT',
      stat3Lbl: 'LICENSE'
    },
    highlights: [
      'Single-process architecture running Discord client & Fastify API in one Node.js process managed by PM2',
      'Cryptographic session management with AES-256-GCM encryption & HKDF SHA-256 key derivation',
      'Discord OAuth2 with PKCE verification and fine-grained role-based API route guards',
      'Multi-source audio playback pipeline supporting YouTube, Spotify, and SoundCloud sources'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: 'PRODUCTION'
  },
  {
    id: 'carbon-guardian-ai',
    title: 'Carbon Guardian AI — ESG Platform',
    url: 'https://github.com/harshitthek/carbon-guardian-ai',
    githubUrl: 'https://github.com/harshitthek/carbon-guardian-ai',
    demoUrl: 'https://github.com/harshitthek/carbon-guardian-ai',
    hasLiveDemo: false,
    img: null,
    blueprintIcon: '🌱',
    num: 'PORT_22 / GREEN_AI',
    category: 'systems',
    categoryLabel: 'AI SUSTAINABILITY & TELEMETRY',
    desc: 'Enterprise ESG sustainability platform with TensorFlow Recommenders analyzing user telemetry to optimize transit, energy, and carbon footprints.',
    longDesc:
      'Full-stack AI sustainability and ESG compliance platform. Powered by TensorFlow Recommender models analyzing user logs to generate high-impact personalized ecological action suggestions. Includes an RBAC gamification economy, dark-mode UI with Framer Motion, real-time audit logging, and interactive CSV data exports.',
    tags: ['REACT', 'FASTAPI', 'TENSORFLOW', 'SQLITE', 'ESG SUSTAINABILITY', 'JWT RBAC'],
    badge: '🌱 PORT_22',
    stats: {
      stat1: 'TensorFlow TFRS',
      stat1Lbl: 'AI ENGINE',
      stat2: 'FastAPI + React',
      stat2Lbl: 'FULL-STACK',
      stat3: 'MIT',
      stat3Lbl: 'LICENSE'
    },
    highlights: [
      'TensorFlow-powered AI recommender engine suggesting personalized carbon reduction strategies',
      'Dynamic RBAC gamification economy with tunable point multipliers and administrator triggers',
      'Dark-mode simulation lab UI with Framer Motion micro-interactions and CarbonGauge visualizations',
      'Enterprise audit logging with real-time CSV data exports and Alembic schema migrations'
    ],
    hasInteractiveModal: 'architecture',
    statusTag: 'AI_RECOMMENDER_ON'
  },
  {
    id: 'letter-guess-sim',
    title: 'LetterGuess — Deterministic Constraint Engine',
    url: 'https://github.com/harshitthek/LetterGuesingSim',
    githubUrl: 'https://github.com/harshitthek/LetterGuesingSim',
    demoUrl: 'https://github.com/harshitthek/LetterGuesingSim',
    hasLiveDemo: false,
    img: null,
    blueprintIcon: '🔤',
    num: 'PORT_23 / CONSTRAINTS',
    category: 'systems',
    categoryLabel: 'DETERMINISTIC SOLVER & ALGORITHMS',
    desc: 'Offline desktop constraint analysis and candidate generation engine featuring conservative regex extraction, search-space estimation, and SQLite session persistence.',
    longDesc:
      'High-performance offline desktop application engineered for deterministic candidate generation, constraint reduction, ranking algorithms, and search-space budgeting. Features dictionary, random-string, and hybrid modes, advanced wildcard templates, conservative regex-to-constraint analysis, time/memory bounded executions, and complete replay provenance.',
    tags: ['PYTHON', 'SQLITE', 'REGEX PARSER', 'CONSTRAINT SOLVER', 'ALGORITHMS'],
    badge: '🔤 PORT_23',
    stats: {
      stat1: 'Deterministic',
      stat1Lbl: 'SOLVER MODE',
      stat2: 'SQLite Engine',
      stat2Lbl: 'STORAGE',
      stat3: 'Regex + Templates',
      stat3Lbl: 'PARSING'
    },
    highlights: [
      'Deterministic candidate generation and ranking with comprehensive provenance replay data',
      'Conservative regex-to-constraint extraction with time-limited execution sandboxing',
      'Multi-mode generation (Dictionary, Random-String, Hybrid) with search-space budget estimates',
      'Persistent SQLite session logs with outcome validation and privacy-filtered exports'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: 'CONSTRAINT_ENGINE'
  },
  {
    id: 'browser-startpage',
    title: 'Custom Browser Startpage v2.0',
    url: 'https://github.com/harshitthek/Customizable-Browser-Startpage',
    githubUrl: 'https://github.com/harshitthek/Customizable-Browser-Startpage',
    demoUrl: 'https://dailycosmos.netlify.app/',
    hasLiveDemo: true,
    img: `${BASE_PATH}projects/browser-startpage.jpg`,
    blueprintIcon: '🖥️',
    num: 'PORT_24 / UTILITY',
    category: 'web-3d',
    categoryLabel: 'PRIVACY LAUNCHPAD & 13 THEMES',
    desc: 'Zero-dependency browser homepage replacement with 13 premium themes, drag-and-drop bookmarks, live GitHub repo telemetry, and strict privacy controls.',
    longDesc:
      'A privacy-hardened developer new tab launchpad with 13 themes (Aurora Wave, Northern Lights, Sunset, Midnight, Dark Slate). Includes drag-and-drop smart bookmarks, multi-engine search switcher (Google, DuckDuckGo, Brave), live OpenWeatherMap telemetry, live GitHub profile feed, and zero external tracking.',
    tags: ['JAVASCRIPT', 'HTML5', 'CSS3', 'LOCAL STORAGE', 'GITHUB API', 'ZERO-DEP'],
    badge: '🖥️ PORT_24',
    stats: {
      stat1: '13 Themes',
      stat1Lbl: 'THEME SUITE',
      stat2: '<15KB',
      stat2Lbl: 'BUNDLE SIZE',
      stat3: '0ms Tracking',
      stat3Lbl: 'PRIVACY'
    },
    highlights: [
      '13 Built-in themes including animated Aurora Wave, Midnight, and Dark Slate',
      'Drag-and-drop smart bookmark manager with XSS-safe rendering and JSON import/export',
      'Multi-engine instant search bar switching between Google, DuckDuckGo, Yahoo, and Brave',
      'Live GitHub profile telemetry sidebar paired with real-time weather and developer quotes'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: 'LIVE_NETLIFY_APP'
  },
  {
    id: 'cosmic-3d-portfolio',
    title: '3D Cosmic WebGL Engine',
    url: 'https://harshitthek.github.io/portfolio/',
    githubUrl: 'https://github.com/harshitthek/portfolio',
    demoUrl: 'https://harshitthek.github.io/portfolio/',
    hasLiveDemo: true,
    img: `${BASE_PATH}projects/cosmic-3d-portfolio.jpg`,
    blueprintIcon: '🌌',
    num: 'PORT_25 / 3D_WEBGL',
    category: 'web-3d',
    categoryLabel: '3D GRAPHICS & THREE.JS',
    desc: '6-in-1 real-time 3D WebGL physics portfolio featuring Gravitational Vortex, Retrowave Highway, DNA double helix, and Matrix rain.',
    longDesc:
      'A showcase of GPU-accelerated WebGL physics, raycasting pointer tracking, and real-time custom shader effects. Built with vanilla Three.js without framework bloat, achieving a locked 60fps across desktop and mobile devices.',
    tags: ['THREE.JS', 'WEBGL', 'GLSL SHADERS', 'VANILLA JS', '60 FPS'],
    badge: '🌌 PORT_25',
    stats: {
      stat1: '60 FPS',
      stat1Lbl: 'GPU RENDER',
      stat2: '6 Engines',
      stat2Lbl: 'THEME MODES',
      stat3: 'Three.js r128',
      stat3Lbl: 'LIBRARY'
    },
    highlights: [
      'Cursor-following 1,200 particle gravitational vortex with dynamic light steering',
      'Infinite deforming wave terrain plane with horizon retrowave neon sun',
      '3D DNA double-helix molecular strand rotating with dynamic distance line bonds',
      'Zero-dependency Vanilla CSS & JS architecture with persistent theme memory'
    ],
    hasInteractiveModal: 'dossier',
    statusTag: 'LIVE_DEPLOYED'
  },
  {
    id: 'terminal-console-port',
    title: "Harshit's Cyber Terminal & Inspector",
    url: 'https://github.com/harshitthek/harshitfolio',
    githubUrl: 'https://github.com/harshitthek/harshitfolio',
    demoUrl: 'https://github.com/harshitthek/harshitfolio',
    hasLiveDemo: true,
    img: `${BASE_PATH}projects/cyber-terminal.jpg`,
    blueprintIcon: '💻',
    num: 'PORT_26 / SHELL',
    category: 'systems',
    categoryLabel: 'INTERACTIVE CLI & AI SHELL',
    desc: 'Interactive lab terminal console executing commands (neofetch, snake 60fps, hack, top, ai, cat, whoami) with cryptographic inspection suites.',
    longDesc:
      'A fully interactive in-browser Zsh shell workstation featuring 18+ built-in commands (neofetch, 60fps arcade canvas snake game, matrix stream simulations, system diagnostic cards, and AI query engine) combined with cryptographic HMAC-SHA256 signature verifiers and PostgreSQL relational schema inspectors.',
    tags: ['ZSH SHELL', 'INTERACTIVE CLI', 'SNAKE 60FPS', 'HMAC-SHA256', 'REACT 18'],
    badge: '💻 PORT_26',
    stats: {
      stat1: '18+ Cmds',
      stat1Lbl: 'CLI SUITE',
      stat2: 'Canvas 60fps',
      stat2Lbl: 'SNAKE ARCADE',
      stat3: 'ZSH Emulation',
      stat3Lbl: 'TERMINAL'
    },
    highlights: [
      'Interactive command parsing with Tab autocomplete for shell commands and source files',
      '60fps HTML5 Canvas arcade snake game with particle bursts and speed controls',
      "Neofetch system diagnostic card summarizing Harshit's hardware, OS, and AI stack",
      'Production cryptographic HMAC signature validator and PostgreSQL transaction schema viewer'
    ],
    hasInteractiveModal: 'terminal',
    statusTag: 'LIVE_WORKSTATION'
  }
];
