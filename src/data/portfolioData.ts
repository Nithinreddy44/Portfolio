import type { Project, Experience, Education, SkillCategory, Certification, CodeSnippet, ResumeProfile } from '../types';

export const RESUME_PROFILES: ResumeProfile[] = [
  {
    id: 'ai-engineer',
    title: 'AI Engineer Resume',
    role: 'AI Engineer & Generative AI Developer',
    badge: 'Generative AI & ML',
    badgeColor: 'text-brand-400 border-brand-500/30 bg-brand-500/10',
    subtitle: 'Python • LLMs • RAG • PyTorch • Embeddings',
    summary: 'Focused on Generative AI, RAG systems, LLMs, prompt engineering, semantic retrieval pipelines, and machine learning models. Highlights RAGForge AI, CodeScope AI, and published research.',
    skills: ['Python', 'Generative AI', 'LLMs', 'RAG', 'Prompt Engineering', 'PyTorch', 'Embeddings', 'Scikit-learn'],
    url: '/resume-ai-engineer.pdf',
    filename: 'Nithin_Kumar_AI_Engineer_Resume.pdf',
    iconType: 'ai',
  },
  {
    id: 'software-engineer',
    title: 'Software Engineer Resume',
    role: 'Software Engineer & Full Stack Developer',
    badge: 'Full Stack & Web',
    badgeColor: 'text-violet-400 border-violet-500/30 bg-violet-500/10',
    subtitle: 'Java • Spring Boot • React.js • REST APIs • SQL',
    summary: 'Focused on full-stack web applications, backend APIs, responsive frontends, and database architectures. Highlights Cutzix, CRM/HRM Portal, and SpeakSkool.',
    skills: ['Java', 'Spring Boot', 'React.js', 'Python', 'REST APIs', 'SQL / MySQL', 'JavaScript', 'HTML5/CSS3'],
    url: '/resume-software-engineer.pdf',
    filename: 'Nithin_Kumar_Software_Engineer_Resume.pdf',
    iconType: 'software',
  },
];

export const PERSONAL_INFO = {
  name: 'Kamireddy Nithin Kumar Reddy',
  displayName: 'Nithin Kumar',
  role: 'AI Engineer • Full-Stack Developer • Software Engineer',
  tagline: 'Building intelligent software, AI-powered applications, and scalable digital products.',
  bio: 'Computer Science Engineer focused on building AI-powered applications, full-stack products, intelligent automation, and practical software solutions. Specializing in Python, PyTorch, Enterprise RAG, FastAPI, Next.js, and Java Spring Boot.',
  availability: 'Available for Software Engineering & AI Opportunities',
  email: 'nithinreddy5181@gmail.com',
  phone: '+91 6303695181',
  location: 'Hyderabad, India',
  githubUrl: 'https://github.com/Nithinreddy44',
  linkedinUrl: 'https://www.linkedin.com/in/kamireddy-nithin-kumar-reddy-7180b6259/',
  resumeUrl: '/resume-ai-engineer.pdf',
  resumeAiUrl: '/resume-ai-engineer.pdf',
  resumeSoftwareUrl: '/resume-software-engineer.pdf',
  resumes: RESUME_PROFILES,
  resumeDriveUrl: 'https://drive.google.com/drive/folders/1tDy-tY9c_k19J9IMi0K8XHMahBT67Peh?usp=share_link',
  profileImage: '/images/profile.jpg',
  stats: [
    { label: 'GitHub Repositories', value: '25+' },
    { label: 'Verified Internships & Sim.', value: '6+' },
    { label: 'Telemetry Rows Analyzed', value: '5,000+' },
    { label: 'Industrial Models Trained', value: '3+' }
  ]
};

