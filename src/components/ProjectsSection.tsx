import React, { Suspense, lazy, useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import type { Project } from '../types';
import { useSound } from '../context/SoundContext';

const ProjectCaseStudyModal = lazy(() =>
  import('./ProjectCaseStudyModal').then((m) => ({ default: m.ProjectCaseStudyModal }))
);
import { GithubIcon } from './Icons';
import { Reveal, SpotlightCard, CursorHeading } from './MotionPrimitives';
import {
  ArrowRight,
  ExternalLink,
  Sparkles,
  Activity,
  ShieldCheck,
  Database,
  PhoneCall,
  Users,
  TrendingUp,
  Cpu,
} from 'lucide-react';
import { CutzixVisual } from './CutzixVisual';
import { SpeakingGymVisual } from './SpeakingGymVisual';
import { SpeakSkoolVisual } from './SpeakSkoolVisual';
import { AutoHirUVisual } from './AutoHirUVisual';
import { TriporaVisual } from './TriporaVisual';

const GALLERY_META: Record<string, { icon: React.ComponentType<{ className?: string }>; metric: string }> = {
  'predictive-maintenance': { icon: Activity, metric: '96.24% Recall · XGBoost' },
  codescope: { icon: ShieldCheck, metric: 'AST & Security Scanner' },
  'meta-ads-portal': { icon: Database, metric: 'Real-Time Meta Webhooks' },
  'ai-agent-for-call': { icon: PhoneCall, metric: 'Voice LLM · WebRTC' },
  'hrm-portel': { icon: Users, metric: 'RBAC · Attendance & Payroll' },
  'expense-tracker': { icon: TrendingUp, metric: 'Cashflow & Chart.js' },
};

export const ProjectsSection: React.FC = () => {
  const { triggerSound } = useSound();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'full-stack', label: 'Full-Stack Applications' },
    { id: 'ai-ml', label: 'AI & Machine Learning' },
    { id: 'systems', label: '3D & Systems' },
    { id: 'data', label: 'Data & Analytics' },
  ];

  const triporaProject = PROJECTS.find((p) => p.id === 'tripora') || PROJECTS[0];
  const cutzixProject = PROJECTS.find((p) => p.id === 'cutzix-blackbox') || PROJECTS[0];
  const autohiruProject = PROJECTS.find((p) => p.id === 'autohiru') || PROJECTS[0];
  const speakingGymProject = PROJECTS.find((p) => p.id === 'speakinggym') || PROJECTS[0];
  const speakSkoolProject = PROJECTS.find((p) => p.id === 'speakskool') || PROJECTS[0];

  const flagshipIds = new Set(['tripora', 'cutzix-blackbox', 'autohiru', 'speakinggym', 'speakskool']);
  const otherProjects = PROJECTS.filter((p) => !flagshipIds.has(p.id));

  const filteredProjects =
    activeCategory === 'all'
      ? otherProjects
      : otherProjects.filter((p) => p.category === activeCategory);

  const showTripora =
    activeCategory === 'all' ||
    activeCategory === 'ai-ml' ||
    activeCategory === 'full-stack' ||
    activeCategory === 'systems';
  const showCutzix = activeCategory === 'all' || activeCategory === 'full-stack';
  const showAutoHirU = activeCategory === 'all' || activeCategory === 'full-stack';
  const showSpeakingGym = activeCategory === 'all' || activeCategory === 'full-stack' || activeCategory === 'ai-ml';
  const showSpeakSkool = activeCategory === 'all' || activeCategory === 'full-stack';
  const hasVisibleFlagships = showTripora || showCutzix || showAutoHirU || showSpeakingGym || showSpeakSkool;

  const handleCategoryChange = (catId: string) => {
    triggerSound('tab');
    setActiveCategory(catId);
  };

  const handleOpenModal = (project: Project) => {
    triggerSound('modal');
    setSelectedProject(project);
  };

  const hasDedicatedRepoUrl = (url: string) =>
    url && url.startsWith('https://github.com/Nithinreddy44/') && url !== 'https://github.com/Nithinreddy44';

  return (
    <section id="projects" className="py-10 lg:py-12 relative overflow-x-clip">
      <div className="hairline-divider max-w-6xl mx-auto mb-6" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Section Header */}
        <Reveal className="flex flex-col items-center text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/[0.08] text-zinc-700 dark:text-zinc-300 text-xs font-mono font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-[#d1fe17]" />
            <span>SELECTED WORK & CASE STUDIES</span>
          </div>
          <CursorHeading as="h2" className="text-3xl sm:text-5xl font-bold font-heading text-zinc-950 dark:text-white tracking-[-0.03em]">
            Featured Engineering <span className="gradient-text">Projects</span>
          </CursorHeading>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400 text-sm sm:text-base max-w-2xl">
            Production web platforms, AI-powered tools, and scalable software architectures engineered end-to-end.
          </p>
        </Reveal>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-8 lg:mb-10"
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`min-h-[42px] px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-glow-indigo dark:bg-[#d1fe17]/15 dark:text-[#d1fe17] dark:border dark:border-[#d1fe17]/45 dark:shadow-[inset_0_1px_0_rgba(209,254,23,0.25)]'
                    : 'bg-zinc-100 dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-white/[0.08] border border-zinc-200 dark:border-white/[0.08]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* 1. DOMINANT ALTERNATING FLAGSHIP SHOWCASES */}
        {hasVisibleFlagships && (
          <div className="space-y-5 lg:space-y-6 mb-8">

            {/* Flagship 1: TRIPORA — AI Travel Discovery, Planning & 3D Platform (Visual Left) */}
            {showTripora && (
              <Reveal>
                <article
                  data-cursor="project"
                  data-cursor-text="Explore"
                  className="relative glass-card rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 transition-all duration-500 hover:border-zinc-400 dark:hover:border-[#d1fe17]/40 text-left group"
                >
                  <div className="lg:col-span-6 p-4 sm:p-5 lg:p-6 bg-zinc-50 dark:bg-[#0b0b0e] flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-white/[0.08] relative z-10 overflow-hidden">
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                      <TriporaVisual onOpenDetails={() => handleOpenModal(triporaProject)} />
                    </div>
                  </div>

                  <div className="lg:col-span-6 p-5 sm:p-6 lg:p-7 flex flex-col justify-between relative z-10">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="text-[11px] font-mono font-semibold tracking-wider uppercase text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-white/[0.05] px-3 py-1 rounded-full border border-zinc-200 dark:border-white/[0.08]">
                          AI · 3D · FULL-STACK MONOREPO
                        </span>
                        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:bg-[#d1fe17]/10 dark:text-[#d1fe17] border border-emerald-500/25 dark:border-[#d1fe17]/25 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-[#d1fe17] animate-pulse" />
                          <span>Live Platform</span>
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold font-heading text-zinc-950 dark:text-white tracking-tight mb-2.5">
                        TRIPORA — AI Travel Planning &amp; 3D Discovery
                      </h3>

                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                        AI-powered travel planning platform featuring interactive 3D destination discovery, personalized RAG itinerary synthesis, MapLibre GL maps, budget estimation, weather insights, and transit info.
                      </p>

                      <div className="p-3 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.06] mb-4 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        <strong className="text-zinc-950 dark:text-white">Engineering Highlight:</strong> Full-stack monorepo pairing a Next.js App Router + React Three Fiber 3D globe frontend with a FastAPI async backend, SQLAlchemy ORM, and RBAC Admin Control Center.
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {['Next.js', 'React 19', 'TypeScript', 'FastAPI', 'Three.js / R3F', 'MapLibre GL', 'RAG / AI', 'PostgreSQL', 'Vercel'].map((tag) => (
                          <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.06]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-zinc-200 dark:border-white/[0.08]">
                      <a
                        href="https://tripora-snowy-nu.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => triggerSound('success')}
                        className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-gradient-to-b from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white dark:from-white dark:to-zinc-200 dark:hover:from-[#d1fe17] dark:hover:to-[#bfe810] dark:text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_8px_20px_-4px_rgba(79,70,229,0.6)] dark:shadow-[inset_0_1px_0_#ffffff,0_8px_22px_-6px_rgba(209,254,23,0.3)] hover:-translate-y-0.5 transition-all active:scale-95"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <a
                        href="https://github.com/Nithinreddy44/Tripora"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => triggerSound('click')}
                        className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold bg-zinc-100 dark:bg-white/[0.05] hover:bg-zinc-200 dark:hover:bg-white/[0.1] text-zinc-900 dark:text-white border border-zinc-200 dark:border-white/[0.1] transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleOpenModal(triporaProject)}
                        className="min-h-[42px] px-4 py-2.5 rounded-full text-xs font-semibold bg-zinc-100 dark:bg-white/[0.05] hover:bg-zinc-200 dark:hover:bg-white/[0.1] text-zinc-900 dark:text-white border border-zinc-200 dark:border-white/[0.1] transition-colors"
                      >
                        Case Study
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            )}

            {/* Flagship 2: CUTZIX – Barber Management Platform (Content Left, Visual Right) */}
            {showCutzix && (
              <Reveal>
                <article
                  data-cursor="project"
                  data-cursor-text="Explore"
                  className="relative glass-card rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 transition-all duration-500 hover:border-zinc-400 dark:hover:border-[#d1fe17]/40 text-left group"
                >
                  <div className="lg:col-span-6 p-4 sm:p-5 lg:p-6 bg-zinc-50 dark:bg-[#0b0b0e] flex flex-col justify-center border-b lg:border-b-0 lg:border-l border-zinc-200 dark:border-white/[0.08] relative z-10 order-1 lg:order-2 overflow-hidden">
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                      <CutzixVisual onOpenDetails={() => handleOpenModal(cutzixProject)} />
                    </div>
                  </div>

                  <div className="lg:col-span-6 p-5 sm:p-6 lg:p-7 flex flex-col justify-between relative z-10 order-2 lg:order-1">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="text-[11px] font-mono font-semibold tracking-wider uppercase text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-white/[0.05] px-3 py-1 rounded-full border border-zinc-200 dark:border-white/[0.08]">
                          FULL-STACK · PRODUCTION SAAS
                        </span>
                        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:bg-[#d1fe17]/10 dark:text-[#d1fe17] border border-emerald-500/25 dark:border-[#d1fe17]/25 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-[#d1fe17] animate-pulse" />
                          <span>Live Platform</span>
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold font-heading text-zinc-950 dark:text-white tracking-tight mb-2.5">
                        CUTZIX — Barber Management &amp; Booking Platform
                      </h3>

                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                        End-to-end salon discovery and barber management platform featuring real-time chair occupancy telemetry, dynamic appointment slot reservation, and unified client-merchant interfaces.
                      </p>

                      <div className="p-3 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.06] mb-4 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        <strong className="text-zinc-950 dark:text-white">Engineering Highlight:</strong> Real-time station state engine coordinating multi-chair availability without race conditions across mobile and desktop viewports.
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {['React', 'TypeScript', 'Next.js', 'Expo Web', 'Tailwind CSS', 'Node.js', 'Vercel'].map((tag) => (
                          <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.06]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-zinc-200 dark:border-white/[0.08]">
                      <a
                        href="https://black-box-peach.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => triggerSound('success')}
                        className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-gradient-to-b from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white dark:from-white dark:to-zinc-200 dark:hover:from-[#d1fe17] dark:hover:to-[#bfe810] dark:text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_8px_20px_-4px_rgba(79,70,229,0.6)] dark:shadow-[inset_0_1px_0_#ffffff,0_8px_22px_-6px_rgba(209,254,23,0.3)] hover:-translate-y-0.5 transition-all active:scale-95"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleOpenModal(cutzixProject)}
                        className="min-h-[42px] px-4 py-2.5 rounded-full text-xs font-semibold bg-zinc-100 dark:bg-white/[0.05] hover:bg-zinc-200 dark:hover:bg-white/[0.1] text-zinc-900 dark:text-white border border-zinc-200 dark:border-white/[0.1] transition-colors"
                      >
                        Case Study
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            )}

            {/* Flagship 3: AutoHirU (Visual Left, Content Right on Desktop) */}
            {showAutoHirU && (
              <Reveal delay={0.05}>
                <article
                  data-cursor="project"
                  data-cursor-text="Explore"
                  className="relative glass-card rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 transition-all duration-500 hover:border-zinc-400 dark:hover:border-[#d1fe17]/40 text-left group"
                >
                  <div className="lg:col-span-6 p-4 sm:p-5 lg:p-6 bg-zinc-50 dark:bg-[#0b0b0e] flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-white/[0.08] relative z-10 overflow-hidden">
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                      <AutoHirUVisual onOpenDetails={() => handleOpenModal(autohiruProject)} />
                    </div>
                  </div>

                  <div className="lg:col-span-6 p-5 sm:p-6 lg:p-7 flex flex-col justify-between relative z-10">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="text-[11px] font-mono font-semibold tracking-wider uppercase text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-white/[0.05] px-3 py-1 rounded-full border border-zinc-200 dark:border-white/[0.08]">
                          FULL-STACK · LEXONIT INTERNSHIP
                        </span>
                        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:bg-[#d1fe17]/10 dark:text-[#d1fe17] border border-emerald-500/25 dark:border-[#d1fe17]/25 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-[#d1fe17] animate-pulse" />
                          <span>Live Deployment</span>
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold font-heading text-zinc-950 dark:text-white tracking-tight mb-2.5">
                        AutoHirU — Job-Application Platform
                      </h3>

                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                        Multi-portal job-application platform where candidates build a master profile once and the Auto Apply engine + Chrome extension populate applications and track every status in one place.
                      </p>

                      <div className="p-3 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.06] mb-4 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        <strong className="text-zinc-950 dark:text-white">Engineering Highlight:</strong> Built from scratch during my LexonIT internship with student portal, admin console, referral program, and Cloudflare Workers edge API.
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {['Next.js', 'TypeScript', 'Tailwind CSS', 'Clerk', 'PostgreSQL', 'Chrome Extension', 'Cloudflare Workers', 'Render'].map((tag) => (
                          <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.06]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-zinc-200 dark:border-white/[0.08]">
                      <a
                        href="https://app.autohiru.workers.dev/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => triggerSound('success')}
                        className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-gradient-to-b from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white dark:from-white dark:to-zinc-200 dark:hover:from-[#d1fe17] dark:hover:to-[#bfe810] dark:text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_8px_20px_-4px_rgba(79,70,229,0.6)] dark:shadow-[inset_0_1px_0_#ffffff,0_8px_22px_-6px_rgba(209,254,23,0.3)] hover:-translate-y-0.5 transition-all active:scale-95"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleOpenModal(autohiruProject)}
                        className="min-h-[42px] px-4 py-2.5 rounded-full text-xs font-semibold bg-zinc-100 dark:bg-white/[0.05] hover:bg-zinc-200 dark:hover:bg-white/[0.1] text-zinc-900 dark:text-white border border-zinc-200 dark:border-white/[0.1] transition-colors"
                      >
                        Case Study
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            )}

            {/* Flagship 4: Speaking Gym (Content Left, Visual Right) */}
            {showSpeakingGym && (
              <Reveal delay={0.05}>
                <article
                  data-cursor="project"
                  data-cursor-text="Explore"
                  className="relative glass-card rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 transition-all duration-500 hover:border-zinc-400 dark:hover:border-[#d1fe17]/40 text-left group"
                >
                  <div className="lg:col-span-6 p-4 sm:p-5 lg:p-6 bg-zinc-50 dark:bg-[#0b0b0e] flex flex-col justify-center border-b lg:border-b-0 lg:border-l border-zinc-200 dark:border-white/[0.08] relative z-10 order-1 lg:order-2 overflow-hidden">
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                      <SpeakingGymVisual onOpenDetails={() => handleOpenModal(speakingGymProject)} />
                    </div>
                  </div>

                  <div className="lg:col-span-6 p-5 sm:p-6 lg:p-7 flex flex-col justify-between relative z-10 order-2 lg:order-1">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="text-[11px] font-mono font-semibold tracking-wider uppercase text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-white/[0.05] px-3 py-1 rounded-full border border-zinc-200 dark:border-white/[0.08]">
                          AI &amp; EDTECH · LIVE DEPLOYMENT
                        </span>
                        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:bg-[#d1fe17]/10 dark:text-[#d1fe17] border border-emerald-500/25 dark:border-[#d1fe17]/25 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-[#d1fe17] animate-pulse" />
                          <span>Live Platform</span>
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold font-heading text-zinc-950 dark:text-white tracking-tight mb-2.5">
                        Speaking Gym — Spoken-English &amp; Interview Platform
                      </h3>

                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                        Mobile-first spoken-English and interview practice platform with guided vocal drills, real-time audio waveform capture, WPM pacing cadence telemetry, and structured interview prompts.
                      </p>

                      <div className="p-3 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.06] mb-4 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        <strong className="text-zinc-950 dark:text-white">Engineering Highlight:</strong> Low-latency Web Audio API capture & real-time speech cadence analyzer calibrated for 130–150 WPM interview delivery.
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {['Next.js', 'TypeScript', 'Tailwind CSS', 'Web Audio API', 'Prisma', 'Vercel'].map((tag) => (
                          <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.06]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-zinc-200 dark:border-white/[0.08]">
                      <a
                        href="https://speaking-gym-eta.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => triggerSound('success')}
                        className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-gradient-to-b from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white dark:from-white dark:to-zinc-200 dark:hover:from-[#d1fe17] dark:hover:to-[#bfe810] dark:text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_8px_20px_-4px_rgba(79,70,229,0.6)] dark:shadow-[inset_0_1px_0_#ffffff,0_8px_22px_-6px_rgba(209,254,23,0.3)] hover:-translate-y-0.5 transition-all active:scale-95"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <a
                        href="https://github.com/Nithinreddy44/SpeakingGym"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => triggerSound('click')}
                        className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold bg-zinc-100 dark:bg-white/[0.05] hover:bg-zinc-200 dark:hover:bg-white/[0.1] text-zinc-900 dark:text-white border border-zinc-200 dark:border-white/[0.1] transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleOpenModal(speakingGymProject)}
                        className="min-h-[42px] px-4 py-2.5 rounded-full text-xs font-semibold bg-zinc-100 dark:bg-white/[0.05] hover:bg-zinc-200 dark:hover:bg-white/[0.1] text-zinc-900 dark:text-white border border-zinc-200 dark:border-white/[0.1] transition-colors"
                      >
                        Case Study
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            )}

            {/* Flagship 5: SpeakSkool (Visual Left, Content Right) */}
            {showSpeakSkool && (
              <Reveal delay={0.05}>
                <article
                  data-cursor="project"
                  data-cursor-text="Explore"
                  className="relative glass-card rounded-2xl overflow-hidden border border-zinc-200 dark:border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 transition-all duration-500 hover:border-zinc-400 dark:hover:border-[#d1fe17]/40 text-left group"
                >
                  <div className="lg:col-span-6 p-4 sm:p-5 lg:p-6 bg-zinc-50 dark:bg-[#0b0b0e] flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-white/[0.08] relative z-10 overflow-hidden">
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                      <SpeakSkoolVisual onOpenDetails={() => handleOpenModal(speakSkoolProject)} />
                    </div>
                  </div>

                  <div className="lg:col-span-6 p-5 sm:p-6 lg:p-7 flex flex-col justify-between relative z-10">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="text-[11px] font-mono font-semibold tracking-wider uppercase text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-white/[0.05] px-3 py-1 rounded-full border border-zinc-200 dark:border-white/[0.08]">
                          EDTECH &amp; COACHING · LIVE DEPLOYMENT
                        </span>
                        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:bg-[#d1fe17]/10 dark:text-[#d1fe17] border border-emerald-500/25 dark:border-[#d1fe17]/25 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-[#d1fe17] animate-pulse" />
                          <span>Live Platform</span>
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold font-heading text-zinc-950 dark:text-white tracking-tight mb-2.5">
                        SpeakSkool — 1-on-1 Communication Coaching
                      </h3>

                      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                        Personalised 2-month, 1-on-1 English communication coaching platform featuring an 8-parameter diagnostic speech assessment, dynamic weekly workbooks, and weekend mentoring workflows.
                      </p>

                      <div className="p-3 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/[0.06] mb-4 text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        <strong className="text-zinc-950 dark:text-white">Engineering Highlight:</strong> Vite + React 18 SPA delivering instant global edge performance and responsive multi-step diagnostic assessment UX.
                      </div>

                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Lucide React', 'Vercel'].map((tag) => (
                          <span key={tag} className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.06]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-5 border-t border-zinc-200 dark:border-white/[0.08]">
                      <a
                        href="https://speakskool.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => triggerSound('success')}
                        className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold bg-gradient-to-b from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white dark:from-white dark:to-zinc-200 dark:hover:from-[#d1fe17] dark:hover:to-[#bfe810] dark:text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.32),0_8px_20px_-4px_rgba(79,70,229,0.6)] dark:shadow-[inset_0_1px_0_#ffffff,0_8px_22px_-6px_rgba(209,254,23,0.3)] hover:-translate-y-0.5 transition-all active:scale-95"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleOpenModal(speakSkoolProject)}
                        className="min-h-[42px] px-4 py-2.5 rounded-full text-xs font-semibold bg-zinc-100 dark:bg-white/[0.05] hover:bg-zinc-200 dark:hover:bg-white/[0.1] text-zinc-900 dark:text-white border border-zinc-200 dark:border-white/[0.1] transition-colors"
                      >
                        Case Study
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            )}

          </div>
        )}

        {/* 2. COMPACT VERIFIED PROJECTS GRID */}
        {filteredProjects.length > 0 && (
          <div className="mt-4">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3 border-b border-zinc-200/80 dark:border-white/[0.08]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-600 dark:bg-[#d1fe17]" />
                <h3 className="text-base sm:text-lg font-bold font-heading text-zinc-950 dark:text-white tracking-tight">
                  More Live Projects &amp; Tools
                </h3>
              </div>
              <span className="text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full bg-zinc-100 dark:bg-white/[0.04] text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.08]">
                {filteredProjects.length} Live
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
              {filteredProjects.map((project, idx) => {
                const meta = GALLERY_META[project.id] || { icon: Cpu, metric: project.category };
                const IconComp = meta.icon;
                return (
                  <Reveal key={project.id} delay={Math.min(idx * 0.04, 0.2)} className="flex">
                    <SpotlightCard
                      data-cursor="project"
                      data-cursor-text="Details"
                      className="rounded-2xl overflow-hidden flex flex-col justify-between group w-full text-left"
                    >
                      <article className="relative z-10 h-full p-5 flex flex-col justify-between gap-4">
                        <div>
                          {/* Compact Header: Icon + Plain-English Metric + Live Dot */}
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center bg-indigo-50 text-indigo-600 border border-indigo-200/70 dark:bg-[#d1fe17]/10 dark:text-[#d1fe17] dark:border-[#d1fe17]/25">
                                <IconComp className="w-4 h-4" />
                              </div>
                              <span className="text-[11px] font-mono font-medium text-zinc-600 dark:text-zinc-300 truncate">
                                {meta.metric}
                              </span>
                            </div>

                            <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:bg-[#d1fe17]/10 dark:text-[#d1fe17] border border-emerald-500/20 dark:border-[#d1fe17]/25">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-[#d1fe17]" />
                              Live
                            </span>
                          </div>

                          {/* Clear Title & Recruiter 30s Scan Summary */}
                          <h3 className="text-base sm:text-lg font-bold font-heading text-zinc-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-[#d1fe17] transition-colors mb-1.5 leading-snug tracking-tight">
                            {project.title}
                          </h3>

                          <p className="text-xs sm:text-[13px] text-zinc-600 dark:text-zinc-400 line-clamp-2 leading-relaxed mb-2.5">
                            {project.tagline}
                          </p>

                          {project.contribution && (
                            <p className="text-[11px] text-zinc-600 dark:text-zinc-300 line-clamp-2 leading-relaxed pl-2.5 border-l-2 border-indigo-500/40 dark:border-[#d1fe17]/40">
                              <span className="font-semibold text-zinc-900 dark:text-white">Role: </span>
                              {project.contribution}
                            </p>
                          )}
                        </div>

                        <div>
                          {/* Clean Single-Row Core Stack (3 pills) */}
                          <div className="flex flex-wrap items-center gap-1.5 mb-3.5">
                            {project.technologies.slice(0, 3).map((tech, tIdx) => (
                              <span
                                key={tIdx}
                                className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/[0.06]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          {/* Compact Action Bar */}
                          <div className="flex items-center justify-between gap-2 pt-3 border-t border-zinc-200 dark:border-white/[0.08]">
                            <div className="flex items-center gap-2">
                              {project.liveUrl && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => triggerSound('success')}
                                  className="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-b from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white dark:from-white dark:to-zinc-200 dark:hover:from-[#d1fe17] dark:hover:to-[#bfe810] dark:text-zinc-950 shadow-sm hover:-translate-y-0.5 transition-all"
                                >
                                  <span>Live</span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              )}

                              {hasDedicatedRepoUrl(project.githubUrl) && (
                                <a
                                  href={project.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={() => triggerSound('click')}
                                  className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-full bg-zinc-100 dark:bg-white/[0.05] hover:bg-zinc-200 dark:hover:bg-white/[0.1] text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-white/[0.1] transition-colors"
                                  aria-label={`View ${project.title} source code on GitHub`}
                                >
                                  <GithubIcon className="w-3.5 h-3.5" />
                                </a>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => handleOpenModal(project)}
                              className="min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold text-indigo-600 dark:text-[#d1fe17] hover:bg-indigo-50 dark:hover:bg-[#d1fe17]/10 transition-colors group/btn"
                            >
                              <span>Details</span>
                              <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                            </button>
                          </div>
                        </div>
                      </article>
                    </SpotlightCard>
                  </Reveal>
                );
              })}
            </div>
          </div>
        )}

      </div>

      {/* Case Study Modal Overlay (Lazy-loaded on demand) */}
      {selectedProject && (
        <Suspense fallback={null}>
          <ProjectCaseStudyModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </Suspense>
      )}
    </section>
  );
};
