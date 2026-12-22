import type { Project, Experience, Education, SkillCategory, Certification } from '../types';

export const PERSONAL_INFO = {
  name: 'Kamireddy Nithin Kumar',
  displayName: 'Kamireddy Nithin Kumar',
  role: 'Software Engineer | Full-Stack & AI',
  intro: 'B.Tech CSE graduate looking for a fresher software role building full-stack web applications and practical AI systems.',
  aboutSentences: [
    'I am a final-year B.Tech Computer Science & Engineering student (2026) at Saveetha School of Engineering with a CGPA of 8.5/10.',
    'From 5 June to 7 December 2026, I worked as an AI Full-Stack Intern at Lexon IT, developing full-stack interfaces, backend integrations, and AI-assisted workflows.',
    'I am seeking a fresher software engineering role where I can contribute to building reliable web applications and applied AI products.',
  ],
  email: 'nithinreddy5181@gmail.com',
  githubUrl: 'https://github.com/Nithinreddy44',
  linkedinUrl: 'https://www.linkedin.com/in/kamireddy-nithin-kumar-reddy-7180b6259/',
  resumeUrl: '/resume.pdf',
  profileImage: '/images/profile.jpg',
};

export const PROJECTS: Project[] = [
  {
    id: 'predictive-maintenance',
    title: 'Predictive Maintenance',
    tagline: 'Industrial sensor telemetry classification and machine failure risk dashboard.',
    category: 'ai-ml',
    featured: true,
    problem: 'Industrial machinery experiences unexpected component failures when sensor anomalies are not flagged ahead of time.',
    solution: 'Built a Python ML preprocessing and classification pipeline (Logistic Regression, Random Forest, XGBoost) paired with an interactive Chart.js telemetry dashboard.',
    contribution: 'Implemented the telemetry cleaning workflow, trained classification benchmarks, and built the failure-risk visualization interface.',
    architecture: 'Sensor Telemetry -> Cleaning & Feature Engineering -> ML Classifiers (XGBoost / Random Forest) -> Diagnostic Web Dashboard',
    technologies: ['Python', 'XGBoost', 'Random Forest', 'Scikit-Learn', 'Pandas', 'NumPy', 'Chart.js', 'HTML5/CSS3'],
    keyFeatures: [
      'Automated handling of missing sensor readings and telemetry normalization',
      'Side-by-side comparison across Logistic Regression, Random Forest, and XGBoost',
      'Interactive Chart.js visualization of failure trends and machine diagnostics',
    ],
    engineeringChallenges: [
      'Handling class imbalance in failure telemetry records without overfitting',
      'Removing collinear sensor noise across features',
    ],
    results: [],
    githubUrl: 'https://github.com/Nithinreddy44/Predictive-Maintenance-and-Process-Intelligence-by-Infosys',
    liveUrl: 'https://infosysdashboard.netlify.app/',
  },
  {
    id: 'ragforge-ai',
    title: 'RAGForge AI',
    tagline: 'Document retrieval and context-grounded question answering using RAG.',
    category: 'ai-ml',
    featured: true,
    problem: 'Standard language model queries lack private document context and often produce ungrounded answers.',
    solution: 'Built a Retrieval-Augmented Generation workflow that ingests documents, indexes vector embeddings in ChromaDB, retrieves relevant chunks via semantic similarity, and generates context-backed responses through FastAPI.',
    contribution: 'Designed the document chunking strategy, ChromaDB vector retrieval chain, and FastAPI query pipeline.',
    architecture: 'Document Ingestion -> Chunking & Embeddings -> ChromaDB Vector Store -> Semantic Retrieval -> LLM Answer Generation',
    technologies: ['Python', 'RAG', 'LangChain', 'OpenAI API', 'ChromaDB', 'FastAPI'],
    keyFeatures: [
      'Token-aware document ingestion and recursive chunking pipeline',
      'Semantic similarity search over vector embeddings in ChromaDB',
      'Modular Python FastAPI service for context-grounded QA',
    ],
    engineeringChallenges: [
      'Tuning chunk sizes and overlap to preserve semantic context',
      'Reducing retrieval latency across multi-document stores',
    ],
    results: [],
    githubUrl: '',
  },
  {
    id: 'codescope',
    title: 'CodeScope AI',
    tagline: 'Automated repository analysis for tech stack, domain, security, and architecture.',
    category: 'ai-ml',
    featured: true,
    problem: 'Understanding unfamiliar repositories requires tedious manual directory inspection to map tech stacks, architecture, and potential risks.',
    solution: 'Built an asynchronous FastAPI analyzer paired with a React TypeScript dashboard that inspects project trees for frameworks, application domains, architectural patterns, and security findings.',
    contribution: 'Built the async FastAPI multi-detector backend, SQLite result store, and React TypeScript dashboard.',
    architecture: 'Project Upload -> FastAPI Async Detectors (Tech, Domain, Architecture, Security) -> SQLite Cache -> React UI',
    technologies: ['Python', 'FastAPI', 'React', 'TypeScript', 'Tailwind CSS', 'SQLite', 'Pydantic'],
    keyFeatures: [
      'Dedicated detector modules for tech stack, domain, architecture, and security auditing',
      'Asynchronous FastAPI processing with Pydantic validation',
      'Interactive React TypeScript summary dashboard with SQLite persistence',
    ],
    engineeringChallenges: [
      'Parsing heterogeneous repository layouts cleanly without excessive memory use',
      'Keeping backend-frontend report payloads strictly typed with Pydantic and TypeScript',
    ],
    results: [],
    githubUrl: 'https://github.com/Nithinreddy44/CodeScope',
    liveUrl: 'https://codescopeais.netlify.app/',
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker',
    tagline: 'Categorized income and expense tracker with interactive spending charts.',
    category: 'data',
    featured: false,
    problem: 'Monitoring daily expenses across categories and monthly totals without clear visual summaries makes budgeting difficult.',
    solution: 'Built a responsive browser application with categorized transaction tracking, live balance totals, Chart.js spending breakdowns, and persistent LocalStorage state.',
    contribution: 'Developed the transaction state engine, category aggregation logic, Chart.js breakdown views, and LocalStorage persistence.',
    architecture: 'Browser UI -> Transaction State Manager -> Category Aggregator -> LocalStorage + Chart.js',
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'Chart.js', 'LocalStorage API'],
    keyFeatures: [
      'Categorized income and expense ledger with live balance calculation',
      'Interactive category spending charts via Chart.js',
      'Client-side persistence using the LocalStorage API',
    ],
    engineeringChallenges: [
      'Keeping summary totals and charts synchronized immediately on every ledger update',
    ],
    results: [],
    githubUrl: 'https://github.com/Nithinreddy44/Expense-tracker',
    liveUrl: 'https://expense-tracker-psi-steel.vercel.app',
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'lexonit',
    role: 'AI Full-Stack Intern',
    company: 'Lexon IT',
    period: '5 June — 7 December 2026',
    badge: 'Internship',
    badgeType: 'active',
    description:
      'Worked on full-stack web applications, REST/FastAPI API integrations, UI components, and AI-assisted application workflows.',
    technologies: ['Python', 'FastAPI', 'React', 'Next.js', 'TypeScript', 'PostgreSQL'],
    contributions: [
      'Built frontend features in React, Next.js, and TypeScript alongside backend API integrations.',
      'Developed FastAPI endpoints and integrated AI/RAG workflows into application features.',
      'Performed testing, debugging, and deployment updates across full-stack workflows.',
    ],
  },
];

