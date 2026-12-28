export interface ExperienceItem {
  role: string;
  organization: string;
  tenure: string;
  context: string;
  skills?: string[];
  details: string[];
}

export interface Profile {
  name: string;
  primaryTitle: string;
  alternateTitle: string;
  subtitle: string;
  email: string;
  phone: string;
  location: string;
  domain: string;
  alternateNames: string[];
  keywords: string[];
  github: string;
  linkedin: string;
  x: string;
  leetcode: string;
  codeforces: string;
  degree: string;
  school: string;
  years: string;
  cgpa: string;
  academicStatus: string;
  classXII: { school: string; percentage: string };
  classX: { school: string; percentage: string };
  ratings: { leetcode: string; codeforces: string };
  aiStudio: { tenure: string; description: string };
  experience: ExperienceItem[];
  honors: Array<{ title: string; detail?: string }>;
  heroStamp: string;
  positioning: string;
  bio: string;
  resumeSummary: string;
  metaDescription: string;
  openGraphDescription: string;
  methodology: Array<{ id: string; title: string; description: string }>;
}

export const PROFILE: Profile = {
  name: 'Mitul Bhatia',
  primaryTitle: 'AI / Full-Stack Engineer',
  alternateTitle: 'Backend-focused engineering student',
  subtitle: 'Agentic Systems & LLM Infrastructure',
  email: 'mitul.bhatia2024@nst.rishihood.edu.in',
  phone: '+91 76686 46665',
  location: 'Dehradun, Uttarakhand, India',
  domain: 'https://mitulb95.dev',
  alternateNames: ['mitulb95', 'mitul-bhatia', 'Mitul Bhatai', 'Mitul Bhatia NST', 'mitulb05'],
  keywords: [
    'Mitul Bhatia',
    'mitulb95',
    'mitul-bhatia',
    'Mitul Bhatai',
    'mitulb95.dev',
    'Mitul Bhatia Portfolio',
    'Mitul Bhatia AI Engineer',
    'Mitul Bhatia Newton School of Technology',
    'Mitul Bhatia Rishihood University',
    'AI Engineer',
    'AI Agent Engineer',
    'Full-Stack Engineer',
    'Backend Engineer',
    'AI Systems Engineer',
    'LLM Infrastructure Engineer',
    'LangGraph',
    'CrewAI',
    'LangChain',
    'RAG Pipelines',
    'Retrieval-Augmented Generation',
    'FastAPI',
    'Next.js',
    'React 19',
    'Python',
    'TypeScript',
    'Vector Databases',
    'FAISS',
    'Qdrant',
    'ChromaDB',
    'LightRAG',
    'GraphRAG',
    'Docker',
    'PostgreSQL',
    'Redis',
    'WebSockets',
    'Socket.IO',
    'Semgrep',
    'Multi-Agent Systems',
    'AI Guardrails',
    'AEGIS AI Guardrail',
    'Flately',
    'Agrovers',
    'CreditSense',
    'VulnSwarm',
  ],
  github: 'https://github.com/mitul-bhatia',
  linkedin: 'https://www.linkedin.com/in/mitul-bhatia-449731300',
  x: 'https://x.com/mitulb05',
  leetcode: 'https://leetcode.com/u/mitulbhatia/',
  codeforces: 'https://codeforces.com/profile/mitul_bhatia',
  degree: 'B.Tech in Artificial Intelligence',
  school: 'Newton School of Technology, Rishihood University',
  years: '2024 - 2028',
  cgpa: '9.2 / 10.0',
  academicStatus: 'Currently in Semester 5',
  classXII: {
    school: 'Shri Chaitanya High School',
    percentage: '8.1 / 10.0',
  },
  classX: {
    school: "St. Joseph's Academy, Dehradun",
    percentage: '95.0%',
  },
  ratings: {
    leetcode: '1,424',
    codeforces: '921',
  },
  aiStudio: {
    tenure: '2025 - 2026',
    description:
      'Selected as one of two teams university-wide for the Rishihood AI Studio, with GPU-cluster access for agentic and RAG work.',
  },
  experience: [
    {
      role: 'AI Engineering Intern',
      organization: 'eBibil Technologies',
      tenure: 'Oct 2026 - Dec 2026',
      context: 'Most recent role · AI model training and business automation',
      skills: ['Python', 'Model training', 'Web development', 'Workflow automation'],
      details: [
        'Work on AI model training for client and internal projects, alongside web development across client-facing and internal applications.',
        'Build B2B sales-funnel automation and replace repetitive business tasks with automated workflows.',
      ],
    },
    {
      role: 'Software Developer & QA Tester',
      organization: 'Kolably',
      tenure: 'Jul 2026 - Sep 2026',
      context: 'Remote · Creator-business collaboration platform',
      skills: ['QA', 'User journeys', 'Defect triage'],
      details: [
        'Worked alongside the founding team on a live platform connecting local businesses with nearby content creators.',
        'Functional QA and user-journey checks across campaign-management workflows, with defect reports and feature-request tags to help triage the backlog.',
      ],
    },
    {
      role: 'Core AI Contributor',
      organization: 'Raindeer.social',
      tenure: 'May 2026 - Jul 2026',
      context: 'Remote · AI-agent social media platform',
      skills: ['CrewAI', 'LangGraph', 'Python', 'Multi-Agent', 'Asyncio'],
      details: [
        'Worked on the agent pipeline covering onboarding, research, creative briefs, generation and review.',
        'Supported human-reviewed content workflows for two channels (LinkedIn and X), with scheduling and publishing.',
      ],
    },
    {
      role: 'AI Studio Fellow',
      organization: 'Newton School of Technology',
      tenure: '2025 - 2026',
      context: 'Selected cohort · Dedicated GPU compute',
      skills: ['PyTorch', 'NVIDIA GPUs', 'FAISS RAG', 'LangChain'],
      details: [
        'Prototyped and shipped production-oriented agentic and RAG pipelines through coursework and independent systems.',
      ],
    },
  ],
  honors: [
    { title: 'WorldQuant BRAIN Consultant Program', detail: 'Selected through quantitative alpha research' },
    { title: 'Tata Data Visualisation', detail: 'Forage Job Simulation · Jan 2026' },
    { title: 'Mumbai Hacks', detail: 'Prototype and presentation participant' },
  ],
  heroStamp: "B.Tech AI · Newton School of Technology '28",
  positioning:
    'I build AI and backend systems and I care whether they hold up. Below is the work I would show you first.',
  bio:
    'I am an AI and full-stack engineering student at Newton School of Technology, Rishihood University, and most recently an AI engineering intern at eBibil Technologies. My work spans agent orchestration, retrieval systems, backend APIs, and real-time product experiences.\n\nI care about the parts that make an AI system dependable: clear state, useful guardrails, grounded retrieval, and software that remains understandable after the demo.',
  resumeSummary:
    'AI and full-stack engineering student, most recently an AI engineering intern at eBibil Technologies, with earlier startup experience at Kolably (software development and QA) and Raindeer.social (AI contributor), hands-on work across multi-agent systems, RAG pipelines, FastAPI, React, and real-time infrastructure, with a 9.2 CGPA at Newton School of Technology.',
  metaDescription:
    'Official portfolio of Mitul Bhatia (mitulb95) — AI and Full-Stack Engineer. Building agentic systems, LangGraph multi-agent workflows, RAG pipelines, FastAPI services, and production web applications.',
  openGraphDescription:
    'Mitul Bhatia (mitulb95.dev) — AI & Full-Stack Engineer building agentic systems, LangGraph orchestration, RAG pipelines, and resilient backend systems.',
  methodology: [
    {
      id: '01',
      title: 'Start with the user path',
      description: 'Define the decision or task before choosing models, tools, or infrastructure.',
    },
    {
      id: '02',
      title: 'Make state explicit',
      description: 'Keep orchestration steps, memory boundaries, and failure handling visible in the system design.',
    },
    {
      id: '03',
      title: 'Measure the critical path',
      description: 'Track latency, matching quality, and retrieval behavior where they affect the product experience.',
    },
    {
      id: '04',
      title: 'Ship and iterate',
      description: 'Move from prototype to a working interface, then use real constraints and feedback to improve it.',
    },
  ],
};
