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
    slug: 'aegis',
    title: 'AEGIS',
    tag: 'Multi-Agent AI Security & Guardrail Engine',
    isFlagship: true,
    problem:
      'A four-agent remediation pipeline. It triages Semgrep findings with AST awareness, writes a patch, reviews it and opens the pull request. Every patch is verified in a Docker sandbox with no network, all capabilities dropped and a read-only mount.',
    stack: ['FastAPI', 'Python', 'LangChain', 'Semgrep', 'React', 'Next.js', 'Docker'],
    metrics: [
      { label: 'Cooperating agents', value: '4' },
      { label: 'Tests, green in CI', value: '15' },
      { label: 'Sandbox', value: 'No network' },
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
      'Two-stage roommate matching: hard eligibility first (same city, overlapping budget, mutual gender preference), then a 0-100 weighted score across cleanliness, sleep, habits and social level. A mutual opt-in opens a Socket.IO chat, with a Redis adapter so state carries across server instances.',
    stack: ['React 19', 'Redux Toolkit', 'Express 5', 'MongoDB Atlas', 'Socket.IO', 'Redis', 'Node.js'],
    metrics: [
      { label: 'Tests', value: '53' },
      { label: 'Prisma models', value: '7' },
      { label: 'Sync layer', value: 'Redis Pub/Sub' },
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
    liveUrl: 'https://frontend-roan-one-suwo5dr71s.vercel.app/',
    image: '/assets/projects/flately.jpg',
  },
  {
    slug: 'agrovers',
    title: 'Agrovers',
    tag: 'AI Soil & Crop Intelligence',
    isFlagship: true,
    problem:
      'Walks a farmer through soil tests they can run at home, validates every answer, and turns them into crop and fertilizer advice in Hindi or English. Retrieval runs over a 484-chunk FAISS index built from 10 soil and crop documents, and three report agents write the PDF.',
    stack: ['FastAPI', 'LangChain', 'FAISS RAG', 'Python', 'React'],
    metrics: [
      { label: 'Knowledge base', value: '484 chunks' },
      { label: 'Retrieval hit@3', value: '95.8%' },
      { label: 'Tests', value: '108' },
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