export const EDUCATION: Education = {
  degree: 'B.Tech in Computer Science & Engineering',
  institution: 'Saveetha School of Engineering',
  location: 'Chennai, India',
  period: '2022 — 2026',
  focus: 'CGPA: 8.5 / 10',
  highlights: [
    'Saveetha School of Engineering — B.Tech CSE (2026), CGPA: 8.5/10',
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    name: 'Frontend',
    icon: 'Layers',
    description: 'User interfaces, responsive layouts, and interactive client workflows.',
    skills: [
      { name: 'React.js', category: 'Frontend', proficiency: 'Production', context: '', tags: [] },
      { name: 'Next.js', category: 'Full-Stack', proficiency: 'Production', context: '', tags: [] },
      { name: 'TypeScript', category: 'Language', proficiency: 'Production', context: '', tags: [] },
      { name: 'JavaScript', category: 'Language', proficiency: 'Production', context: '', tags: [] },
      { name: 'HTML5 & CSS3', category: 'Core Web', proficiency: 'Production', context: '', tags: [] },
      { name: 'Tailwind CSS', category: 'Styling', proficiency: 'Production', context: '', tags: [] },
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    icon: 'Server',
    description: 'REST APIs, server logic, and relational data access.',
    skills: [
      { name: 'Python', category: 'Language', proficiency: 'Production', context: '', tags: [] },
      { name: 'FastAPI', category: 'Framework', proficiency: 'Production', context: '', tags: [] },
      { name: 'Node.js', category: 'Runtime', proficiency: 'Advanced', context: '', tags: [] },
      { name: 'REST APIs', category: 'Architecture', proficiency: 'Production', context: '', tags: [] },
      { name: 'SQLAlchemy', category: 'ORM', proficiency: 'Advanced', context: '', tags: [] },
    ],
  },
  {
    id: 'ai-data',
    name: 'AI & Data',
    icon: 'Brain',
    description: 'Applied machine learning, retrieval pipelines, and data processing.',
    skills: [
      { name: 'RAG & LangChain', category: 'GenAI', proficiency: 'Production', context: '', tags: [] },
      { name: 'OpenAI API', category: 'GenAI', proficiency: 'Production', context: '', tags: [] },
      { name: 'Scikit-Learn & XGBoost', category: 'ML', proficiency: 'Advanced', context: '', tags: [] },
      { name: 'Pandas & NumPy', category: 'Data', proficiency: 'Production', context: '', tags: [] },
    ],
  },
  {
    id: 'database-cloud',
    name: 'Database & Cloud',
    icon: 'Database',
    description: 'Relational databases, vector storage, and web deployment.',
    skills: [
      { name: 'SQL / Oracle SQL', category: 'Relational DB', proficiency: 'Production', context: '', tags: [] },
      { name: 'PostgreSQL & SQLite', category: 'Relational DB', proficiency: 'Advanced', context: '', tags: [] },
      { name: 'ChromaDB', category: 'Vector Store', proficiency: 'Advanced', context: '', tags: [] },
      { name: 'Vercel & Netlify', category: 'Deployment', proficiency: 'Production', context: '', tags: [] },
    ],
  },
  {
    id: 'tools',
    name: 'Tools',
    icon: 'Cpu',
    description: 'Version control, build tooling, and API verification.',
    skills: [
      { name: 'Git & GitHub', category: 'VCS', proficiency: 'Production', context: '', tags: [] },
      { name: 'Vite', category: 'Build', proficiency: 'Production', context: '', tags: [] },
      { name: 'Postman', category: 'Testing', proficiency: 'Production', context: '', tags: [] },
      { name: 'VS Code', category: 'IDE', proficiency: 'Production', context: '', tags: [] },
    ],
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'oracle-sql-cert',
    title: 'Oracle Database SQL Certified',
    issuer: 'Oracle',
    issueDate: 'Verified Credential',
    category: 'Database & SQL',
    badge: 'Oracle Certified',
    description:
      'Certification validating relational SQL querying, schema design, joins, aggregation, and database fundamentals.',
    skills: ['Oracle SQL', 'Relational Databases', 'Querying', 'Schema Design'],
    driveUrl: '',
    featured: true,
  },
];
