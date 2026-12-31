export interface MetricItem {
  label: string;
  value: string;
  suffix?: string;
  numericTarget?: number;
}

export interface PipelineNode {
  id: string;
  number: string;
  label: string;
}

export interface Project {
  slug: string;
  title: string;
  tag: string;
  isFlagship: boolean;
  problem: string;
  stack: string[];
  metrics?: MetricItem[];
  reflection?: string;
  nodes?: PipelineNode[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
}

export const PROJECTS: Project[] = [
  {
    slug: 'pivot',
    title: 'Pivot',
    tag: 'Chart-First Trading Research',
    isFlagship: true,
    problem:
      'A chart-first research workspace for NSE instruments. Every edit previews before it applies, so a change lands as one batch instead of a stream of half-applied steps.',
    stack: ['TypeScript', 'Rust', 'Axum', 'Postgres'],
    metrics: [
      { label: 'Timeframes', value: '4' },
      { label: 'Chart commands pinned', value: '54' },
      { label: 'Tests', value: '107' },
    ],
    reflection:
      'Commands are pinned to exact typed output, so an ambiguous request is rejected instead of guessed at, and a stale revision is refused rather than overwriting newer work.',
    nodes: [
      { id: '01', number: '01', label: 'Chart Surface' },
      { id: '02', number: '02', label: 'Command Parse' },
      { id: '03', number: '03', label: 'Typed Output' },
      { id: '04', number: '04', label: 'Preview Batch' },
      { id: '05', number: '05', label: 'Axum API' },
    ],
    liveUrl: 'https://pivot-trading-ide.vercel.app/',
    image: '/assets/projects/pivot.jpg',
  },
  {
    slug: 'aegis',
    title: 'AEGIS',
    tag: 'Multi-Agent AI Security & Guardrail Engine',
    isFlagship: true,
    problem:
      'A four-agent remediation pipeline. It triages Semgrep findings with AST awareness, writes a patch, reviews it and opens the pull request. Exploit checks run inside a locked-down Docker container.',
    stack: ['FastAPI', 'Python', 'Semgrep', 'React', 'Next.js', 'Docker'],
    metrics: [
      { label: 'Agents in the loop', value: '4' },
      { label: 'Tests in the suite', value: '47' },
      { label: 'Repo map, 5.3k lines', value: '33 ms' },
    ],
    reflection:
      'Finder, Engineer, Reviewer and PR Creator each have one job, so the path from a finding to a pull request can be read end to end.',
    nodes: [
      { id: '01', number: '01', label: 'Payload Ingest' },
      { id: '02', number: '02', label: 'Semgrep AST Scan' },
      { id: '03', number: '03', label: 'Memory Isolation' },
      { id: '04', number: '04', label: 'Threat Evaluator' },
      { id: '05', number: '05', label: 'Sanitized Output' },
    ],
    githubUrl: 'https://github.com/mitul-bhatia/Aegis',
    liveUrl: 'https://aegis-ecru-eta.vercel.app/',
    image: '/assets/projects/aegis.jpg',
  },
  {
    slug: 'flately',
    title: 'Flately',
    tag: 'Full-Stack & Real-Time',
    isFlagship: true,
    problem:
      'A real-time housing and roommate matching product with multi-factor preference scoring, concurrent chat, and low-latency state delivery.',
    stack: ['React 19', 'Redux Toolkit', 'Express 5', 'MongoDB Atlas', 'Socket.IO', 'Redis', 'Node.js'],
    metrics: [
      { label: 'Data-layer models', value: '7' },
      { label: 'Tests passing', value: '103' },
      { label: 'Team size, led', value: '5' },
    ],
    reflection:
      'Redis Pub/Sub lets WebSocket workers scale horizontally while keeping chat state and matching updates responsive across instances.',
    nodes: [
      { id: '01', number: '01', label: 'Client Dispatch' },
      { id: '02', number: '02', label: 'Socket.IO Gateway' },
      { id: '03', number: '03', label: 'Redis Pub/Sub' },
      { id: '04', number: '04', label: 'Scoring Engine' },
      { id: '05', number: '05', label: 'Match Resolver' },
    ],
    githubUrl: 'https://github.com/mitul-bhatia/flately',
    liveUrl: 'https://flately-web.onrender.com',
    image: '/assets/projects/flately.jpg',
  },
  {
    slug: 'agrovers',
    title: 'Agrovers',
    tag: 'AI Soil & Crop Intelligence',
    isFlagship: true,
    problem:
      'An AI assistant that turns raw soil inputs into crop and fertilizer recommendations for low-connectivity, low-literacy users.',
    stack: ['FastAPI', 'LangChain', 'FAISS RAG', 'Python', 'React'],
    metrics: [
      { label: 'Knowledge chunks', value: '484' },
      { label: 'Hit@3, 24-question eval', value: '96%' },
      { label: 'Languages, Hindi + English', value: '2' },
    ],
    reflection:
      'The system combines retrieval with multi-stage validation so recommendations remain useful when source inputs are incomplete or inconsistent.',
    nodes: [
      { id: '01', number: '01', label: 'Telemetry Ingest' },
      { id: '02', number: '02', label: 'Embedding Encoder' },
      { id: '03', number: '03', label: 'FAISS Vector Store' },
      { id: '04', number: '04', label: 'LangChain Loop' },
      { id: '05', number: '05', label: 'Yield Advisory' },
    ],
    githubUrl: 'https://github.com/mitul-bhatia/agrovers_wow',
    liveUrl: 'https://agrovers-wow-tau.vercel.app/',
    image: '/assets/projects/agrovers.jpg',
  },
  {
    slug: 'hexarch',
    title: 'HEXARCH',
    tag: 'Harvard vs shared memory, in Verilog',
    isFlagship: false,
    problem:
      'Can a CPU fetch an instruction and read data in the same cycle? We built a Harvard design and a shared-memory design around one controller and counted every cycle. On the demo program Harvard takes 4 cycles and shared memory takes 6. I did the top-level integration, the controller, the build, the report and the video.',
    stack: ['Verilog', 'Icarus Verilog', 'GitHub Actions', 'LaTeX'],
    githubUrl: 'https://github.com/mitul-bhatia/HEXARCH',
  },
  {
    slug: 'card-fraud-triage',
    title: 'Card Fraud Triage',
    tag: 'Ranking odd transactions for a human to check',
    isFlagship: false,
    problem:
      'Fewer than 2 in 1,000 transactions are fraud, so nobody can review them all. Two models learn only what normal spending looks like, a Gaussian mixture and an autoencoder, and the transactions that fit worst go to the top of the review queue. I was project lead for the team.',
    stack: ['Python', 'scikit-learn', 'PyTorch', 'Jupyter'],
    githubUrl: 'https://github.com/mitul-bhatia/t011-card-fraud-phase1',
    liveUrl: 'https://mitul-bhatia.github.io/t011-card-fraud-phase1/',
  },
  {
    slug: 'creditsense',
    title: 'CreditSense (CREDENCE)',
    tag: 'RBI Lending Compliance Engine',
    isFlagship: false,
    problem:
      'RBI lending compliance engine with rapid customer profile retrieval and regulatory rule checks.',
    stack: ['LightRAG', 'Groq API', 'FastAPI', 'React', 'Vite'],
    image: '/assets/projects/creditsense.jpg',
  },
  {
    slug: 'loan-classifier',
    title: 'GEN AI Loan Approval Classifier',
    tag: 'Explainable Tabular Classification',
    isFlagship: false,
    problem:
      'Explainable tabular classification: XGBoost + LlamaIndex + TabNet audit trails.',
    stack: ['XGBoost', 'RAG', 'Streamlit', 'Python', 'LlamaIndex'],
    githubUrl: 'https://github.com/mitul-bhatia/GEN_AI_LOAN_APPROVAL',
    liveUrl: 'https://genailoanapproval-fdwemcnw96p8fgwpen6xcd.streamlit.app/',
    image: '/assets/projects/loan-classifier.jpg',
  },
  {
    slug: 'f1-strategy',
    title: 'F1 Race Strategy Intelligence',
    tag: 'Formula 1 Telemetry Analytics',
    isFlagship: false,
    problem:
      'DVA capstone, 7-member team, 744K+ Ergast rows, 10 KPIs analyzing pit window optimization.',
    stack: ['Jupyter', 'Python', 'Tableau'],
    githubUrl: 'https://github.com/mitul-bhatia/Sec-A_g-4_F1_Race_Strategy_Intelligence',
    image: '/assets/projects/f1-strategy.jpg',
  },
  {
    slug: 'vulnswarm',
    title: 'VULNSWARM',
    tag: 'Autonomous Repo Triage & CVE Remediation',
    isFlagship: false,
    problem:
      'Autonomous repository triage and CVE remediation through multi-agent vulnerability analysis.',
    stack: ['LangGraph', 'ChromaDB', 'Docker', 'Semgrep', 'FastAPI'],
    image: '/assets/projects/vulnswarm.jpg',
  },
];

export const FLAGSHIP_PROJECTS = PROJECTS.filter((p) => p.isFlagship);
export const SECONDARY_PROJECTS = PROJECTS.filter((p) => !p.isFlagship);

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