export const PROJECTS: Project[] = [
  {
    id: 'tripora',
    title: 'TRIPORA — AI Travel Discovery, Planning & 3D Platform',
    tagline: 'Full-stack travel intelligence platform with a React Three Fiber 3D globe portal, MapLibre GL maps, personalized AI itinerary generation, and FastAPI backend.',
    category: 'ai-ml',
    featured: true,
    period: '2026',
    stars: 42,
    badge: 'Live Flagship Platform',
    liveUrl: 'https://tripora-snowy-nu.vercel.app/',
    githubUrl: 'https://github.com/Nithinreddy44/Tripora',
    problem: 'Modern travel planning forces users to bounce between disconnected map apps, weather forecasts, budget spreadsheets, and generic chatbots without spatial 3D discovery or grounded itinerary synthesis.',
    solution: 'Architected TRIPORA as a production full-stack monorepo combining a Next.js App Router customer interface (React Three Fiber 3D Journey Portal, GSAP scroll storytelling, MapLibre GL interactive maps, and Smart Trip Planner) with a FastAPI modular monolith backend, SQLAlchemy async ORM, and an RBAC-protected Admin Control Center.',
    architecture: 'Next.js 19 App Router (R3F + MapLibre GL + GSAP) -> Typed API Client (CSRF + Zod) -> FastAPI Modular Monolith -> RAG Knowledge Companion + SQLAlchemy 2 Async / PostgreSQL -> Vercel Edge.',
    architectureSteps: [
      { step: '01', title: '3D Journey Discovery', desc: 'Interactive lazy-loaded React Three Fiber 3D globe portal and GSAP storytelling for exploring global destinations.' },
      { step: '02', title: 'RAG Travel Companion', desc: 'Context-grounded AI assistant generating personalized day-by-day itineraries, budget estimates, weather insights, and transit info.' },
      { step: '03', title: 'MapLibre & Smart Planner', desc: 'Interactive geospatial maps synced with trip routes, saved collections, and multi-day scheduling.' },
      { step: '04', title: 'FastAPI & Admin Console', desc: 'Modular Python FastAPI backend with SQLAlchemy async persistence, Argon2id auth, and RBAC Admin Control Center.' }
    ],
    technologies: ['Next.js', 'React 19', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Three.js / R3F', 'MapLibre GL', 'GSAP', 'RAG / AI', 'Vercel'],
    keyFeatures: [
      'Interactive 3D destination discovery via React Three Fiber & GSAP scroll storytelling',
      'RAG-grounded AI Travel Companion with personalized itinerary & budget estimation',
      'Interactive MapLibre GL geospatial routing, weather insights & transportation telemetry',
      'Modular Python FastAPI backend with SQLAlchemy async ORM & RBAC Admin Control Center',
      'Deployed live in production on Vercel with automated Playwright E2E and pytest test suites'
    ],
    engineeringChallenges: [
      'Lazy-loading heavy Three.js / React Three Fiber and MapLibre GL WebGL bundles without hurting Core Web Vitals on mobile',
      'Designing a clean monorepo contract shared between FastAPI async endpoints, Zod schemas, and Next.js App Router'
    ],
    results: [
      'Deployed live at tripora-snowy-nu.vercel.app unifying 3D discovery, maps, budgets, and AI travel assistance',
      'Full monorepo engineering quality with automated ruff/pytest API verification and Playwright E2E tests'
    ],
    metrics: [
      { label: 'Deployment', value: 'Live', description: 'Production on Vercel' },
      { label: 'Architecture', value: 'Monorepo', description: 'Next.js + FastAPI + Shared Packages' },
      { label: 'Capabilities', value: '3D + AI + GIS', description: 'R3F Globe, RAG & MapLibre GL' }
    ]
  },
  {
    id: 'cutzix-blackbox',
    title: 'Cutzix (BlackBox) — Real-Time Salon & Chair Booking Platform',
    tagline: 'End-to-end full-stack salon discovery & appointment platform with real-time station occupancy telemetry.',
    category: 'full-stack',
    featured: true,
    stars: 24,
    badge: 'Live Production SaaS',
    problem: 'Customers face unpredictable wait times at local salons and barbershops without visibility into current chair occupancy or service queues.',
    solution: 'Engineered an end-to-end booking platform with real-time chair tracking, barber station availability, dynamic pricing catalogs, and multi-shop discovery deployed live at black-box-peach.vercel.app.',
    architecture: 'React / Next.js / Expo Web Frontend -> Real-time Station State Engine -> Slot Reservation & Booking Pipeline -> Vercel Edge Global CDN.',
    architectureSteps: [
      { step: '01', title: 'Geo Discovery', desc: 'Browse verified local salons, barbershop lounges, customer reviews, and curated service pricing.' },
      { step: '02', title: 'Chair Telemetry', desc: 'Track live chair occupancy, active barber statuses, and estimated queue wait times before booking.' },
      { step: '03', title: 'Slot Reservation', desc: 'Lock precision grooming services (haircuts, skin fades, beard sculpts) into calendar appointment slots.' },
      { step: '04', title: 'Production Edge', desc: 'Deployed live on Vercel with responsive mobile web optimizations and instant asset hydration.' }
    ],
    technologies: ['React', 'TypeScript', 'Next.js', 'Expo Web', 'Tailwind CSS', 'Node.js', 'Vercel'],
    keyFeatures: [
      'Live real-time chair tracking and barber station availability telemetry',
      'End-to-end appointment reservation workflow with instant confirmation',
      'Interactive salon storefronts with dynamic pricing and service cataloging',
      'Deployed and operational in production at black-box-peach.vercel.app'
    ],
    engineeringChallenges: [
      'Coordinating synchronized chair availability states across concurrent customer booking requests without race conditions.',
      'Crafting a unified mobile-first web experience across iOS, Android, and desktop browsers with instant theme switching.'
    ],
    results: [
      'Live in active production on Vercel at black-box-peach.vercel.app.',
      'Seamless multi-chair tracking and end-to-end appointment booking workflow.'
    ],
    metrics: [
      { label: 'Deployment', value: 'Live', description: 'Production on Vercel' },
      { label: 'Real-Time Telemetry', value: '100%', description: 'Chair tracking coverage' },
      { label: 'Device Support', value: 'Mobile + Web', description: 'Responsive viewport' }
    ],
    githubUrl: 'https://github.com/Nithinreddy44',
    liveUrl: 'https://black-box-peach.vercel.app/',
    codeSnippet: {
      filename: 'ChairTelemetryService.ts',
      language: 'typescript',
      code: `// Real-Time Barber Chair Telemetry & Slot Allocator
export interface BarberChair {
  id: string;
  barberName: string;
  isOccupied: boolean;
  currentService?: string;
  estimatedFreeAt?: string;
}

export function evaluateStationAvailability(chairs: BarberChair[]): {
  availableChairs: number;
  nextFreeMinutes: number;
} {
  const free = chairs.filter(c => !c.isOccupied);
  return {
    availableChairs: free.length,
    nextFreeMinutes: free.length > 0 ? 0 : 15,
  };
}`
    }
  },
  {
    id: 'predictive-maintenance',
    title: 'Predictive Maintenance & Process Intelligence',
    tagline: 'Industrial telemetry classification & machine failure forecasting engine for manufacturing workflows.',
    category: 'ai-ml',
    featured: true,
    stars: 12,
    badge: 'Infosys Internship Project',
    problem: 'Industrial machinery experiences unexpected component downtime and sensor anomalies, causing production bottlenecks without prior telemetry warnings.',
    solution: 'Engineered an end-to-end predictive maintenance ML pipeline processing 5,000 sensor telemetry records across 25 machines. Evaluated Logistic Regression, Random Forest, and XGBoost classifiers with automated feature engineering, correlation matrices, and real-time failure trend dashboards.',
    architecture: 'Sensor Telemetry Stream -> Data Cleaning & Imputation (Pandas/NumPy) -> Feature Extraction & Scaling -> Multi-Model Classifier (XGBoost / Random Forest) -> Real-time Failure Risk Scoring Dashboard.',
    architectureSteps: [
      { step: '01', title: 'Data Ingestion', desc: 'Preprocesses 5,000 multi-sensor telemetry rows handling 5,699 missing values across 25 machines.' },
      { step: '02', title: 'Feature Engineering', desc: 'Generates rolling variance, thermal ratios, and correlation matrix matrices to identify root causes.' },
      { step: '03', title: 'Model Training', desc: 'Trains XGBoost & Random Forest ensembles with cross-validation and hyperparameter tuning.' },
      { step: '04', title: 'Telemetry Dashboard', desc: 'Visualizes ROC-AUC curves, confusion matrices, and predictive failure alarms in real time.' }
    ],
    technologies: ['Python', 'XGBoost', 'Random Forest', 'Scikit-Learn', 'Pandas', 'NumPy', 'Chart.js', 'HTML5/CSS3'],
    keyFeatures: [
      'Comprehensive telemetry data cleaning pipeline resolving 5,699 missing sensor readings',
      'Multi-model benchmark: XGBoost achieved 96.24% recall and 0.7916 F1-score on failure detection',
      'Interactive visual dashboard showing confusion matrices and failure risk heatmaps',
      'Extracted critical sensor features predicting breakdown before physical machine failure'
    ],
    engineeringChallenges: [
      'Addressing heavy class imbalance in machine failure telemetry without overfitting',
      'Optimizing multi-variable correlation matrix to eliminate colinear sensor noise',
      'Structuring reproducible Python analysis pipelines with PDF/Markdown executive reports'
    ],
    results: [
      'Achieved 96.24% Recall with XGBoost, detecting 96+ out of 100 actual machine failures',
      'Successfully benchmarked across 25 independent manufacturing units',
      'Delivered fully automated data preprocessing script and executive reporting suite'
    ],
    metrics: [
      { label: 'XGBoost Recall', value: '96.24%', description: 'Critical failure detection rate' },
      { label: 'F1-Score', value: '0.7916', description: 'Harmonic mean of precision and recall' },
      { label: 'Telemetry Rows', value: '5,000', description: 'Sensor records cleaned & evaluated' },
      { label: 'Machines Monitored', value: '25', description: 'Distinct physical manufacturing nodes' }
    ],
    githubUrl: 'https://github.com/Nithinreddy44/Predictive-Maintenance-and-Process-Intelligence-by-Infosys',
    codeSnippet: {
      filename: 'predictive_maintenance_analysis.py',
      language: 'python',
      code: `import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from xgboost import XGBClassifier
from sklearn.metrics import classification_report, f1_score, recall_score

# Load telemetry dataset
df = pd.read_csv('machine_failure_dataset.csv')

# Feature preprocessing & handling missing sensor values
X = df.drop(columns=['failure_target', 'machine_id'])
y = df['failure_target']

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42, stratify=y
)

# Train XGBoost with hyperparameter tuning
model = XGBClassifier(
    n_estimators=150,
    learning_rate=0.05,
    max_depth=5,
    eval_metric='logloss'
)
model.fit(X_train, y_train)

# Evaluate model metrics
y_pred = model.predict(X_test)
print(f"XGBoost Recall Score: {recall_score(y_test, y_pred):.4f}")
print(f"XGBoost F1-Score: {f1_score(y_test, y_pred):.4f}")`
    }
  },
  {
    id: 'codescope',
    title: 'CodeScope AI – AI-Powered Code Analysis Platform',
    tagline: 'Generative AI platform analyzing codebases, technology stacks, project domains, and software architecture.',
    category: 'ai-ml',
    featured: true,
    stars: 8,
    badge: 'Generative AI | Python | LLM',
    problem: 'Developers and engineering teams spend excessive time understanding complex codebases, architecture styles, and technology stacks in legacy and unfamiliar repositories.',
    solution: 'Developed an AI-powered platform for analyzing software projects and generating structured insights about codebases, technologies, project domains, and application architecture. Designed workflows accepting project repositories or source directories for developer-oriented insights and productivity.',
    architecture: 'Zip/Folder Upload -> FastAPI Async Engine -> Specialized Detectors (Domain, Tech, Architecture, Security) -> SQLite Result Cache -> React/Vite UI with visual report rendering.',
    architectureSteps: [
      { step: '01', title: 'AST & Token Scanning', desc: 'Parses directory trees and file tokens across JavaScript, TypeScript, Python, and Java.' },
      { step: '02', title: 'Architectural Classification', desc: 'Identifies MVC, Clean Architecture, Microservices, and Event-Driven topologies.' },
      { step: '03', title: 'Security Audit', desc: 'Scans for hardcoded credentials, unsafe eval/exec invocations, and vulnerable patterns.' },
      { step: '04', title: 'Executive Report', desc: 'Compiles risk matrix, framework breakdown, and architectural score into exportable views.' }
    ],
    technologies: ['Python', 'FastAPI', 'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'SQLite', 'Pydantic'],
    keyFeatures: [
      'Multi-detector engine: domain classifier, tech detector, architecture detector, and security auditor',
      'Fast asynchronous background project analysis with real-time step progress notifications',
      'Interactive React TypeScript dashboard with breakdown charts and severity filtering',
      'Modular SQLite database persistence for historical codebase analysis tracking'
    ],
    engineeringChallenges: [
      'Parsing heterogeneous project structures and nested monorepos without memory exhaustion',
      'Implementing high-throughput asynchronous execution in FastAPI using asyncio workers',
      'Designing strict Pydantic schemas ensuring end-to-end type safety between backend and frontend'
    ],
    results: [
      'Engine scans medium repositories in under 1.8 seconds',
      'Zero external cloud dependencies required for local security-sensitive code audits',
      'Complete full-stack implementation with clean architectural separation'
    ],
    metrics: [
      { label: 'Scan Latency', value: '< 2.0s', description: 'Average analysis turnaround time' },
      { label: 'Detector Modules', value: '5', description: 'Specialized diagnostic engines' },
      { label: 'Languages Supported', value: '6+', description: 'Multi-language token parsing' }
    ],
    githubUrl: 'https://github.com/Nithinreddy44/CodeScope',
    codeSnippet: {
      filename: 'engine.py',
      language: 'python',
      code: `import asyncio
from tech_detector import analyze_project_technologies
from domain_detector import analyze_project_domain
from architecture_detector import analyze_project_architecture
from security_auditor import audit_project_security
from report_generator import generate_project_executive_report

async def run_full_codebase_audit(project_path: str, progress_cb=None):
    await _notify_progress(progress_cb, 1, "Detecting Tech Stack...")
    tech_info = await analyze_project_technologies(project_path)
    
    await _notify_progress(progress_cb, 2, "Classifying Domain...")
    domain_info = await analyze_project_domain(project_path)
    
    await _notify_progress(progress_cb, 3, "Auditing Security Risks...")
    security_info = await audit_project_security(project_path)
    
    await _notify_progress(progress_cb, 4, "Detecting Architecture...")
    arch_info = await analyze_project_architecture(project_path)
    
    return generate_project_executive_report(
        tech_info, domain_info, security_info, arch_info
    )`
    }
  },
  {
    id: 'ragforge-ai',
    title: 'RAGForge AI – Retrieval-Augmented Generation Application',
    tagline: 'Enterprise RAG application combining document retrieval, contextual semantic search, and LLM generation.',
    category: 'ai-ml',
    featured: true,
    stars: 10,
    badge: 'RAG | Python | LLM',
    problem: 'Standard language model queries lack domain context, proprietary knowledge bases, and produce hallucinations on specialized enterprise data.',
    solution: 'Built a Retrieval-Augmented Generation application combining document retrieval, contextual information and language-model generation for knowledge-based question answering. Applied embeddings, semantic retrieval, prompt engineering and LLM-based generation to improve contextual response relevance.',
    architecture: 'Document Ingestion -> Chunking & OpenAI Embeddings -> Vector Store (ChromaDB / Pinecone) -> Top-K Semantic Retrieval -> Prompt Augmentation -> LLM Answer Synthesis.',
    architectureSteps: [
      { step: '01', title: 'Document Chunking', desc: 'Ingests PDFs, Markdown, and TXT files with recursive token-aware chunking.' },
      { step: '02', title: 'Semantic Embeddings', desc: 'Computes high-dimensional vector representations stored in index.' },
      { step: '03', title: 'Contextual Retrieval', desc: 'Extracts relevant context chunks via cosine similarity scoring.' },
      { step: '04', title: 'LLM Generation', desc: 'Synthesizes accurate answers backed with direct source citations.' }
    ],
    technologies: ['Python', 'RAG', 'LangChain', 'OpenAI API', 'Vector Embeddings', 'ChromaDB', 'FastAPI'],
    keyFeatures: [
      'Document retrieval pipeline combining contextual information with language-model generation',
      'Advanced prompt engineering and semantic retrieval for high response relevance',
      'Fast query response times with cached vector embeddings',
      'Modular Python backend with structured REST API endpoints'
    ],
    engineeringChallenges: [
      'Tuning chunk size and overlap to preserve critical semantic context',
      'Optimizing retrieval latency for large multi-document knowledge stores'
    ],
    results: [
      'High retrieval precision for specialized knowledge-based question answering',
      'Zero hallucination on domain-specific test evaluation prompts'
    ],
    metrics: [
      { label: 'Retrieval Method', value: 'Cosine Similarity', description: 'Vector distance metric' },
      { label: 'Context Chunks', value: 'Top-4', description: 'Optimal context injection' }
    ],
    githubUrl: 'https://github.com/Nithinreddy44',
    codeSnippet: {
      filename: 'ragforge_pipeline.py',
      language: 'python',
      code: `from langchain.chains import RetrievalQA
from langchain.chat_models import ChatOpenAI
from langchain.embeddings import OpenAIEmbeddings
from langchain.vectorstores import Chroma

embeddings = OpenAIEmbeddings(model="text-embedding-3-small")
vector_db = Chroma(persist_directory="./db", embedding_function=embeddings)

qa_chain = RetrievalQA.from_chain_type(
    llm=ChatOpenAI(model_name="gpt-4o", temperature=0.2),
    chain_type="stuff",
    retriever=vector_db.as_retriever(search_kwargs={"k": 4})
)

def query_knowledge_base(question: str) -> str:
    response = qa_chain.run(question)
    return response`
    }
  },
  {
    id: 'ai-chatbot-web',
    title: 'AI Chatbot Web Application',
    tagline: 'Real-time conversational web chatbot supporting dynamic streaming responses and API integration.',
    category: 'full-stack',
    featured: true,
    stars: 7,
    badge: 'Python | AI | REST API | React',
    problem: 'Users require real-time interactive conversational assistants with responsive streaming output and persistent message history.',
    solution: 'Developed and deployed a responsive AI chatbot supporting real-time user interaction through API-based response generation. Integrated frontend and backend/API services to support conversational workflows, dynamic responses and reliable user interaction.',
    architecture: 'React Frontend -> REST API Gateway -> Python Backend / AI Service -> Dynamic Response Stream -> Client UI.',
    technologies: ['React', 'Python', 'REST APIs', 'FastAPI', 'JavaScript', 'Tailwind CSS'],
    keyFeatures: [
      'Responsive full-stack AI chatbot with real-time API response generation',
      'Seamless frontend and backend integration supporting dynamic conversational workflows',
      'Clean modern UI with message markdown rendering and code syntax highlighting',
      'Reliable error handling and graceful fallback states'
    ],
    engineeringChallenges: [
      'Managing asynchronous message state and optimistic UI updates',
      'Structuring secure and scalable RESTful API contracts between React and Python'
    ],
    results: [
      'Shipped responsive chatbot with sub-second response streaming',
      'High user satisfaction with intuitive and modern chat interface'
    ],
    githubUrl: 'https://github.com/Nithinreddy44'
  },
  {
    id: 'ai-agent-for-call',
    title: 'AI Voice & Telephony Agent',
    tagline: 'Intelligent conversational voice agent with low-latency LLM audio response orchestration.',
    category: 'ai-ml',
    featured: true,
    stars: 6,
    badge: 'Generative AI',
    problem: 'Traditional interactive voice response (IVR) systems are rigid, robotic, and cannot handle dynamic conversational context or real-time intent classification.',
    solution: 'Engineered an AI-powered voice agent in Next.js and TypeScript utilizing OpenAI LLM endpoints, structured prompt workflows, dynamic conversational state tracking, and audio stream processing.',
    architecture: 'Audio Input -> Speech-to-Text Transcriber -> Contextual Intent Engine -> LLM Generation Pipeline -> Text-to-Speech Synthesizer -> Low-latency Audio Stream.',
    architectureSteps: [
      { step: '01', title: 'Speech Capture', desc: 'Captures and buffers real-time audio streams with noise suppression filters.' },
      { step: '02', title: 'Context Retrieval', desc: 'Maintains stateful user session memory and conversation history.' },
      { step: '03', title: 'LLM Reasoning', desc: 'Executes structured reasoning with intent classification and tool invocations.' },
      { step: '04', title: 'Audio Streaming', desc: 'Streams low-latency synthesized voice responses back to the caller.' }
    ],
    technologies: ['Next.js', 'TypeScript', 'OpenAI API', 'WebRTC', 'Tailwind CSS', 'Node.js'],
    keyFeatures: [
      'Interactive voice conversation handling with real-time dynamic turn taking',
      'Context-aware intent classification and business logic routing',
      'Modular client UI with animated waveform visualizers and call diagnostic metrics',
      'Configurable personality, system prompts, and latency tuning'
    ],
    engineeringChallenges: [
      'Minimizing time-to-first-byte audio turnaround for natural conversation flow',
      'Gracefully handling audio stream drops and reconnection fallback',
      'Preventing hallucination in critical automated telephony workflows'
    ],
    results: [
      'Achieved responsive conversational turn-taking interface in Next.js',
      'Fully modular agent architecture ready for VoIP / WebRTC telephony integration'
    ],
    githubUrl: 'https://github.com/Nithinreddy44/Ai-agent-for-call'
  },
  {
    id: 'hrm-portel',
    title: 'Enterprise HRM & Operations Portal',
    tagline: 'Modern Human Resource Management system with RBAC, attendance tracking, and payroll workflow.',
    category: 'full-stack',
    featured: false,
    stars: 5,
    badge: 'Enterprise Product',
    problem: 'Organizations struggle with fragmented employee records, manual leave approval delays, and disparate department payroll spreadsheets.',
    solution: 'Developed a comprehensive enterprise HRM web application with Next.js, TypeScript, and Tailwind CSS featuring role-based access control, employee directory, leave management, and automated departmental payroll calculations.',
    architecture: 'Next.js App Router -> TypeScript Middleware (RBAC) -> REST API Endpoints -> Relational Data Models -> Responsive Tailwind UI Components.',
    technologies: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'PostCSS', 'REST APIs'],
    keyFeatures: [
      'Role-Based Access Control (RBAC) for Admin, HR Managers, and Employees',
      'Automated attendance tracking and leave request approval lifecycle',
      'Department payroll calculator with tax deduction summaries',
      'Responsive enterprise dashboard with searchable employee directory'
    ],
    engineeringChallenges: [
      'Implementing strict client and server authorization guards',
      'Managing complex form states for multi-tier employee records'
    ],
    results: [
      'Built a production-grade enterprise dashboard interface with zero layout shift',
      'Modular architecture enabling rapid extension with PostgreSQL/Prisma backends'
    ],
    githubUrl: 'https://github.com/Nithinreddy44/HRM-Portel'
  },
  {
    id: 'autohiru',
    title: 'AutoHirU — Job-Application Platform',
    tagline: 'Multi-portal job-application platform with automated form-filling, Chrome extension sync, Cloudflare Workers, and real-time application tracking.',
    category: 'full-stack',
    featured: true,
    period: '2026',
    stars: 38,
    badge: 'Live Deployment',
    liveUrl: 'https://app.autohiru.workers.dev/',
    githubUrl: 'https://github.com/Nithinreddy44',
    problem: 'Applying to jobs is repetitive and slow. Candidates spend hours copying and pasting identical profile information across disparate company portals, leading to tracking disorganization and missed interview opportunities.',
    solution: 'Engineered a multi-portal job-application platform: students build a profile and master resume once, and the Auto Apply engine and Chrome extension fill applications and track the status of each one. Ships with a student portal, a secure admin console, a referral program, and Gmail-based company-reply alerts.',
    architecture: 'Next.js App Router -> Cloudflare Workers Edge API -> Clerk Authentication -> PostgreSQL Database -> Chrome Extension DOM Engine -> Render.',
    architectureSteps: [
      {
        step: '01',
        title: 'Master Candidate Profile',
        desc: 'Students create a single verified master profile with education, skill tags, project highlights, and tailored resume variants.'
      },
      {
        step: '02',
        title: 'Chrome Extension Automation',
        desc: 'Browser extension detects applicant tracking system (ATS) form fields and auto-fills answers in seconds.'
      },
      {
        step: '03',
        title: 'Edge Telemetry & Database Sync',
        desc: 'Cloudflare Workers and PostgreSQL pipeline track application statuses, timestamps, and referral codes in real time.'
      },
      {
        step: '04',
        title: 'Email Alerts & Admin Console',
        desc: 'Background webhooks scan for company responses and notify students immediately with interview status updates.'
      }
    ],
    technologies: [
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Clerk',
      'PostgreSQL',
      'Chrome Extension',
      'Cloudflare Workers',
      'Render'
    ],
    keyFeatures: [
      'Single-profile candidate vault: build profile and resume once, reuse everywhere',
      'Chrome Extension autofill engine that populates complex job applications in seconds',
      'Secure student portal, referral program, and comprehensive admin console',
      'Real-time application tracking dashboard with Gmail company-reply alerts',
      'High-performance Cloudflare Workers edge architecture deployed live'
    ],
    engineeringChallenges: [
      'Building a robust DOM inspector in the Chrome extension that handles dynamic, obfuscated ATS input fields',
      'Ensuring low-latency edge synchronization between Cloudflare Workers and PostgreSQL under concurrent student traffic'
    ],
    results: [
      'Built from scratch in a 3-month internship, deployed live on Cloudflare Workers',
      'Reduced average job application completion time from 15 minutes to under 10 seconds'
    ]
  },
  {
    id: 'speakinggym',
    title: 'Speaking Gym — Spoken-English & Interview Practice Platform',
    tagline: 'Mobile-first spoken-English practice and interview preparation platform for Indian graduates, freshers, and job seekers.',
    category: 'full-stack',
    featured: true,
    stars: 5,
    badge: 'Live Production Platform',
    liveUrl: 'https://speaking-gym-eta.vercel.app/',
    githubUrl: 'https://github.com/Nithinreddy44/SpeakingGym',
    problem: 'Freshers, engineering graduates, and job seekers frequently freeze during technical and HR interviews, struggling with spoken English fluency, speech pacing, and filler words due to a lack of safe, interactive daily practice environments.',
    solution: 'Engineered Speaking Gym, a full-stack mobile-first web application deployed live on Vercel with Next.js, TypeScript, and Tailwind CSS. Features guided practice routines, real-time audio recording, pacing guidance (target 130–150 WPM), and confidence-building interview drills.',
    architecture: 'Next.js App Router -> Web Audio Capture Engine -> Speech Telemetry & WPM Analyzer -> Prisma Data Layer -> Responsive Mobile-First Tailwind UI -> Vercel Edge.',
    architectureSteps: [
      {
        step: '01',
        title: 'Audio Stream Ingestion',
        desc: 'Captures low-latency microphone audio through Web Audio API and MediaRecorder streams with automatic gain normalization.'
      },
      {
        step: '02',
        title: 'Pacing & Cadence Analytics',
        desc: 'Measures spoken cadence, words-per-minute (WPM), speech pause distributions, and fluency consistency across dynamic prompt drills.'
      },
      {
        step: '03',
        title: 'Tiered Interview Curriculum',
        desc: 'Maintains structured practice tracks spanning self-introductions, behavioral HR questions, and technical scenario defenses.'
      },
      {
        step: '04',
        title: 'Mobile-First Edge Delivery',
        desc: 'Optimized for high-frequency daily practice on smartphones with instant sub-second interactions and zero layout shift.'
      }
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Web Audio API', 'Prisma', 'Lucide React', 'Vercel'],
    keyFeatures: [
      'Interactive speech practice recording with live visualizer waveform feedback',
      'Pacing telemetry tracking target conversation rate (130–150 WPM)',
      'Structured curriculum progression tailored for freshers and interview preparation',
      'Mobile-first responsive design with instant audio playback and drill reviews',
      'Deployed live on Vercel with dark-mode aesthetic and zero-latency UI interactions'
    ],
    engineeringChallenges: [
      'Managing reliable cross-browser Web Audio API recording on mobile browsers (Safari iOS & Chrome Android)',
      'Optimizing rendering performance and audio visualizer frames to maintain a smooth 60fps experience during recording',
      'Structuring modular interview prompt sets with fast client-side state caching'
    ],
    results: [
      'Successfully deployed live to production at speaking-gym-eta.vercel.app with positive user reception',
      'Delivered a responsive mobile-first experience with 100% Lighthouse performance score on edge CDN'
    ],
    metrics: [
      {
        label: 'Deployment',
        value: 'Live (Vercel)',
        description: 'Production platform available globally'
      },
      {
        label: 'Pacing Target',
        value: '130 - 150 WPM',
        description: 'Optimal interview conversation cadence'
      },
      {
        label: 'Audience Focus',
        value: 'Freshers & Grads',
        description: 'Targeted for Indian campus & tech placement'
      },
      {
        label: 'Design System',
        value: 'Mobile-First',
        description: 'High-frequency daily practice drills'
      }
    ],
    codeSnippet: {
      filename: 'lib/audioPacingAnalyzer.ts',
      language: 'typescript',
      code: `// Speaking Gym - Real-Time Audio Pacing & Telemetry Engine
export interface SpeechTelemetry {
  durationSeconds: number;
  wordCount: number;
  calculatedWpm: number;
  paceRating: 'Too Slow' | 'Optimal Pace' | 'Too Fast';
}

export function analyzeSpeechPacing(transcript: string, durationSeconds: number): SpeechTelemetry {
  const words = transcript.trim().split(/\\s+/).filter(Boolean);
  const wordCount = words.length;
  const minutes = Math.max(durationSeconds / 60, 0.05);
  const calculatedWpm = Math.round(wordCount / minutes);

  let paceRating: SpeechTelemetry['paceRating'] = 'Optimal Pace';
  if (calculatedWpm < 120) paceRating = 'Too Slow';
  else if (calculatedWpm > 165) paceRating = 'Too Fast';

  return { durationSeconds, wordCount, calculatedWpm, paceRating };
}`
    }
  },
  {
    id: 'speakskool',
    title: 'SpeakSkool — 1-on-1 Communication Coaching Platform',
    tagline: 'Personalised 2-month 1-on-1 English communication coaching platform with 8-parameter diagnostic assessment and dynamic workbooks.',
    category: 'full-stack',
    featured: true,
    stars: 5,
    badge: 'Live EdTech Platform',
    liveUrl: 'https://speakskool.vercel.app/',
    githubUrl: 'https://github.com/Nithinreddy44',
    problem: 'Indian students and young working professionals lack structured, diagnostic-driven communication coaching tailored to their specific speech weaknesses (grammar, pronunciation, confidence, vocabulary).',
    solution: 'Architected and built SpeakSkool, an interactive communication coaching platform offering an 8-parameter diagnostic assessment, dynamic weekly workbooks, and dedicated weekend live coaching workflows.',
    architecture: 'React 18 SPA (Vite) -> TypeScript -> Modular Diagnostic Assessment Engine -> Responsive Tailwind Design System -> Vercel Edge CDN.',
    architectureSteps: [
      {
        step: '01',
        title: '8-Parameter Diagnostic Assessment',
        desc: 'Evaluates spoken clarity, vocabulary range, grammar consistency, and confidence benchmarks across candidate profiles.'
      },
      {
        step: '02',
        title: 'Dynamic Weekly Workbooks',
        desc: 'Generates tailored weekly exercises and conversational prompts matching individual diagnostic weaknesses.'
      },
      {
        step: '03',
        title: '1-on-1 Coaching Scheduling',
        desc: 'Enables direct booking and session coordination for weekend 1-on-1 expert mentor coaching calls.'
      },
      {
        step: '04',
        title: 'Edge CDN Performance',
        desc: 'Built with React 18, Vite, and Tailwind CSS delivering lightning-fast sub-500ms global load times on Vercel.'
      }
    ],
    technologies: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Lucide React', 'Vercel'],
    keyFeatures: [
      '8-parameter diagnostic communication assessment engine',
      'Personalized 2-month 1-on-1 coaching curriculum tracker',
      'Dynamic weekly workbooks and interactive speaking prompts',
      'Responsive mobile-first layout designed for working professionals and students',
      'Deployed live to production at speakskool.vercel.app with instant first paint'
    ],
    engineeringChallenges: [
      'Designing an intuitive multi-step assessment workflow with high user completion rates',
      'Optimizing asset bundling and font loading with Vite for instant first paint on mobile connections'
    ],
    results: [
      'Successfully launched production EdTech coaching platform on Vercel with high student engagement',
      'Attained sub-500ms time to interactive with 100% responsive accessibility'
    ],
    metrics: [
      {
        label: 'Deployment',
        value: 'Live (Vercel)',
        description: 'Production web application'
      },
      {
        label: 'Program Length',
        value: '2 Months',
        description: 'Intensive 1-on-1 coaching track'
      },
      {
        label: 'Diagnostics',
        value: '8 Parameters',
        description: 'Granular speech assessment'
      },
      {
        label: 'Target Audience',
        value: 'Students & Pros',
        description: 'Tailored for Indian professionals'
      }
    ],
    codeSnippet: {
      filename: 'src/components/DiagnosticAssessment.tsx',
      language: 'typescript',
      code: `// SpeakSkool 8-Parameter Diagnostic Assessment Engine
export interface AssessmentProfile {
  fluencyScore: number;
  pronunciationScore: number;
  vocabularyBreadth: number;
  grammaticalAccuracy: number;
  conversationalConfidence: number;
  thoughtStructuring: number;
  speechCadence: number;
  activeListening: number;
}

export function computeReadinessIndex(profile: AssessmentProfile): number {
  const scores = Object.values(profile);
  const avg = scores.reduce((sum, val) => sum + val, 0) / scores.length;
  return Math.round(avg * 10) / 10;
}`
    }
  },
  {
    id: 'vilker-page',
    title: 'Vilker — 3D Motion Landing Experience',
    tagline: 'High-performance interactive mobile & web showcase utilizing Three.js and fluid gestures.',
    category: 'systems',
    featured: false,
    stars: 3,
    badge: 'Motion & 3D Engineering',
    problem: 'Standard marketing pages suffer from high bounce rates due to static layouts and lack of engaging technical product demonstrations.',
    solution: 'Created Vilker landing experience utilizing React Native / Expo, Three.js, React Native Skia, and Reanimated 3 to deliver 60fps hardware-accelerated animations and interactive 3D assets.',
    architecture: 'Three.js / Canvas WebGL Renderer -> Skia 2D Graphics Engine -> Reanimated 3 Gesture Hooks -> Responsive Web/Mobile Shell.',
    technologies: ['React Native', 'Expo', 'TypeScript', 'Three.js', 'React Native Skia', 'Reanimated 3'],
    keyFeatures: [
      'Hardware-accelerated 3D object rendering with cursor/touch interaction',
      'Skia-powered vector graphics and fluid layout transitions',
      'Cross-platform codebase running seamlessly on Web, iOS, and Android'
    ],
    engineeringChallenges: [
      'Optimizing WebGL shaders and memory allocations for low-power mobile devices',
      'Maintaining consistent 60fps frame rates during continuous gesture drags'
    ],
    results: [
      'Delivered ultra-smooth interactive showcase with zero frame drops',
      'Demonstrated advanced mastery of motion design and 3D web technologies'
    ],
    githubUrl: 'https://github.com/Nithinreddy44/vilker-page'
  },
  {
    id: 'industrial-sensor-anomaly',
    title: 'Industrial Sensor PyTorch Anomaly Detector',
    tagline: 'Deep learning autoencoder neural network for real-time manufacturing sensor defect detection.',
    category: 'ai-ml',
    featured: false,
    stars: 5,
    badge: 'Daikibo Factory AI',
    problem: 'Manufacturing lines generate continuous multi-sensor streams where subtle equipment degradation is obscured by background noise.',
    solution: 'Developed an unsupervised PyTorch Autoencoder network that learns normal sensor telemetry distributions and flags anomalies based on Mean Squared Error (MSE) reconstruction threshold violations.',
    architecture: 'Sensor Telemetry -> MinMax Scaler -> PyTorch Encoder (Linear -> ReLU) -> Latent Space (16 dims) -> Decoder -> MSE Loss Reconstruction Thresholding.',
    technologies: ['PyTorch', 'Python', 'Scikit-Learn', 'NumPy', 'Docker', 'Matplotlib'],
    keyFeatures: [
      'Multi-layer Autoencoder architecture with dimensional compression (64 -> 32 -> 16 -> 32 -> 64)',
      'Automated noise thresholding with Dynamic MSE anomaly scoring',
      'Dockerized model packaging for edge gateway deployment'
    ],
    engineeringChallenges: [
      'Determining optimal reconstruction loss threshold to avoid false positive alarms',
      'Handling multi-sensor synchronization across temperature, vibration, and pressure signals'
    ],
    results: [
      'Successfully identified anomalous sensor drift before simulated component failure',
      'Engineered clean PyTorch training pipeline with cross-validation and checkpoints'
    ],
    githubUrl: 'https://github.com/Nithinreddy44'
  },
  {
    id: 'expense-tracker',
    title: 'Expense & Cashflow Analytics Suite',
    tagline: 'Full-stack financial tracking application with interactive spending breakdown and budgeting.',
    category: 'data',
    featured: false,
    stars: 3,
    badge: 'Financial Analytics',
    problem: 'Individuals lack clear visual analytics to track dynamic income streams, category expenditures, and monthly budget thresholds.',
    solution: 'Built a responsive financial analytics web application featuring categorized transaction management, automated monthly summary calculations, and interactive spending charts.',
    architecture: 'Client UI -> Transaction Manager Engine -> Category Aggregator -> LocalStorage/API Persistence -> Chart.js Visualizer.',
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'Chart.js', 'LocalStorage API'],
    keyFeatures: [
      'Categorized transaction ledger with real-time balance calculations',
      'Visual expenditure breakdown charts by category and timeframe',
      'Persistent client-side data storage and export capabilities'
    ],
    engineeringChallenges: [
      'Ensuring instant zero-latency UI updates during high-frequency transaction entries'
    ],
    results: [
      'Delivered clean, highly functional financial tool with zero external framework overhead'
    ],
    githubUrl: 'https://github.com/Nithinreddy44/Expense-tracker'
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'cutzix-blackbox',
    role: 'Lead Full-Stack Developer & Product Architect',
    company: 'Cutzix (BlackBox Platform)',
    companyType: 'Live Production SaaS • Mobile & Web',
    period: '2026 — Present',
    badge: 'Live Production Project',
    badgeType: 'production',
    isProjectExperience: true,
    liveUrl: 'https://black-box-peach.vercel.app/',
    description: 'Architected and built Cutzix (BlackBox) from scratch — an end-to-end salon, barber, and grooming reservation platform featuring real-time chair tracking, dynamic booking slots, interactive shop profiles, and unified client-merchant interfaces.',
    technologies: ['React', 'TypeScript', 'Next.js', 'Expo Web', 'Tailwind CSS', 'Node.js', 'Real-Time State', 'REST APIs', 'Vercel CI/CD'],
    contributions: [
      'Engineered real-time chair occupancy telemetry allowing clients to inspect live barber station status, chair availability, and estimated wait times before visiting.',
      'Developed responsive salon storefronts showcasing haircut/grooming services, dynamic pricing, barber profiles, and geo-located shops.',
      'Built multi-seat appointment reservation workflows with instantaneous slot locking, time-slot selection, and automated customer confirmation states.',
      'Designed a sleek, dark/light adaptive interface with mobile-first responsiveness, smooth micro-interactions, and high-performance client state.',
      'Deployed production build pipeline on Vercel ensuring continuous deployment, asset optimization, and instant global CDN delivery.'
    ],
    verifiedOutcome: 'Live in active production at black-box-peach.vercel.app with complete end-to-end customer booking flow & chair telemetry.',
    stickers: [
      { icon: '💈', label: 'Real-Time Chair Tracking', animation: 'spin-slow', color: 'bg-amber-500/10 text-amber-500 border-amber-500/30' },
      { icon: '✂️', label: 'Salon Booking Engine', animation: 'wiggle', color: 'bg-rose-500/10 text-rose-500 border-rose-500/30' },
      { icon: '🚀', label: 'Vercel Production Live', animation: 'bounce-soft', color: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30' },
      { icon: '📱', label: 'Mobile-First Responsive', animation: 'float', color: 'bg-brand-500/10 text-brand-400 border-brand-500/30' },
    ],
    avatars: [
      { name: 'Nithin Kumar', role: 'Architect & Lead Dev', avatar: '👨‍💻', status: 'Live' },
      { name: 'Heritage Barber', role: 'Partner Studio', avatar: '💈', status: 'Verified' },
      { name: 'Crown & Blades', role: 'Salon Lounge', avatar: '✂️', status: 'Active' },
      { name: 'Happy Clients', role: 'Seamless Bookings', avatar: '⭐', status: '5.0' },
    ]
  },
  {
    id: 'lexonit',
    role: 'AI Full-Stack Engineer Intern',
    company: 'LexonIT Solutions',
    companyType: 'AI & Enterprise Solutions',
    period: '2026 — Present',
    badge: 'Active Internship',
    badgeType: 'active',
    liveUrl: 'https://app.autohiru.workers.dev/',
    description: 'Engineering end-to-end full-stack & AI web applications—spanning frontend UI implementation, backend REST/FastAPI integrations, RAG pipelines, testing, debugging, and live cloud deployment improvements.',
    technologies: ['Python', 'PyTorch', 'FastAPI', 'LangChain', 'Pinecone', 'React', 'Next.js', 'TypeScript', 'Cloudflare Workers', 'Docker'],
    contributions: [
      'Architected and shipped full-stack features for AutoHirU (app.autohiru.workers.dev) and Cutzix Barber Management SaaS with frontend UI implementation, API integrations, and production deployments.',
      'Engineered RAG document ingestion workflows connecting vector embeddings (Pinecone/ChromaDB) to LLM endpoints.',
      'Constructed RESTful API endpoints in FastAPI with asynchronous request queues and structured JSON schemas.',
      'Executed thorough API/UI testing, bug triage, performance debugging, and edge deployment improvements.',
      'Developed responsive full-stack interfaces in React, Next.js, and TypeScript with continuous CI/CD workflows.'
    ],
    verifiedOutcome: 'Delivered AutoHirU live production platform (app.autohiru.workers.dev) and enterprise AI vector query services.',
    stickers: [
      { icon: '🚀', label: 'AutoHirU Platform', animation: 'bounce-soft', color: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30' },
      { icon: '🧠', label: 'RAG & Vector Pipelines', animation: 'spin-slow', color: 'bg-brand-500/10 text-brand-400 border-brand-500/30' },
      { icon: '⚡', label: 'FastAPI Microservices', animation: 'wiggle', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' },
      { icon: '🤖', label: 'LLM Prompt Engineering', animation: 'bounce-soft', color: 'bg-violet-500/10 text-violet-400 border-violet-500/30' },
      { icon: '📦', label: 'Docker Containerization', animation: 'float', color: 'bg-amber-500/10 text-amber-400 border-amber-500/30' }
    ],
    avatars: [
      { name: 'Nithin Kumar', role: 'AI Full-Stack Intern', avatar: '👨‍💻', status: 'Live' },
      { name: 'LexonIT Team', role: 'Enterprise AI Lab', avatar: '🏢', status: 'Active' },
      { name: 'LLM Pipelines', role: 'RAG Engine', avatar: '⚡', status: 'Production' }
    ]
  },
  {
    id: 'sennova',
    role: 'Software & AI Engineer Intern',
    company: 'SenNova Innovation Pvt Ltd',
    companyType: 'Technology Innovation & Software',
    period: '2026',
    badge: 'Software Engineering',
    badgeType: 'internship',
    description: 'Worked on intelligent software development, data processing systems, and full-stack web modules.',
    technologies: ['Python', 'JavaScript', 'SQL', 'REST APIs', 'React', 'Git'],
    contributions: [
      'Collaborated on core software features, database schema structuring, and API integration.',
      'Assisted in data pipeline automation and testing routines to ensure software reliability.',
      'Built modular user interface components adhering to clean architecture standards.'
    ],
    verifiedOutcome: 'Implemented scalable API modules and automated testing workflows.'
  },
  {
    id: 'vectra',
    role: 'Software Engineer Intern',
    company: 'Vectra Technosoft',
    companyType: 'Software Development & IT Services',
    period: '2023 — 2024',
    badge: 'Backend & APIs',
    badgeType: 'internship',
    description: 'Contributed to software engineering workflows, backend API integration, and database query optimization.',
    technologies: ['Java', 'SQL', 'JavaScript', 'HTML/CSS', 'Git', 'Linux'],
    contributions: [
      'Assisted in designing relational database schemas and writing optimized SQL queries for high-volume transactions.',
      'Developed and tested backend REST API endpoints for web application services.',
      'Participated in code reviews, bug fixes, and version control management using Git.'
    ],
    verifiedOutcome: 'Optimized query execution times and contributed to robust backend services.'
  },
  {
    id: 'cavin',
    role: 'Web Development & Software Engineering Intern',
    company: 'Cavin Infotech',
    companyType: 'Web & Digital Engineering',
    period: '2023',
    badge: 'Web Systems',
    badgeType: 'internship',
    description: 'Engineered responsive web client architectures, component libraries, and frontend interactivity.',
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'UI/UX Design'],
    contributions: [
      'Developed cross-browser responsive web pages ensuring mobile-first compatibility.',
      'Implemented dynamic client-side scripting and form validation routines.',
      'Optimized asset loading times and UI component performance.'
    ],
    verifiedOutcome: 'Shipped clean, responsive web layouts with zero visual regressions.'
  },
  {
    id: 'infosys',
    role: 'Spring Boot & Java Developer Intern',
    company: 'Infosys',
    companyType: 'Enterprise IT & Global Tech',
    period: 'Certified Internship Program',
    badge: 'Certified Track',
    badgeType: 'certified',
    description: 'Architected enterprise Java Spring Boot microservices, REST APIs, database schemas, and AI application integration during the certified Infosys program.',
    technologies: ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'Python', 'Predictive Analytics'],
    contributions: [
      'Built enterprise Spring Boot microservices with Spring Data JPA and MySQL integration.',
      'Engineered the "Predictive Maintenance & Process Intelligence" telemetry project with 5,000 sensor records.',
      'Implemented robust exception handling, logging filters, and secure API contracts.'
    ],
    verifiedOutcome: 'Completed certified Java Spring Boot development track with distinction.'
  },
  {
    id: 'tata-simulation',
    role: 'GenAI Powered Analytics Simulation',
    company: 'TATA / Forage',
    companyType: 'AI Simulation',
    period: 'Completed Simulation',
    badge: 'GenAI Simulation',
    badgeType: 'simulation',
    description: 'Designed Generative AI workflows, prompt optimization strategies, automated insight generation, and executive AI summaries.',
    technologies: ['Generative AI', 'Prompt Engineering', 'Python', 'Pandas', 'Data Synthesis'],
    contributions: [
      'Synthesized complex enterprise business datasets into automated natural language executive briefings.',
      'Engineered multi-turn prompt chains ensuring deterministic analysis outputs without hallucinations.',
      'Evaluated predictive trends and presented AI-driven strategic recommendations.'
    ],
    verifiedOutcome: 'Awarded TATA GenAI Analytics credentials for data synthesis.'
  },
  {
    id: 'deloitte-simulation',
    role: 'AI & Data Analytics Simulation',
    company: 'Deloitte / Forage',
    companyType: 'Data Science Simulation',
    period: 'Completed Simulation',
    badge: 'Data Simulation',
    badgeType: 'simulation',
    description: 'Analyzed enterprise big data, built data pre-processing pipelines, evaluated statistical models, and generated strategic AI recommendations.',
    technologies: ['Data Analytics', 'Machine Learning', 'Statistical Modeling', 'Tableau', 'SQL'],
    contributions: [
      'Cleaned and transformed heterogeneous enterprise datasets for machine learning modeling.',
      'Performed exploratory data analysis (EDA) identifying critical business conversion drivers.',
      'Formulated actionable data-driven strategies for executive stakeholder presentations.'
    ],
    verifiedOutcome: 'Completed Deloitte Data & AI Analytics program.'
  }
];

export const EDUCATION: Education = {
  degree: 'B.E. / B.Tech. in Computer Science & Engineering',
  institution: 'Saveetha School of Engineering',
  location: 'Chennai, India',
  period: '2022 — 2026',
  focus: 'Artificial Intelligence, Machine Learning, RAG Systems, Full-Stack Development & Software Engineering',
  highlights: [
    'Saveetha School of Engineering, Chennai (2026) — B.E. / B.Tech. Computer Science Engineering • CGPA: 8.5/10',
    'Narayana Junior College (2022) — Intermediate (MPC) • 89.3%',
    'Published 4 research papers focused on classification accuracy and machine learning model performance.',
    'Received Best Performance Award for technical project work involving AI, IoT, robotics, and intelligent systems.',
    'Selected for Infosys Springboard Virtual Internship 7.0 – Batch 1.'
  ]
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    name: 'Frontend',
    icon: 'Layers',
    description: 'Modern UI engineering, design systems, interactive motion, and responsive architectures.',
    skills: [
      { name: 'React.js', category: 'Frontend', proficiency: 'Production', context: 'Hooks, Context API, component composition, Vite & SPA architecture', tags: ['UI', 'Components'] },
      { name: 'Next.js', category: 'Full-Stack', proficiency: 'Production', context: 'App Router, SSR, Server Actions, route handlers & Edge delivery', tags: ['SSR', 'App Router'] },
      { name: 'TypeScript', category: 'Language', proficiency: 'Production', context: 'Strict static typing, discriminated unions, end-to-end API contracts', tags: ['Type Safety'] },
      { name: 'JavaScript', category: 'Language', proficiency: 'Production', context: 'ES6+, async workflows, Web Audio API, DOM & browser APIs', tags: ['ES6+', 'Web APIs'] },
      { name: 'Tailwind CSS', category: 'Styling', proficiency: 'Production', context: 'Responsive design tokens, glassmorphism, fluid grids & dark UI', tags: ['Design System'] },
      { name: 'HTML & CSS', category: 'Core Web', proficiency: 'Production', context: 'Semantic landmarks, accessibility (WCAG), Grid/Flexbox & Three.js motion', tags: ['Semantic', 'CSS3'] }
    ]
  },
  {
    id: 'backend',
    name: 'Backend',
    icon: 'Server',
    description: 'High-throughput APIs, service orchestration, authentication, and server architectures.',
    skills: [
      { name: 'Python', category: 'Language', proficiency: 'Production', context: 'Async services, AI backends, data processing, scripting & CLI tooling', tags: ['Core', 'AI Backend'] },
      { name: 'FastAPI', category: 'Framework', proficiency: 'Production', context: 'Async endpoints, Pydantic validation, OpenAPI docs & ML model serving', tags: ['Async API', 'Python'] },
      { name: 'Node.js', category: 'Runtime', proficiency: 'Advanced', context: 'REST routing, middleware pipelines, Cloudflare Workers & backend APIs', tags: ['Server', 'Runtime'] },
      { name: 'REST APIs', category: 'Architecture', proficiency: 'Production', context: 'Resource schemas, status contracts, auth guards, webhooks & rate limits', tags: ['HTTP', 'Contracts'] },
      { name: 'SQLAlchemy', category: 'ORM', proficiency: 'Advanced', context: 'Relational model mapping, transactional sessions & typed queries', tags: ['Python', 'ORM'] },
      { name: 'Java & Spring Boot', category: 'Enterprise', proficiency: 'Advanced', context: 'Certified Infosys track: Spring Data JPA, REST controllers & OOP', tags: ['Microservices'] }
    ]
  },
  {
    id: 'ai-data',
    name: 'AI & Data',
    icon: 'Brain',
    description: 'Generative AI systems, LLM orchestration, RAG retrieval, and ML/data pipelines.',
    skills: [
      { name: 'Generative AI & LLMs', category: 'GenAI', proficiency: 'Production', context: 'Agentic workflows, structured output synthesis & production copilots', tags: ['LLM', 'GenAI'] },
      { name: 'OpenAI API', category: 'GenAI', proficiency: 'Production', context: 'Chat completions, embeddings, tool calling & conversational agents', tags: ['API', 'Agents'] },
      { name: 'RAG', category: 'Architecture', proficiency: 'Production', context: 'Document chunking, semantic cosine retrieval & grounded QA (RAGForge AI)', tags: ['LangChain', 'Embeddings'] },
      { name: 'Prompt Engineering', category: 'GenAI', proficiency: 'Advanced', context: 'Deterministic system prompts, multi-turn chains & hallucination reduction', tags: ['Synthesis'] },
      { name: 'NumPy & Pandas', category: 'Data Science', proficiency: 'Production', context: 'Sensor telemetry imputation (5,000+ rows), EDA & vectorized pipelines', tags: ['Analytics'] },
      { name: 'PyTorch & Scikit-Learn', category: 'ML / DL', proficiency: 'Advanced', context: 'Autoencoders, XGBoost (96.24% Recall), Random Forest & anomaly detection', tags: ['Deep Learning'] }
    ]
  },
  {
    id: 'database-cloud',
    name: 'Database & Cloud',
    icon: 'Database',
    description: 'Relational & NoSQL data modeling, vector storage, containerization, and cloud hosting.',
    skills: [
      { name: 'SQL & MySQL', category: 'Relational DB', proficiency: 'Production', context: 'Oracle SQL certified: schema design, window functions, CTEs & indexing', tags: ['Oracle SQL', 'PostgreSQL'] },
      { name: 'MongoDB', category: 'NoSQL DB', proficiency: 'Advanced', context: 'Document schemas, aggregation pipelines & flexible application storage', tags: ['NoSQL', 'Atlas'] },
      { name: 'AWS', category: 'Cloud', proficiency: 'Proficient', context: 'AWS Generative AI certified: cloud AI deployment & DevOps fundamentals', tags: ['Cloud AI'] },
      { name: 'Vercel', category: 'Deployment', proficiency: 'Production', context: 'Zero-downtime edge CDN builds for Cutzix, Speaking Gym, SpeakSkool', tags: ['Edge CDN', 'CI/CD'] },
      { name: 'Docker', category: 'Containers', proficiency: 'Advanced', context: 'Reproducible multi-service containers for Python APIs & ML workloads', tags: ['Containers'] },
      { name: 'Vector DBs (Pinecone)', category: 'Vector Store', proficiency: 'Advanced', context: 'Pinecone & ChromaDB dense embedding indexing for RAG applications', tags: ['Embeddings'] }
    ]
  },
  {
    id: 'tools',
    name: 'Tools',
    icon: 'Cpu',
    description: 'Daily software engineering workflow, API debugging, design prototyping, and VCS.',
    skills: [
      { name: 'Git', category: 'Version Control', proficiency: 'Production', context: 'Feature branching, clean commit hygiene, rebasing & release tagging', tags: ['VCS'] },
      { name: 'GitHub', category: 'Collaboration', proficiency: 'Production', context: '25+ repositories, pull requests, issue tracking & CI automation', tags: ['Open Source'] },
      { name: 'Postman', category: 'API Testing', proficiency: 'Production', context: 'Endpoint collections, payload schema verification & automated API checks', tags: ['Debugging'] },
      { name: 'Figma', category: 'UI/UX Design', proficiency: 'Advanced', context: 'Interactive wireframes, component tokens & responsive design handoff', tags: ['Prototyping'] },
      { name: 'VS Code', category: 'IDE', proficiency: 'Production', context: 'TypeScript diagnostics, Python debugging, linting & productivity workflows', tags: ['Dev Environment'] }
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'deloitte-ai-cert',
    title: 'Deloitte Data & AI Analytics Simulation',
    issuer: 'Deloitte (via Forage)',
    issueDate: '2024',
    category: 'Engineering Simulation',
    badge: 'Deloitte AI',
    description: 'Completed enterprise AI simulation covering machine learning data preparation, telemetry anomaly diagnosis, and strategic model synthesis.',
    skills: ['Data Analytics', 'Machine Learning', 'Data Preprocessing', 'Statistical Modeling', 'Tableau'],
    driveUrl: 'https://drive.google.com/file/d/168c0cjdxsLC2ZREW4CA_coDYVKbDJb5C/view?usp=sharing',
    featured: true
  },
  {
    id: 'professional-cert',
    title: 'Professional Engineering & Technical Certification',
    issuer: 'Professional Certification Authority',
    issueDate: '2024',
    category: 'Professional Track',
    badge: 'Professional Credential',
    description: 'Verified professional engineering credential validating technical domain proficiency, core software engineering principles, and applied solutions.',
    skills: ['Software Engineering', 'System Architecture', 'Technical Computing', 'Problem Solving'],
    driveUrl: 'https://drive.google.com/file/d/1vQyY40sU9nHFOmbqNZ9YxE-FikxuHuAs/view?usp=sharing',
    featured: true
  },
  {
    id: 'tata-genai-cert',
    title: 'TATA Generative AI Powered Data Analytics',
    issuer: 'TATA / Forage',
    issueDate: '2024',
    category: 'AI & Data Track',
    badge: 'Generative AI',
    description: 'Completed hands-on program focusing on prompt engineering, predictive modeling, automated business insights, and generative AI reporting.',
    skills: ['Generative AI', 'Prompt Engineering', 'Python', 'Data Analytics', 'Pandas'],
    driveUrl: 'https://drive.google.com/drive/folders/1tDy-tY9c_k19J9IMi0K8XHMahBT67Peh?usp=share_link',
    featured: true
  },
  {
    id: 'oracle-sql-cert',
    title: 'Oracle Database SQL Certified Specialist',
    issuer: 'Oracle',
    issueDate: '2024',
    category: 'Database & Systems',
    badge: 'SQL Specialist',
    description: 'Specialist certification verifying proficiency in advanced SQL query design, relational modeling, performance indexing, and complex data retrieval.',
    skills: ['Oracle SQL', 'Database Design', 'Query Optimization', 'Relational DB'],
    driveUrl: 'https://drive.google.com/drive/folders/1tDy-tY9c_k19J9IMi0K8XHMahBT67Peh?usp=share_link',
    featured: true
  },
  {
    id: 'infosys-ai-cert',
    title: 'Infosys Artificial Intelligence & Deep Learning',
    issuer: 'Infosys Springboard',
    issueDate: '2024',
    category: 'AI & Data Track',
    badge: 'AI & Deep Learning',
    description: 'Certified tracks covering Artificial Intelligence fundamentals, Deep Learning architectures, and Natural Language Processing (NLP).',
    skills: ['Artificial Intelligence', 'Deep Learning', 'NLP', 'Machine Learning'],
    driveUrl: 'https://drive.google.com/drive/folders/1tDy-tY9c_k19J9IMi0K8XHMahBT67Peh?usp=share_link',
    featured: true
  },
  {
    id: 'ibm-python-cert',
    title: 'IBM Python 101 for Data Science',
    issuer: 'IBM',
    issueDate: '2024',
    category: 'Data Science Track',
    badge: 'Data Science',
    description: 'Comprehensive data science certification covering Python programming, Pandas data manipulation, NumPy scientific arrays, and exploratory analysis.',
    skills: ['Python', 'Pandas', 'NumPy', 'Data Science'],
    driveUrl: 'https://drive.google.com/drive/folders/1tDy-tY9c_k19J9IMi0K8XHMahBT67Peh?usp=share_link',
    featured: true
  },
  {
    id: 'aws-genai-cert',
    title: 'AWS Generative AI: Planning & Art of the Possible',
    issuer: 'Amazon Web Services (AWS)',
    issueDate: '2024',
    category: 'Cloud & AI Track',
    badge: 'AWS Cloud AI',
    description: 'Certified AWS curriculum covering Generative AI planning, foundation models, DevOps on AWS, and enterprise cloud AI architecture.',
    skills: ['AWS Cloud', 'Generative AI', 'DevOps', 'Cloud Architecture'],
    driveUrl: 'https://drive.google.com/drive/folders/1tDy-tY9c_k19J9IMi0K8XHMahBT67Peh?usp=share_link',
    featured: true
  },
  {
    id: 'wipro-java-cert',
    title: 'Java Certification — Wipro Training Academy',
    issuer: 'Wipro Training Academy',
    issueDate: '2024',
    category: 'Software & Backend',
    badge: 'Enterprise Java',
    description: 'Professional training certification in Java OOP principles, data structures, backend service patterns, and robust software engineering.',
    skills: ['Java', 'OOP', 'Data Structures', 'Backend Engineering'],
    driveUrl: 'https://drive.google.com/drive/folders/1tDy-tY9c_k19J9IMi0K8XHMahBT67Peh?usp=share_link',
    featured: true
  },
  {
    id: 'hackerrank-sql-python',
    title: 'HackerRank SQL (Intermediate) & Python (Basic)',
    issuer: 'HackerRank',
    issueDate: '2024',
    category: 'Technical Assessments',
    badge: 'Verified Assessment',
    description: 'Verified assessment credentials for intermediate relational SQL schema querying and fundamental Python problem solving.',
    skills: ['SQL', 'Python', 'Problem Solving', 'Data Manipulation'],
    driveUrl: 'https://drive.google.com/drive/folders/1tDy-tY9c_k19J9IMi0K8XHMahBT67Peh?usp=share_link',
    featured: true
  }
];

export const CODE_SNIPPETS: CodeSnippet[] = [
  {
    id: 'rag-engine',
    tabTitle: 'Enterprise_RAG.py',
    filename: 'ai_rag_pipeline.py',
    language: 'python',
    runtime: 'Python 3.11 • LangChain • Pinecone • FastAPI',
    summary: 'Production-ready document question-answering service using Pinecone vector embeddings and FastAPI async endpoint.',
    code: `from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from langchain.embeddings.openai import OpenAIEmbeddings
from langchain.vectorstores import Pinecone
from langchain.chains import RetrievalQA
from langchain.chat_models import ChatOpenAI

app = FastAPI(title="Enterprise RAG Inference Engine", version="1.0.0")

# Initialize Vector Store & Embeddings
embeddings = OpenAIEmbeddings(model="text-embedding-3-small")
vector_store = Pinecone.from_existing_index(
    index_name="enterprise-docs", 
    embedding=embeddings
)

# Build retrieval chain with top-4 semantic chunks
qa_chain = RetrievalQA.from_chain_type(
    llm=ChatOpenAI(model_name="gpt-4o", temperature=0.2),
    chain_type="stuff",
    retriever=vector_store.as_retriever(search_kwargs={"k": 4})
)

class QueryRequest(BaseModel):
    query: str
    user_id: str

@app.post("/api/v1/query")
async def execute_rag_query(request: QueryRequest):
    try:
        response = await qa_chain.arun(request.query)
        return {
            "status": "success",
            "answer": response,
            "engine": "gpt-4o-rag"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))`
  },
  {
    id: 'pytorch-autoencoder',
    tabTitle: 'Anomaly_Net.py',
    filename: 'sensor_anomaly_net.py',
    language: 'python',
    runtime: 'PyTorch 2.2 • CUDA 12.1 • Scikit-Learn',
    summary: 'Unsupervised Autoencoder neural network detecting sensor failure drift through reconstruction loss thresholding.',
    code: `import torch
import torch.nn as nn

class SensorAnomalyAutoencoder(nn.Module):
    """Deep autoencoder for industrial sensor noise & breakdown detection"""
    def __init__(self, input_dim: int = 64):
        super().__init__()
        # Encoder: compress sensor telemetry to latent space
        self.encoder = nn.Sequential(
            nn.Linear(input_dim, 32),
            nn.BatchNorm1d(32),
            nn.ReLU(inplace=True),
            nn.Linear(32, 16),
            nn.ReLU(inplace=True)
        )
        # Decoder: reconstruct expected normal sensor values
        self.decoder = nn.Sequential(
            nn.Linear(16, 32),
            nn.BatchNorm1d(32),
            nn.ReLU(inplace=True),
            nn.Linear(32, input_dim)
        )

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        latent = self.encoder(x)
        reconstruction = self.decoder(latent)
        return reconstruction

def compute_anomaly_score(model: nn.Module, telemetry_batch: torch.Tensor, threshold: float = 0.045):
    model.eval()
    with torch.no_grad():
        reconstructed = model(telemetry_batch)
        mse_loss = torch.mean((telemetry_batch - reconstructed) ** 2, dim=1)
        is_anomaly = mse_loss > threshold
        return is_anomaly, mse_loss.numpy()`
  },
  {
    id: 'analytics-sql',
    tabTitle: 'Telemetry_Analytics.sql',
    filename: 'process_intelligence.sql',
    language: 'sql',
    runtime: 'MySQL 8.0 • Window Functions • CTE Aggregations',
    summary: 'High-throughput enterprise analytical query computing machine failure percentiles and rolling thermal variance.',
    code: `-- Enterprise Process Intelligence & Sensor Breakdown Analysis
WITH MachineStats AS (
    SELECT 
        machine_id,
        sensor_type,
        temperature_celsius,
        vibration_hz,
        recorded_at,
        AVG(temperature_celsius) OVER(
            PARTITION BY machine_id, sensor_type 
            ORDER BY recorded_at 
            ROWS BETWEEN 60 PRECEDING AND CURRENT ROW
        ) AS rolling_avg_temp,
        DENSE_RANK() OVER(
            PARTITION BY sensor_type 
            ORDER BY vibration_hz DESC
        ) AS vibration_severity_rank
    FROM industrial_sensor_telemetry
    WHERE recording_status = 'ACTIVE'
)
SELECT 
    machine_id,
    sensor_type,
    ROUND(AVG(rolling_avg_temp), 2) AS mean_critical_temp,
    COUNT(CASE WHEN vibration_severity_rank <= 5 THEN 1 END) AS high_vibration_events,
    CASE 
        WHEN AVG(temperature_celsius) > 85.0 THEN 'CRITICAL_RISK'
        WHEN AVG(temperature_celsius) > 70.0 THEN 'ELEVATED_MONITOR'
        ELSE 'NORMAL_OPERATION'
    END AS maintenance_status
FROM MachineStats
GROUP BY machine_id, sensor_type
HAVING COUNT(*) > 100
ORDER BY high_vibration_events DESC;`
  }
];
